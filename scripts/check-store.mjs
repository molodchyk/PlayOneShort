// Check the public materials separately from the runtime ZIP.
import { readFile, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const base = 'store-listing/chrome-web-store/';
const source = 'https://github.com/molodchyk/PlayOneShort';
const texts = [
  'README.md',
  'PRIVACY.md',
  'docs/reviewer-notes.md',
  'docs/chrome-web-store-additional-fields.md',
  'docs/chrome-web-store-privacy-form.md',
  'docs/chrome-web-store-category.md',
];
for (const name of texts) {
  const text = await readFile(name, 'utf8');
  assert(!/(TODO|FIXME|localhost|[A-Z]:[\\/]Users[\\/])/i.test(text), name);
}
const policy = await readFile('docs/chrome-web-store-privacy-form.md', 'utf8');
assert(policy.includes(source + '/blob/main/PRIVACY.md'));
assert(policy.includes('remote_code:\nno'));
for (const key of ['no_sell_or_transfer', 'no_unrelated_use', 'no_creditworthiness'])
  assert(policy.includes('certification.' + key + ':\nyes'));
for (const locale of await readdir('_locales')) {
  const text = await readFile(base + 'listing/' + locale + '.txt', 'utf8');
  assert(text.trimEnd().endsWith(source) && text.includes('GPL-3.0') && text.length <= 16000);
}
async function image(path, w, h, alpha = false) {
  const file = await readFile(base + 'media/' + path);
  assert.equal(file.toString('ascii', 1, 4), 'PNG', path);
  assert.equal(file.readUInt32BE(16), w, path);
  assert.equal(file.readUInt32BE(20), h, path);
  if (!alpha) assert.equal(file[25], 2, 'Expected RGB PNG at ' + path);
  return file;
}
assert.deepEqual(await image('icon-128.png', 128, 128, true), await readFile('assets/icons/icon-128.png'));
await image('promo/small-promo.png', 440, 280);
await image('promo/marquee-promo.png', 1400, 560);
const folder = 'screenshots/';
const all = await readdir(base + 'media/' + folder, { withFileTypes: true });
const globals = all.filter((e) => e.isFile());
assert(globals.length >= 1 && globals.length <= 5);
for (const entry of globals) await image(folder + entry.name, 1280, 800);
for (const locale of all.filter((e) => e.isDirectory())) {
  const files = await readdir(base + 'media/' + folder + locale.name);
  assert(files.length >= 1 && files.length <= 5);
  for (const name of files) await image(folder + locale.name + '/' + name, 1280, 800);
}
console.log('Verified public docs, store descriptions, screenshots, icon and promo files.');
