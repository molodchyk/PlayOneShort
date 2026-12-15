import { shouldStartAt, target } from './clip.js';
import { makeDock } from './dock.js';

export function attach(video, prefs, route, started) {
  const events = new AbortController();
  let changedLoop = false,
    held = false,
    changes = 0,
    conflict = false;
  let lastWindow = performance.now(),
    lastIntent = -Infinity;
  let dock = prefs.dock ? makeDock(video, command) : null;
  const draw = () => dock?.paint(held);
  function lock() {
    if (!prefs.stop || !video.loop || conflict) return;
    const now = performance.now();
    if (now - lastWindow > 1000) {
      lastWindow = now;
      changes = 0;
    }
    // Avoid a mutation loop if the site or another extension keeps rewriting the flag.
    if (++changes > 12) {
      conflict = true;
      dock?.notice('loopConflict');
      return;
    }
    changedLoop = true;
    video.loop = false;
  }
  const guard = new MutationObserver(lock);
  if (prefs.stop) guard.observe(video, { attributes: true, attributeFilter: ['loop'] });
  function initialize() {
    lock();
    if (!started.done && Number.isFinite(video.duration) && video.duration > 0) {
      const seconds = route.start;
      if (prefs.timestamp && shouldStartAt(seconds, video.currentTime, video.duration)) {
        try {
          video.currentTime = seconds;
        } catch {
          return;
        }
      }
      started.done = true;
    }
    draw();
  }
  function intent(e) {
    if (
      e.isTrusted &&
      e.target?.closest?.('#shorts-player,ytd-reel-video-renderer,yt-shorts-video-renderer')
    )
      lastIntent = performance.now();
  }
  function onMedia(e) {
    if (e.type === 'loadedmetadata' || e.type === 'durationchange') {
      initialize();
      return;
    }
    if (e.type === 'ended' && prefs.stop) {
      held = true;
      lastIntent = -Infinity;
      video.pause();
    }
    if (held && (e.type === 'play' || e.type === 'playing' || e.type === 'seeking')) {
      if (performance.now() - lastIntent < 1200) held = false;
      else if (!video.paused) video.pause();
    }
    draw();
  }
  for (const name of [
    'loadedmetadata',
    'durationchange',
    'ended',
    'play',
    'playing',
    'pause',
    'timeupdate',
    'seeking',
    'seeked',
    'ratechange',
  ]) {
    video.addEventListener(name, onMedia, { signal: events.signal });
  }
  for (const name of ['pointerdown', 'keydown']) {
    document.addEventListener(name, intent, { capture: true, signal: events.signal });
  }
  function command(name, value) {
    if (!conflict) dock?.notice('');
    if (name === 'speed') {
      if (Number.isFinite(value) && value >= 0.25 && value <= 2) video.playbackRate = value;
    } else if (name === 'toggle') {
      if (held || video.ended) {
        held = false;
        video.currentTime = 0;
      }
      if (video.paused) video.play().catch(() => dock?.notice('playError'));
      else video.pause();
    } else {
      const at =
        name === 'seek'
          ? target(0, value, video.duration)
          : target(video.currentTime, name === 'back' ? -5 : 5, video.duration);
      if (at !== null && Number.isFinite(at)) {
        held = false;
        started.done = true;
        video.currentTime = at;
      }
    }
    draw();
  }
  const resize = new ResizeObserver(() => dock?.place());
  resize.observe(video);
  initialize();
  return {
    video,
    command,
    place: () => dock?.place(),
    detach() {
      events.abort();
      guard.disconnect();
      resize.disconnect();
      dock?.remove();
      dock = null;
      // Only restore a loop attribute we actually removed.
      if (changedLoop && !video.loop) video.loop = true;
    },
  };
}
