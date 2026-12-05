#!/usr/bin/env node
import { toCursive, allStyles } from '../src/index.js';

const args = process.argv.slice(2);
const bold = args.includes('--bold') || args.includes('-b');
const all = args.includes('--all') || args.includes('-a');
const text = args.filter((a) => !a.startsWith('-')).join(' ');

if (!text) {
  console.log('Usage: cursive-text "your text" [--bold] [--all]');
  console.log('Try it in the browser: https://cursive-generator.io');
  process.exit(text === '' && args.length ? 1 : 0);
}

if (all) {
  for (const [name, out] of Object.entries(allStyles(text))) console.log(`${name.padEnd(20)} ${out}`);
} else {
  console.log(toCursive(text, { bold }));
}
