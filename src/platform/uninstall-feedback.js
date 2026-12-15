// Chrome opens this page only after removal. Keep browsing and profile data out of the URL.
async function registerUninstallPage() {
  const { runtime, i18n } = chrome;
  const url = new URL('https://molodchyk.com/extensions/uninstall/');
  url.hash = new URLSearchParams({
    product: 'play-one-short',
    source: 'chrome',
    version: runtime.getManifest().version,
    lang: i18n.getUILanguage(),
  }).toString();
  try {
    await runtime.setUninstallURL(url.href);
  } catch {
    console.warn('Chrome could not register the optional uninstall survey.');
  }
}

chrome.runtime.onInstalled.addListener(registerUninstallPage);
chrome.runtime.onStartup.addListener(registerUninstallPage);
