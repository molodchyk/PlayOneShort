import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { verifyUninstall } from './verify-uninstall.mjs';
process.chdir(fileURLToPath(new URL('../build/chrome/', import.meta.url)));
const json = async (path) => JSON.parse(await readFile(path, 'utf8'));
const manifest = await json('manifest.json');
assert.equal(manifest.manifest_version, 3);
assert.equal(manifest.incognito, 'not_allowed');
assert.deepEqual(manifest.permissions, ['storage']);
for (const k of [
  'host_permissions',
  'optional_host_permissions',
  'externally_connectable',
  'web_accessible_resources',
  'update_url',
  'key',
])
  assert(!Object.hasOwn(manifest, k));
const script = manifest.content_scripts?.[0];
assert.deepEqual(script?.matches || [], ['https://www.youtube.com/*']);
if (script) {
  assert.deepEqual(script.js, ['content.js']);
  assert.equal(script.run_at, 'document_idle');
  assert(!script.all_frames);
  for (const css of script.css || []) await readFile(css);
}
for (const [size, path] of Object.entries(manifest.icons)) {
  const png = await readFile(path);
  assert.equal(png.toString('ascii', 1, 4), 'PNG');
  assert.equal(png.readUInt32BE(16), Number(size));
  assert.equal(png.readUInt32BE(20), Number(size));
}
const messages = await json('_locales/en/messages.json');
for (const lang of await readdir('_locales')) {
  const dict = await json('_locales/' + lang + '/messages.json');
  assert.deepEqual(Object.keys(dict).sort(), Object.keys(messages).sort());
  assert(dict.appName.message.length <= 45);
  assert(dict.shortName.message.length <= 12);
  assert(dict.appDescription.message.length <= 132);
  for (const [key, entry] of Object.entries(dict)) {
    assert.equal(typeof entry.message, 'string');
    assert(entry.message.trim(), key);
    assert.deepEqual(entry.placeholders, messages[key].placeholders, key);
  }
}
const pages = ['popup', ...(manifest.options_ui ? ['options'] : [])];
for (const name of pages) {
  const html = await readFile(name + '.html', 'utf8');
  assert.match(html, new RegExp('src="' + name + '\\.js"'));
  assert.match(html, new RegExp('href="' + name + '\\.css"'));
  assert.doesNotMatch(html, /<script[^>]+(?:https?:|data:)|\bon\w+=/i);
  for (const match of html.matchAll(/data-(?:i18n|hint|label)="(\w+)"/g))
    assert(messages[match[1]], match[1]);
  await readFile(name + '.css');
}
for (const name of [...pages, ...(manifest.background ? ['worker'] : []), ...(script ? ['content'] : [])]) {
  const js = await readFile(name + '.js', 'utf8');
  assert.doesNotMatch(
    js,
    /\b(?:fetch|eval|import|Function|sendBeacon|XMLHttpRequest|WebSocket)\s*\(|\.innerHTML\s*=/
  );
  for (const match of js.matchAll(/\bt\("(\w+)"/g)) assert(messages[match[1]], match[1]);
}
assert.match(await readFile('LICENSE', 'utf8'), /GNU GENERAL PUBLIC LICENSE/);
const privacy = await readFile('PRIVACY.md', 'utf8');
assert.match(privacy, /Limited Use/);
assert.match(privacy, /Formspree/);
await verifyUninstall(manifest);
console.log('Verified permissions, package, icons, locales and uninstall feedback.');
