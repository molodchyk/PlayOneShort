const player = '#shorts-player, ytd-reel-video-renderer, yt-shorts-video-renderer';
const candidates = '#shorts-player video, ytd-reel-video-renderer video, yt-shorts-video-renderer video';

// At the end YouTube can move the video above the viewport while its player stays on screen.
export function playerFrame(video) {
  return video.closest('#shorts-player.ended-mode') || video;
}
export function available(video) {
  if (
    !video?.isConnected ||
    !video.closest(player) ||
    video.closest('.ad-showing,.ad-interrupting,[is-ad],[hidden],[aria-hidden=true]')
  )
    return false;
  const frame = playerFrame(video);
  const r = frame.getBoundingClientRect();
  const h = Math.min(r.bottom, innerHeight) - Math.max(r.top, 0);
  const w = Math.min(r.right, innerWidth) - Math.max(r.left, 0);
  return (
    h > Math.min(r.height, innerHeight) * 0.52 &&
    w > Math.min(r.width, innerWidth) * 0.52 &&
    r.width >= 120 &&
    r.height >= 100 &&
    frame.checkVisibility({ checkVisibilityCSS: true, checkOpacity: true })
  );
}
export function activeVideo() {
  const videos = [...document.querySelectorAll(candidates)].filter(available);
  return videos.find((v) => !v.paused) || videos[0];
}
export function controlHasFocus(event) {
  const sel =
    'input,textarea,button,select,a[href],summary,[role=button],[role=menuitem],[role=combobox],[role=textbox],[role=listbox],[role=slider],[role=searchbox],[role=dialog],dialog,[data-one-short-dock]';
  if (event.composedPath().some((el) => el?.isContentEditable || el.matches?.(sel))) return true;
  return [...document.querySelectorAll('dialog[open],[role="dialog"],[role="menu"]')].some((el) => {
    if (
      el.closest('[hidden],[aria-hidden=true]') ||
      !el.checkVisibility({ checkVisibilityCSS: true, checkOpacity: true })
    )
      return false;
    const box = el.getBoundingClientRect();
    return (
      box.width > 0 &&
      box.height > 0 &&
      box.left < innerWidth &&
      box.right > 0 &&
      box.top < innerHeight &&
      box.bottom > 0
    );
  });
}
