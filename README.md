# cursive-text

Turn any text into cursive letters that you can paste anywhere: Instagram bios, Discord names, TikTok, captions, game names.

```
Hello World  ->  ℋℯ𝓁𝓁ℴ 𝒲ℴ𝓇𝓁𝒹
Hello World  ->  𝓗𝓮𝓵𝓵𝓸 𝓦𝓸𝓻𝓵𝓭   (bold)
```

No dependencies, about 2 KB, works in Node and the browser. Want to try it without code? Use the free [cursive generator](https://cursive-generator.io) in your browser.

[![NoLogin Verified](https://nologin.tools/badges/flat.svg)](https://nologin.tools/badge/cursive-generator-io)

## Install

```bash
npm install cursive-text
```

## Use

```js
import { toCursive, styles, allStyles, toPlain } from 'cursive-text';

toCursive('Emma Rose');                  // 'ℰ𝓂𝓂𝒶 ℛℴ𝓈ℯ'
toCursive('Emma Rose', { bold: true });  // '𝓔𝓶𝓶𝓪 𝓡𝓸𝓼𝓮'

styles.cursiveHearts('Ana');             // '♡ 𝒜𝓃𝒶 ♡'
allStyles('Ana');                        // every style at once

toPlain('𝓔𝓶𝓶𝓪 𝓡𝓸𝓼𝓮');                    // 'Emma Rose'
```

### Styles

| Name | Example |
| --- | --- |
| `cursive` | ℋℯ𝓁𝓁ℴ |
| `boldCursive` | 𝓗𝓮𝓵𝓵𝓸 |
| `cursiveHearts` | ♡ ℋℯ𝓁𝓁ℴ ♡ |
| `cursiveFlowers` | ❀ ℋℯ𝓁𝓁ℴ ❀ |
| `boldCursiveSparkles` | ✨ 𝓗𝓮𝓵𝓵𝓸 ✨ |
| `underlinedCursive` | 𝓗̲𝓮̲𝓵̲𝓵̲𝓸̲ |
| `strikeCursive` | 𝓗̶𝓮̶𝓵̶𝓵̶𝓸̶ |
| `spacedCursive` | 𝓗 𝓮 𝓵 𝓵 𝓸 |

### Command line

```bash
npx cursive-text "Hello World"
npx cursive-text "Hello World" --bold
npx cursive-text "Hello World" --all
```

## How it works

These are not fonts. Unicode has a block called Mathematical Alphanumeric Symbols with a script (cursive) version of every Latin letter, so the text stays cursive wherever you paste it, even where you can't pick a font.

One catch: 11 regular script letters (B, E, F, H, I, L, M, R, e, g, o) were in Unicode before that block existed, so their slots in the block are empty. Naive converters show empty boxes for them. This package maps them to the older characters (ℬ ℰ ℱ ℋ ℐ ℒ ℳ ℛ ℯ ℊ ℴ), so every letter shows up. Bold script has no gaps and also covers digits.

`toPlain` goes the other way. It uses Unicode NFKC normalization to turn fancy text back into plain letters, which is handy for search, sorting or checking usernames.

## Things to know

- Screen readers read these characters one by one or as math symbols, so don't use them for important text like headings or buttons.
- A few old phones and some apps can't show every character.
- Only the letters A to Z (and digits in bold) change. Accented letters, emoji and punctuation stay as they are.

## Learn real cursive handwriting

This package makes text look cursive. If you want to learn to write it by hand, there is a free [cursive alphabet chart](https://cursive-generator.io/cursive-alphabet) with every letter, stroke order animations and printable worksheets.

## License

MIT
