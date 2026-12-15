import { clipAt, shortcut } from '../../features/clip.js';
import { settings } from '../../features/settings.js';
import { activeVideo, available, controlHasFocus } from '../../features/player.js';
import { attach } from '../../features/playback.js';

let prefs,
  route,
  current,
  scheduled = 0,
  started = { done: false };
const changes = new MutationObserver((records) => {
  for (const r of records) {
    if (
      r.type === 'attributes' &&
      r.target.matches('#shorts-player,.html5-video-player,ytd-reel-video-renderer')
    ) {
      schedule();
      return;
    }
    if (r.type === 'childList' && (!current || !current.video.isConnected)) {
      schedule();
      return;
    }
  }
});
function disconnect() {
  current?.detach();
  current = undefined;
}
function update() {
  scheduled = 0;
  if (!chrome.runtime?.id) {
    disconnect();
    changes.disconnect();
    return;
  }
  const next = prefs?.enabled ? clipAt(location.href) : null;
  if (next?.id !== route?.id || next?.start !== route?.start) {
    changes.disconnect();
    disconnect();
    route = next;
    started = { done: false };
    if (route)
      changes.observe(document.documentElement, {
        subtree: true,
        childList: true,
        attributes: true,
        attributeFilter: ['class', 'is-ad', 'hidden'],
      });
  }
  if (!route) return;
  const video = activeVideo();
  if (current?.video !== video) {
    disconnect();
    if (video) current = attach(video, prefs, route, started);
  } else current?.place();
}
function schedule() {
  if (!scheduled) scheduled = requestAnimationFrame(update);
}
function key(e) {
  if (!current || !prefs?.keys || !available(current.video) || clipAt(location.href)?.id !== route?.id)
    return;
  const action = shortcut(e);
  if (!action || controlHasFocus(e)) return;
  e.preventDefault();
  e.stopImmediatePropagation();
  current.command(action);
}
window.addEventListener('keydown', key, true);
for (const event of [
  'yt-navigate-finish',
  'yt-page-data-updated',
  'popstate',
  'hashchange',
  'pageshow',
  'resize',
]) {
  window.addEventListener(event, schedule, true);
}
window.navigation?.addEventListener('currententrychange', schedule);
for (const event of ['scroll', 'play', 'loadedmetadata', 'emptied', 'fullscreenchange']) {
  document.addEventListener(
    event,
    () => {
      if (route || location.pathname.startsWith('/shorts/')) schedule();
    },
    true
  );
}
window.addEventListener('pagehide', () => {
  cancelAnimationFrame(scheduled);
  scheduled = 0;
  disconnect();
  changes.disconnect();
  route = null;
});
settings.watch((next) => {
  prefs = next;
  disconnect();
  schedule();
}, disconnect);
