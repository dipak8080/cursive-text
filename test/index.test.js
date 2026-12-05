import test from 'node:test';
import assert from 'node:assert/strict';
import { toCursive, toPlain, styles, allStyles } from '../src/index.js';

test('regular cursive uses the reserved letters', () => {
  assert.equal(toCursive('Hello'), 'ℋℯ𝓁𝓁ℴ');
  assert.equal(toCursive('BEFHILMR'), 'ℬℰℱℋℐℒℳℛ');
  assert.equal(toCursive('ego'), 'ℯℊℴ');
});

test('bold cursive covers letters and digits', () => {
  assert.equal(toCursive('Az09', { bold: true }), '𝓐𝔃𝟎𝟗');
});

test('leaves other characters alone', () => {
  assert.equal(toCursive('hi, you! 123'), '𝒽𝒾, 𝓎ℴ𝓊! 123');
  assert.equal(toCursive('café 😀'), '𝒸𝒶𝒻é 😀');
  assert.equal(toCursive(''), '');
});

test('every style round-trips back to plain text', () => {
  for (const [name, fn] of Object.entries(styles)) {
    const out = toPlain(fn('Emma Rose 2026'));
    if (name === 'spacedCursive') assert.equal(out.replace(/ /g, ''), 'EmmaRose2026');
    else assert.match(out, /Emma Rose/, name);
  }
});

test('decorations skip empty input', () => {
  assert.equal(styles.cursiveHearts('   '), '   ');
  assert.equal(styles.cursiveHearts('Ana'), '♡ 𝒜𝓃𝒶 ♡');
});

test('allStyles returns every style', () => {
  assert.deepEqual(Object.keys(allStyles('a')), Object.keys(styles));
});
