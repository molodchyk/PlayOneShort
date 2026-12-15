import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';

// Exercise the bundled worker. A missing import or a survey for a different product must fail packaging.
export async function verifyUninstall(manifest) {
  assert.deepEqual(manifest.background, { service_worker: 'worker.js', type: 'module' });
  const { name } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const listeners = { install: [], startup: [] };
  const calls = [];
  const warnings = [];
  let language = 'de-DE';
  let reject = false;
  const runtime = {
    getManifest: () => ({ version: manifest.version }),
    onInstalled: { addListener: fn => listeners.install.push(fn) },
    onStartup: { addListener: fn => listeners.startup.push(fn) },
    setUninstallURL: async url => {
      calls.push(url);
      if (reject) throw new Error('registration failed');
    },
  };
  const chrome = { runtime, i18n: { getUILanguage: () => language } };
  const context = { chrome, URL, URLSearchParams, console: { warn: () => warnings.push(true) } };
  runInNewContext(await readFile(manifest.background.service_worker, 'utf8'), context, { timeout: 1000 });
  assert.equal(calls.length, 0);
  assert.ok(listeners.install.length && listeners.startup.length);
  for (const reason of ['install', 'update', 'startup', 'rejected']) {
    reject = reason === 'rejected';
    language = reason === 'install' ? 'de-DE' : 'en-US';
    const handlers = reason === 'startup' ? listeners.startup : listeners.install;
    for (const fn of handlers) await fn({ reason: reject ? 'update' : reason });
    const expected = 'https://molodchyk.com/extensions/uninstall/#product=' + name +
      '&source=chrome&version=' + manifest.version + '&lang=' + language;
    assert.deepEqual(calls.splice(0), [expected], reason);
    assert.equal(warnings.length, reject ? 1 : 0);
  }
}
