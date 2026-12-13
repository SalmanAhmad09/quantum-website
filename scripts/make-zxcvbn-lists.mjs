#!/usr/bin/env node
/**
 * Writes src/lib/tools/zxcvbn-lists.json: the zxcvbn-ts dictionaries the password checker uses, trimmed.
 *
 * Each list is ranked, most common first, so cutting its long tail costs little accuracy (a rare surname is
 * worth few guesses either way) and roughly halves what the checker downloads. Re-run after updating the
 * @zxcvbn-ts packages:  node scripts/make-zxcvbn-lists.mjs
 */
import { writeFileSync } from 'node:fs';
import * as common from '@zxcvbn-ts/language-common';
import * as en from '@zxcvbn-ts/language-en';

const KEEP = { 'passwords-common': 30000, 'commonWords-en': 25000, 'lastnames-en': 10000 };
const dictionary = {};
for (const [name, words] of Object.entries({ ...common.dictionary, ...en.dictionary })) {
  if (!Array.isArray(words)) continue;
  dictionary[name] = KEEP[name] ? words.slice(0, KEEP[name]) : words;
}
const out = { dictionary, graphs: common.adjacencyGraphs, translations: en.translations };
const path = new URL('../src/lib/tools/zxcvbn-lists.json', import.meta.url);
writeFileSync(path, JSON.stringify(out));
console.log(`Wrote ${path.pathname}: ${Object.values(dictionary).reduce((n, w) => n + w.length, 0)} words`);
