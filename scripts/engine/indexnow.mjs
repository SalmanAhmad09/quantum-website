#!/usr/bin/env node
/**
 * Tells IndexNow search engines (Bing, Yandex, Seznam, Naver and others) that pages changed, so they
 * recrawl within minutes instead of weeks. Bing also feeds Copilot and ChatGPT search. Google doesn't
 * use IndexNow; it finds changes through the sitemap.
 *
 *   node scripts/engine/indexnow.mjs [--wait] <file or /url/path> ...
 *       Files such as src/content/guides/x.mdx or src/pages/about.astro map to their URLs; other files are ignored.
 *       --wait  first waits (up to 10 minutes) until each changed article is live with its new date.
 *   node scripts/engine/indexnow.mjs --all     every URL in the live sitemap (use once at launch)
 *
 * The key is the public/<32 hex>.txt file; it isn't secret (the protocol publishes it).
 * Does nothing, successfully, until the site is live and serves that key file.
 */
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SITE, fileToUrl, frontMatter, get, sleep, summary } from './lib.mjs';

const args = process.argv.slice(2);
const wait = args.includes('--wait');
const all = args.includes('--all');
const inputs = args.filter((a) => !a.startsWith('--'));

const keyFile = fs.readdirSync(path.join(ROOT, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) { console.error('No IndexNow key file (public/<32 hex characters>.txt).'); process.exit(1); }
const key = keyFile.slice(0, -4);
const keyLocation = `${SITE}/${keyFile}`;

const live = await get(keyLocation);
if (!live.ok || live.text.trim() !== key) {
  console.log(`The site isn't serving ${keyLocation} yet (status ${live.status}); skipping IndexNow until it's live.`);
  process.exit(0);
}

const urls = new Set();
const expectDate = new Map(); // url -> updated date that must be live before we notify
if (all) {
  const sitemap = await get(`${SITE}/sitemap.xml`);
  for (const m of sitemap.text.matchAll(/<loc>([^<]+)<\/loc>/g)) urls.add(m[1]);
}
for (const input of inputs) {
  const p = input.startsWith('/') ? input : fileToUrl(input);
  if (!p) continue;
  urls.add(SITE + p);
  const hub = p.match(/^\/(guides|learn|compare|tools)\/[^/]+\/$/);
  if (hub) urls.add(`${SITE}/${hub[1]}/`);
  const abs = path.join(ROOT, input);
  if (input.endsWith('.mdx') && fs.existsSync(abs)) expectDate.set(SITE + p, frontMatter(fs.readFileSync(abs, 'utf8')).updated);
}
if (!urls.size) { console.log('No page URLs among the changed files; nothing to notify.'); process.exit(0); }

if (wait) {
  const deadline = Date.now() + 10 * 60_000;
  for (const url of urls) {
    const date = expectDate.get(url);
    for (;;) {
      const r = await get(url);
      if (r.ok && (!date || r.text.includes(`datetime="${date}"`))) break;
      if (Date.now() > deadline) { console.log(`Gave up waiting for ${url} (status ${r.status}); notifying anyway.`); break; }
      await sleep(15_000);
    }
  }
}

const urlList = [...urls];
const res = await get('https://api.indexnow.org/indexnow', {
  method: 'POST',
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITE).host, key, keyLocation, urlList }),
});
const ok = res.status === 200 || res.status === 202;
console.log(`IndexNow ${ok ? 'accepted' : 'rejected'} ${urlList.length} URL(s) (HTTP ${res.status})${ok ? '' : `: ${res.text.slice(0, 200)}`}`);
for (const u of urlList) console.log(`  ${u}`);
summary(`### IndexNow\n\n${ok ? 'Accepted' : `Rejected (HTTP ${res.status})`}: ${urlList.length} URL(s)\n\n${urlList.map((u) => `- ${u}`).join('\n')}`);
process.exit(ok ? 0 : 1);
