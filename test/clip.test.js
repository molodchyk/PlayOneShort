import test from 'node:test';
import assert from 'node:assert/strict';
import { clipAt, parseStart, clock, target, shouldStartAt, shortcut } from '../src/features/clip.js';

const root = 'https://www.youtube.com/';
const short = 'shorts/123456789_-';
test('only exact desktop Short links', () => {
  for (const path of [
    'watch?v=123456789_-',
    'shorts',
    'shorts/abc',
    'results?q=shorts',
    short + '/other',
  ]) {
    assert.equal(clipAt(root + path), null);
  }
  assert.equal(clipAt('https://m.youtube.com/' + short), null);
  assert.equal(clipAt(root + short + '/').id, '123456789_-');
});
test('native shared timestamp formats', () => {
  for (const [suffix, seconds] of [
    ['?si=x&t=27', 27],
    ['?t=21s', 21],
    ['?t=1m4s', 64],
    ['?start=6', 6],
    ['#t=4', 4],
    ['?t=1h1m', 3660],
    ['?t=3.5s', 3.5],
  ]) {
    assert.equal(clipAt(root + short + suffix).start, seconds);
  }
  for (const invalid of ['-2', 'NaN', '1m7', '4s2', '03:05', '5s5s', '1234567890123456789', '', null, '1x'])
    assert.equal(parseStart(invalid), 0);
});
test('do not undo a site seek or jump beyond duration', () => {
  assert(shouldStartAt(14, 0.8, 20));
  for (const row of [
    [0, 0, 20],
    [14, 14.2, 20],
    [4, 2.7, 99],
    [3, 0, 3],
    [3, 0, NaN],
    [3, 0, Infinity],
  ])
    assert(!shouldStartAt(...row));
});
test('bounded seeking and time', () => {
  assert.equal(target(1, -5, 90), 0);
  assert.equal(target(88, 5, 90), 90);
  assert.equal(target(4, 5, Infinity), null);
  assert.equal(target(5, 5, 0), null);
  assert.equal(clock(72.5), '1:12');
  assert.equal(clock(-1), '0:00');
});
test('ignore browser shortcuts and unwanted repeat', () => {
  for (const k of ['ctrlKey', 'shiftKey', 'altKey', 'metaKey', 'isComposing', 'defaultPrevented'])
    assert.equal(shortcut({ key: 'ArrowRight', [k]: true }), null);
  assert.equal(shortcut({ key: 'ArrowLeft' }), 'back');
  assert.equal(shortcut({ key: 'ArrowRight' }), 'forward');
  assert.equal(shortcut({ key: ' ' }), 'toggle');
  assert.equal(shortcut({ key: ' ', repeat: true }), null);
  assert.equal(shortcut({ key: 'ArrowUp' }), null);
});
