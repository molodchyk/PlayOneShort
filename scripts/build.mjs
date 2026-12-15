// Build an auditable directory. Only explicitly named resources enter the package.
import { build } from 'esbuild';
import { readFile, mkdir, writeFile, readdir, stat } from 'node:fs/promises';
import { dirname, relative, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = async (f) => JSON.parse(await readFile(f, 'utf8'));
const manifest = await read('manifest.json');
const pkg = await read('package.json');
assert.equal(pkg.version, manifest.version);
const resources = new Map();
async function copy(path, target = path) {
  resources.set(target, await readFile(path));
}
for (const path of ['manifest.json', 'LICENSE', 'PRIVACY.md', ...Object.values(manifest.icons)])
  await copy(path);
for (const lang of await readdir('_locales')) {
  assert.match(lang, /^[a-z]{2}(?:_[A-Z]{2})?$/);
  await copy('_locales/' + lang + '/messages.json');
}
const entries = { popup: 'src/app/popup/index.js' };
if (manifest.options_ui) entries.options = 'src/app/options/index.js';
if (manifest.content_scripts) entries.content = 'src/app/content/index.js';
if (manifest.background) entries.worker = 'src/app/background/index.js';
for (const [name, entry] of Object.entries(entries)) {
  if (name === 'popup' || name === 'options') await copy(dirname(entry) + '/page.html', name + '.html');
  const compiled = await build({
    entryPoints: [entry],
    outfile: 'build/chrome/' + name + '.js',
    format: name === 'content' ? 'iife' : 'esm',
    bundle: true,
    platform: 'browser',
    target: 'chrome120',
    legalComments: 'inline',
    charset: 'utf8',
    write: false,
    logLevel: 'error',
  });
  for (const item of compiled.outputFiles) {
    const rel = relative('build/chrome', item.path);
    assert.match(rel, /^(popup|options|content|worker)\.(js|css)$/);
    resources.set(rel, item.contents);
  }
}
if (manifest.content_scripts && resources.has('content.css')) {
  assert(manifest.content_scripts[0].css?.includes('content.css'), 'Declare content.css in the manifest');
}
const root = 'build/chrome';
await mkdir(root, { recursive: true });
for (const p of await readdir(root, { recursive: true, withFileTypes: true })) {
  if (p.isDirectory()) continue;
  const rel = relative(root, join(p.parentPath, p.name)).replaceAll('\\', '/');
  if (!p.isFile() || !resources.has(rel)) throw Error('Review unexpected build file ' + rel);
}
for (const [key, data] of resources) {
  const dst = join(root, key);
  await mkdir(dirname(dst), { recursive: true });
  await writeFile(dst, data);
}
console.log(pkg.name, manifest.version, resources.size, 'runtime files');
