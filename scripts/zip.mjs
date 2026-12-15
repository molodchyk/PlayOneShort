// Deterministic ZIP with standard CRC32, raw DEFLATE, a fixed DOS date and no path metadata.
import { deflateRawSync, crc32 } from 'node:zlib';
import { createHash } from 'node:crypto';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import assert from 'node:assert/strict';
process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const pkg = JSON.parse(await readFile('package.json', 'utf8'));
const root = 'build/chrome';
const local = [],
  central = [];
let offset = 0;
const two = (v) => {
  const b = Buffer.alloc(2);
  b.writeUInt16LE(v);
  return b;
};
const four = (v) => {
  const b = Buffer.alloc(4);
  b.writeUInt32LE(v);
  return b;
};
async function paths(at = '') {
  const files = [];
  for (const entry of await readdir(join(root, at), { withFileTypes: true })) {
    assert(!entry.isSymbolicLink());
    const rel = at + entry.name;
    if (entry.isDirectory()) files.push(...(await paths(rel + '/')));
    else {
      assert(entry.isFile());
      files.push(rel);
    }
  }
  return files.sort();
}
for (const path of await paths()) {
  const data = await readFile(join(root, path)),
    name = Buffer.from(path);
  const zipped = deflateRawSync(data, { level: 9 });
  const common = [
    two(20),
    two(2048),
    two(8),
    two(0),
    two(33),
    four(crc32(data)),
    four(zipped.length),
    four(data.length),
    two(name.length),
    two(0),
  ];
  const file = Buffer.concat([four(0x04034b50), ...common, name, zipped]);
  central.push(
    Buffer.concat([
      four(0x02014b50),
      two(20),
      ...common,
      two(0),
      two(0),
      two(0),
      four(0),
      four(offset),
      name,
    ])
  );
  local.push(file);
  offset += file.length;
}
const index = Buffer.concat(central);
const zip = Buffer.concat([
  ...local,
  index,
  four(0x06054b50),
  two(0),
  two(0),
  two(central.length),
  two(central.length),
  four(index.length),
  four(offset),
  two(0),
]);
const name = pkg.name + '-' + pkg.version + '.zip';
await mkdir('dist', { recursive: true });
for (const f of await readdir('dist')) assert.equal(f, name, 'Review previous distribution files');
await writeFile('dist/' + name, zip);
console.log(createHash('sha256').update(zip).digest('hex'), name, zip.length);
