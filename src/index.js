const cp = (n) => String.fromCodePoint(n);

const SCRIPT_EXCEPTIONS = { B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ', e: 'ℯ', g: 'ℊ', o: 'ℴ' };

function mapper(upper, lower, digits, exceptions = {}) {
  return (text) =>
    Array.from(String(text), (ch) => {
      if (exceptions[ch]) return exceptions[ch];
      const c = ch.codePointAt(0);
      if (c >= 65 && c <= 90) return cp(upper + c - 65);
      if (c >= 97 && c <= 122) return cp(lower + c - 97);
      if (digits && c >= 48 && c <= 57) return cp(digits + c - 48);
      return ch;
    }).join('');
}

const script = mapper(0x1d49c, 0x1d4b6, 0, SCRIPT_EXCEPTIONS);
const boldScript = mapper(0x1d4d0, 0x1d4ea, 0x1d7ce);
const wrap = (fn, left, right) => (text) => (String(text).trim() ? left + fn(text) + right : String(text));
const mark = (fn, combining) => (text) => Array.from(fn(text), (c) => (c.trim() ? c + combining : c)).join('');

export const styles = {
  cursive: script,
  boldCursive: boldScript,
  cursiveHearts: wrap(script, '♡ ', ' ♡'),
  cursiveFlowers: wrap(script, '❀ ', ' ❀'),
  boldCursiveSparkles: wrap(boldScript, '✨ ', ' ✨'),
  underlinedCursive: mark(boldScript, '̲'),
  strikeCursive: mark(boldScript, '̶'),
  spacedCursive: (text) => Array.from(boldScript(text)).join(' '),
};

export function toCursive(text, { bold = false } = {}) {
  return bold ? boldScript(text) : script(text);
}

export function toPlain(text) {
  return String(text).normalize('NFKC').replace(/[̶̲]/g, '');
}

export function allStyles(text) {
  return Object.fromEntries(Object.entries(styles).map(([name, fn]) => [name, fn(text)]));
}

export default toCursive;
