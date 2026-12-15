import test from 'node:test';
import assert from 'node:assert/strict';
import { preferences } from '../src/platform/preferences.js';

const store = preferences({ enabled: true, mode: 'card' }, { mode: ['card', 'image'] });
test('unknown keys and invalid values never enable unsupported modes', () => {
  assert.deepEqual(store.normalize({ enabled: 'no', mode: 'script', other: 123 }), {
    enabled: true,
    mode: 'card',
  });
  assert.deepEqual(store.normalize({ enabled: false, mode: 'image' }), { enabled: false, mode: 'image' });
});
test('a change racing initial load wins without a flash of defaults', async () => {
  let listener, resolve;
  const seen = [];
  globalThis.chrome = {
    storage: {
      onChanged: {
        addListener: (fn) => {
          listener = fn;
        },
        removeListener: (fn) => {
          if (fn === listener) listener = null;
        },
      },
      local: {
        get: () =>
          new Promise((done) => {
            resolve = done;
          }),
      },
    },
  };
  try {
    const dispose = store.watch((state) => seen.push(state));
    listener({ enabled: { newValue: false } }, 'local');
    listener({ mode: { newValue: 'card' } }, 'sync');
    assert.equal(seen.length, 0);
    resolve({ enabled: true, mode: 'image' });
    await new Promise((done) => setImmediate(done));
    assert.deepEqual(seen, [{ enabled: false, mode: 'image' }]);
    listener({ unrelated: { newValue: 0 } }, 'local');
    assert.equal(seen.length, 1);
    listener({ enabled: {} }, 'local');
    assert.deepEqual(seen.at(-1), { enabled: true, mode: 'image' });
    dispose();
    assert.equal(listener, null);
  } finally {
    delete globalThis.chrome;
  }
});
test('write individual settings only and reset the known keys', async () => {
  const writes = [];
  globalThis.chrome = { storage: { local: { set: async (data) => writes.push(data) } } };
  try {
    await assert.rejects(() => store.set('unknown', true));
    await store.set('enabled', false);
    await store.set('mode', 'unknown');
    await store.reset();
    assert.deepEqual(writes, [{ enabled: false }, { mode: 'card' }, { enabled: true, mode: 'card' }]);
  } finally {
    delete globalThis.chrome;
  }
});
