#!/usr/bin/env node
/**
 * Lighthouse (mobile) for the site's key pages against a locally served build. Writes HTML and JSON
 * reports to .lighthouse/ and a score table to the GitHub run summary. Informational: it flags pages
 * below the brief's targets (BRIEF §8) but never fails the run.
 *
 *   npm run build && npx astro preview --port 4321 &   then   node scripts/lighthouse.mjs [base-url]
 * Needs Chrome; GitHub's Ubuntu runners have it (.github/workflows/lighthouse.yml).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, summary } from './engine/lib.mjs';

const BASE = (process.argv[2] ?? 'http://127.0.0.1:4321').replace(/\/$/, '');
const PAGES = [
  ['home', '/'],
  ['feature', '/features/calculator-vault/'],
  ['guide', '/guides/hide-photos-on-iphone/'],
  ['tool', '/tools/photo-privacy-scanner/'],
  ['pricing', '/pricing/'],
];
const TARGET = { performance: 95, accessibility: 100, 'best-practices': 95, seo: 100 };
const OUT = path.join(ROOT, '.lighthouse');
fs.mkdirSync(OUT, { recursive: true });

const rows = [];
for (const [name, p] of PAGES) {
  const base = path.join(OUT, name);
  try {
    execFileSync('npx', ['--yes', 'lighthouse@13', BASE + p, '--quiet', '--output=json', '--output=html', `--output-path=${base}`,
      '--only-categories=performance,accessibility,best-practices,seo', '--chrome-flags=--headless=new --no-sandbox'], { stdio: 'inherit' });
    const r = JSON.parse(fs.readFileSync(`${base}.report.json`, 'utf8'));
    const score = (k) => Math.round((r.categories[k]?.score ?? 0) * 100);
    const audit = (k) => r.audits[k]?.displayValue ?? '–';
    rows.push({ name, p, perf: score('performance'), a11y: score('accessibility'), bp: score('best-practices'), seo: score('seo'),
      lcp: audit('largest-contentful-paint'), cls: audit('cumulative-layout-shift'), tbt: audit('total-blocking-time') });
  } catch (e) {
    rows.push({ name, p, error: String(e.message ?? e).split('\n')[0] });
  }
}

const mark = (v, t) => (v >= t ? `${v}` : `**${v}** ⚠️`);
const table = [
  '| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |',
  '|---|---|---|---|---|---|---|---|',
  ...rows.map((r) => r.error ? `| ${r.p} | failed: ${r.error} |||||||`
    : `| ${r.p} | ${mark(r.perf, TARGET.performance)} | ${mark(r.a11y, TARGET.accessibility)} | ${mark(r.bp, TARGET['best-practices'])} | ${mark(r.seo, TARGET.seo)} | ${r.lcp} | ${r.cls} | ${r.tbt} |`),
].join('\n');
console.log(`\n${table}\n`);
summary(`### Lighthouse (mobile)\n\n${table}\n\nTargets: performance ≥ ${TARGET.performance}, accessibility ${TARGET.accessibility}, best practices ≥ ${TARGET['best-practices']}, SEO ${TARGET.seo}. Full reports are in the \`lighthouse\` artifact.`);
