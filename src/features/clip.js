export function clipAt(href) {
  const u = new URL(href);
  const match = /^\/shorts\/([\w-]{11})\/?$/.exec(u.pathname);
  if (!match || u.origin !== 'https://www.youtube.com') return null;
  const time =
    u.searchParams.get('t') ?? u.searchParams.get('start') ?? new URLSearchParams(u.hash.slice(1)).get('t');
  return { id: match[1], start: parseStart(time) };
}
export function parseStart(value) {
  if (!value || value.length > 18) return 0;
  if (/^\d+(?:\.\d+)?s?$/.test(value)) return parseFloat(value);
  const m = /^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s)?$/.exec(value);
  return m ? Number(m[1] || 0) * 3600 + Number(m[2] || 0) * 60 + Number(m[3] || 0) : 0;
}
export function clock(seconds) {
  const n = Number.isFinite(seconds) ? Math.max(0, Math.floor(seconds)) : 0;
  return Math.floor(n / 60) + ':' + String(n % 60).padStart(2, '0');
}
export function target(current, delta, duration) {
  if (!Number.isFinite(duration) || duration <= 0) return null;
  return Math.max(0, Math.min(current + delta, duration));
}
export function shouldStartAt(start, current, duration) {
  // Respect an existing playback position, including YouTube's native time links.
  return (
    start > 0 && Number.isFinite(duration) && start < duration && current < 1.6 && current + 0.35 < start
  );
}
export function shortcut(e) {
  if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.isComposing || e.defaultPrevented) return null;
  if (e.key === 'ArrowLeft') return 'back';
  if (e.key === 'ArrowRight') return 'forward';
  if (e.key === ' ' && !e.repeat) return 'toggle';
  return null;
}
