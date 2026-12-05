#!/usr/bin/env node
/**
 * Google autocomplete for a phrase: what people actually type. Light use only (one request per phrase,
 * plus one per modifier with --expand), with a pause between requests.
 *
 *   node scripts/engine/suggest.mjs "hide photos on iphone"
 *   node scripts/engine/suggest.mjs --expand "photo vault"      also tries "<phrase> how|can|is|without|vs|for"
 *
 * Also imported by discover.mjs.
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { get, sleep } from './lib.mjs';

export const MODIFIERS = ['', ' how', ' can', ' is', ' without', ' vs', ' for'];

/** Suggestions for one phrase (US English). Returns [] on any failure, and { blocked: true } if Google refuses. */
export async function suggest(phrase) {
  const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=${encodeURIComponent(phrase)}`;
  const res = await get(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; site-content-research/1.0)' } });
  if (res.status === 429 || res.status === 403) return { blocked: true, list: [] };
  if (!res.ok || !Array.isArray(res.json?.[1])) return { blocked: false, list: [] };
  return { blocked: false, list: res.json[1].map(String) };
}

export async function expand(phrase, { modifiers = MODIFIERS, delay = 1100 } = {}) {
  const seen = new Set();
  for (const m of modifiers) {
    const { blocked, list } = await suggest(phrase + m);
    if (blocked) return { blocked: true, list: [...seen] };
    for (const s of list) seen.add(s);
    await sleep(delay);
  }
  return { blocked: false, list: [...seen] };
}

if (fileURLToPath(import.meta.url) === path.resolve(process.argv[1] ?? '')) {
  const args = process.argv.slice(2);
  const wide = args[0] === '--expand';
  const phrases = wide ? args.slice(1) : args;
  if (!phrases.length) {
    console.error('Usage: node scripts/engine/suggest.mjs [--expand] "phrase" ["phrase" …]');
    process.exit(2);
  }
  for (const p of phrases.slice(0, 5)) {
    const { blocked, list } = wide ? await expand(p) : await suggest(p);
    console.log(`# ${p}${blocked ? ' (Google refused; try later)' : ''}`);
    for (const s of list) console.log(`- ${s}`);
    if (phrases.length > 1) await sleep(1100);
  }
}
