import { t } from '../platform/i18n.js';
import { clock } from './clip.js';
import { style } from './dock-style.js';
import { playerFrame } from './player.js';

export function makeDock(video, command) {
  const host = document.createElement('div');
  host.setAttribute('data-one-short-dock', '');
  host.lang = chrome.i18n.getUILanguage();
  const root = host.attachShadow({ mode: 'open' });
  function add(tag, parent, id, label) {
    const e = document.createElement(tag);
    if (id) e.id = id;
    if (label) name(e, label);
    parent.append(e);
    return e;
  }
  function name(el, key) {
    el.title = t(key);
    el.setAttribute('aria-label', el.title);
  }
  function button(parent, key, caption, handler) {
    const el = add('button', parent, key, key);
    el.type = 'button';
    el.textContent = caption;
    el.addEventListener('click', handler);
    return el;
  }
  let folded;
  add('style', root).textContent = style;
  const panel = add('section', root, 'panel', 'dockTitle');
  const top = add('header', panel);
  const title = add('span', top);
  const fold = button(top, 'fold', '−', () => {
    folded = true;
    place();
    expand.focus();
  });
  const track = add('div', panel);
  track.className = 'track';
  const time = add('span', track, 'time');
  const speed = add('select', track, 'speed', 'speed');
  function rateOption(n) {
    speed.add(new Option(n + '×', String(n)));
  }
  [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2].forEach(rateOption);
  speed.addEventListener('change', () => command('speed', Number(speed.value)));
  const seek = add('input', panel, 'seek', 'seek');
  seek.type = 'range';
  seek.min = '0';
  seek.step = '0.1';
  seek.addEventListener('input', () => command('seek', Number(seek.value)));
  const actions = add('div', panel);
  actions.className = 'row';
  const back = button(actions, 'back', '−5', () => command('back'));
  const toggle = button(actions, 'toggle', '', () => command('toggle'));
  const forward = button(actions, 'forward', '+5', () => command('forward'));
  const note = add('p', panel, 'notice');
  note.setAttribute('role', 'status');
  const expand = button(root, 'expand', '▶  ' + t('dockTitle'), () => {
    folded = false;
    place();
    fold.focus();
  });
  for (const event of ['pointerdown', 'click', 'keydown', 'keyup', 'wheel'])
    root.addEventListener(event, (e) => e.stopPropagation());
  function place() {
    const r = playerFrame(video).getBoundingClientRect();
    const narrow = r.left < 320;
    const compact = folded ?? narrow;
    expand.hidden = !compact;
    panel.hidden = compact;
    const width = host.offsetWidth || 230;
    const x = narrow ? Math.max(12, r.left + 10) : r.left - width - 22;
    const y = narrow ? Math.max(r.top + 80, 84) : r.top + r.height * 0.54 - host.offsetHeight / 2;
    host.style.left = Math.round(Math.max(8, Math.min(x, innerWidth - width - 8))) + 'px';
    host.style.top = Math.round(Math.max(8, Math.min(y, innerHeight - host.offsetHeight - 12))) + 'px';
  }
  function paint(held) {
    const dur = video.duration,
      pos = video.currentTime;
    seek.disabled = back.disabled = forward.disabled = !Number.isFinite(dur) || dur <= 0;
    seek.max = String(seek.disabled ? 1 : dur);
    if (!seek.matches(':active')) seek.value = String(pos);
    const total = seek.disabled ? '–:––' : clock(dur);
    time.textContent = clock(pos) + ' / ' + total;
    seek.setAttribute('aria-valuetext', t('timeLabel', [clock(pos), total]));
    if (![...speed.options].some((o) => Number(o.value) === video.playbackRate))
      rateOption(video.playbackRate);
    speed.value = String(video.playbackRate);
    const key = held || video.ended ? 'replay' : video.paused ? 'play' : 'pause';
    title.textContent = t(held ? 'endLabel' : 'dockTitle');
    if (toggle.dataset.state !== key) {
      toggle.dataset.state = key;
      toggle.textContent = t(key);
      name(toggle, key);
      expand.textContent = '▶  ' + t(held ? 'replay' : 'dockTitle');
    }
  }
  document.body.append(host);
  place();
  return {
    place,
    paint,
    remove: () => host.remove(),
    notice: (key) => {
      note.textContent = key ? t(key) : '';
    },
  };
}
