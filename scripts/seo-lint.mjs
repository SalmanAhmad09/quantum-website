#!/usr/bin/env node
/**
 * SEO and content lint for the built site (dist/). Run after `astro build`:
 *   npm run verify        (build + lint)
 *   npm run lint:seo      (lint an existing build)
 *
 * Errors fail the run (exit 1); warnings are printed. No dependencies: Node built-ins only.
 * The daily content engine runs this before opening a pull request, so keep it fast and strict.
 */
import fs from 'node:fs';
import path from 'node:path';

const SITE = 'https://quantumphotovault.com';
const DIST = path.resolve(process.argv[2] ?? 'dist');
const BANNED = /\b(unbreakable|unhackable|military[- ]grade|quantum[- ]proof|100% secure|hack-?proof)\b/gi;
const INTERNAL_NAME = /qvault/i;

if (!fs.existsSync(DIST)) {
  console.error(`No build found at ${DIST}. Run \`npm run build\` first.`);
  process.exit(1);
}

const errors = [];
const warnings = [];
const err = (file, msg) => errors.push(`${file}: ${msg}`);
const warn = (file, msg) => warnings.push(`${file}: ${msg}`);

const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
  const p = path.join(dir, d.name);
  return d.isDirectory() ? walk(p) : [p];
});
const files = walk(DIST);
const rel = (p) => path.relative(DIST, p);
const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&#x27;/g, "'")
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)));

/** URL path → file in dist, or null. */
function resolvePath(urlPath) {
  const clean = decodeURIComponent(urlPath.split(/[?#]/)[0]);
  const candidates = clean.endsWith('/') ? [path.join(DIST, clean, 'index.html')] : [path.join(DIST, clean), path.join(DIST, clean, 'index.html')];
  return candidates.find((c) => fs.existsSync(c) && fs.statSync(c).isFile()) ?? null;
}

const pageInfo = new Map(); // urlPath -> { noindex }
const htmlFiles = files.filter((f) => f.endsWith('.html'));

for (const file of htmlFiles) {
  const name = rel(file);
  const html = fs.readFileSync(file, 'utf8');
  const urlPath = '/' + name.replace(/index\.html$/, '').replace(/\.html$/, '/');
  const is404 = name === '404.html' || name.startsWith('404/');
  const noindex = /<meta name="robots" content="[^"]*noindex/.test(html);
  pageInfo.set(urlPath, { noindex });

  // Title
  const titles = [...html.matchAll(/<title>([^<]*)<\/title>/g)].map((m) => decode(m[1]));
  if (titles.length !== 1) err(name, `expected 1 <title>, found ${titles.length}`);
  else if (titles[0].length > 68) warn(name, `title is ${titles[0].length} characters (aim for ≤ 60): "${titles[0]}"`);

  // Description
  const desc = html.match(/<meta name="description" content="([^"]*)"/);
  if (!desc) err(name, 'missing meta description');
  else {
    const d = decode(desc[1]);
    if (!noindex && (d.length < 70 || d.length > 165)) warn(name, `description is ${d.length} characters (aim for 120–160)`);
  }

  // Canonical
  const canon = html.match(/<link rel="canonical" href="([^"]+)"/);
  if (!canon) { if (!is404) err(name, 'missing canonical'); }
  else if (!canon[1].startsWith(SITE)) err(name, `canonical is not on ${SITE}: ${canon[1]}`);
  else if (!is404 && canon[1] !== SITE + urlPath) err(name, `canonical ${canon[1]} does not match the page URL ${SITE + urlPath}`);

  // One H1
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) err(name, `expected 1 <h1>, found ${h1s}`);

  // Social image exists
  const og = html.match(/<meta property="og:image" content="([^"]+)"/);
  if (!og) err(name, 'missing og:image');
  else if (og[1].startsWith(SITE) && !resolvePath(og[1].slice(SITE.length))) err(name, `og:image not found in build: ${og[1]}`);

  // Images need alt. alt="" (which Astro writes as a bare `alt`) is right for decorative images.
  for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt(?=[\s=>\/])/.test(m[0])) err(name, `<img> without alt: ${m[0].slice(0, 90)}…`);

  // Structured data parses
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(m[1]); } catch (e) { err(name, `invalid JSON-LD: ${e.message}`); }
  }

  // Internal links resolve
  for (const m of html.matchAll(/\shref="(\/[^"]*)"/g)) {
    const href = decode(m[1]);
    if (href.startsWith('//')) continue;
    if (!resolvePath(href)) err(name, `broken internal link: ${href}`);
    else if (!href.split(/[?#]/)[0].endsWith('/') && !path.extname(href.split(/[?#]/)[0])) warn(name, `internal link without trailing slash: ${href}`);
  }
  for (const m of html.matchAll(/\shref="(https:\/\/quantumphotovault\.com[^"]*)"/g)) {
    if (!resolvePath(decode(m[1]).slice(SITE.length) || '/')) err(name, `broken absolute link to this site: ${m[1]}`);
  }

  // Visible text checks
  const text = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ');
  for (const m of text.matchAll(BANNED)) {
    const before = text.slice(Math.max(0, m.index - 2), m.index);
    const after = text.slice(m.index + m[0].length, m.index + m[0].length + 2);
    const quoted = /[“"‘']/.test(before) && /[”"’']/.test(after);
    if (!quoted) err(name, `banned claim "${m[0]}" (quote it if you are warning against it): …${text.slice(Math.max(0, m.index - 50), m.index + 50)}…`);
  }
}

// The internal working name must never reach a visitor, in any text file.
for (const file of files.filter((f) => /\.(html|xml|txt|webmanifest|json)$/.test(f))) {
  const body = fs.readFileSync(file, 'utf8');
  const m = body.match(INTERNAL_NAME);
  if (m) err(rel(file), `contains the internal name "${m[0]}"`);
}

// Sitemap: every URL exists and is indexable; every indexable page is listed.
const sitemapFile = path.join(DIST, 'sitemap.xml');
if (!fs.existsSync(sitemapFile)) err('sitemap.xml', 'missing');
else {
  const xml = fs.readFileSync(sitemapFile, 'utf8');
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const listed = new Set();
  for (const loc of locs) {
    if (!loc.startsWith(SITE)) { err('sitemap.xml', `URL not on ${SITE}: ${loc}`); continue; }
    const p = loc.slice(SITE.length) || '/';
    listed.add(p);
    if (!resolvePath(p)) err('sitemap.xml', `lists a page that doesn't exist: ${p}`);
    else if (pageInfo.get(p)?.noindex) err('sitemap.xml', `lists a noindex page: ${p}`);
  }
  for (const [p, info] of pageInfo) if (!info.noindex && !p.startsWith('/404') && !listed.has(p)) warn('sitemap.xml', `indexable page not listed: ${p}`);
  const lastmods = [...xml.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  if (lastmods.length !== locs.length) err('sitemap.xml', 'every <url> needs a <lastmod>');
}

for (const f of ['robots.txt', 'llms.txt', 'rss.xml', '_headers', '404.html']) if (!fs.existsSync(path.join(DIST, f))) err(f, 'missing from build');

const show = (list, label) => { if (list.length) console.log(`\n${label} (${list.length}):\n` + list.map((l) => `  - ${l}`).join('\n')); };
show(warnings, 'Warnings');
show(errors, 'Errors');
console.log(`\nChecked ${htmlFiles.length} pages: ${errors.length} errors, ${warnings.length} warnings.`);
process.exit(errors.length ? 1 : 0);
