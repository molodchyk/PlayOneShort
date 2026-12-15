export function t(name, values) {
  const message = chrome.i18n.getMessage(name, values);
  return message || name;
}
export function localize(root = document) {
  const el = root.documentElement || root.host || root;
  el.lang = chrome.i18n.getUILanguage();
  el.dir = chrome.i18n.getMessage('@@bidi_dir') || 'ltr';
  for (const node of root.querySelectorAll('[data-i18n]')) node.textContent = t(node.dataset.i18n);
  for (const node of root.querySelectorAll('[data-hint]')) node.placeholder = t(node.dataset.hint);
  for (const node of root.querySelectorAll('[data-label]')) {
    node.title = t(node.dataset.label);
    node.setAttribute('aria-label', node.title);
  }
}
