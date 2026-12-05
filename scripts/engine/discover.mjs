#!/usr/bin/env node
/**
 * Daily discovery for the content engine: what people search for, how the site does on it, and which
 * pages are due for a check. Writes .engine/opportunities.json and .engine/opportunities.md, which the
 * engine reads before it picks today's job (see .claude/skills/content-engine/SKILL.md).
 *
 * Every source is optional; a missing credential just skips that source:
 *   Google Search Console  GSC_SERVICE_ACCOUNT_JSON (service-account key JSON) + GSC_PROPERTY (e.g. sc-domain:quantumphotovault.com)
 *   Bing Webmaster Tools   BING_WEBMASTER_API_KEY
 *   Google autocomplete    on by default for a rotating handful of docs/engine/seeds.txt; ENGINE_SUGGEST=off skips it
 * Other settings: ENGINE_NEW_PER_WEEK (default 4), ENGINE_OPEN_PRS (set by the workflow), ENGINE_SUGGEST_SEEDS (default 8).
 *
 *   node scripts/engine/discover.mjs
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, SITE, bestMatch, daysAgo, get, iosCurrent, readArticles, similarity, sleep, summary, today } from './lib.mjs';
import { MODIFIERS, suggest } from './suggest.mjs';

const OUT = path.join(ROOT, '.engine');
const env = process.env;
const WEEK_CAP = Number(env.ENGINE_NEW_PER_WEEK || 4);
const OPEN_PRS = Number(env.ENGINE_OPEN_PRS || 0);
const SEEDS_PER_DAY = Number(env.ENGINE_SUGGEST_SEEDS || 8);
/** Never targets: spying on someone, getting into someone else's phone, or hiding things from parents (docs/CONTENT-STYLE.md §10). */
const POLICY = /\b(spy|spying|stalk|track(ing)? (my |his |her |someone)|someone else'?s|catch(ing)? (a |my )?cheat|cheating|girlfriend|boyfriend|wife'?s|husband'?s|partner'?s phone|parents?|mom|dad|mum|kids? (from|can'?t)|teen|find hidden (apps|photos|vault)|detect (a )?vault|how to tell if (someone|my)|hack(ing)? into)\b/i;
const OFF_LANE = /\b(android|samsung|galaxy|pixel|xiaomi|huawei|oppo|motorola|windows|pc|chromebook|apk|whatsapp gb)\b/i;

const articles = readArticles().filter((a) => !a.draft);
const ios = iosCurrent();
const end = daysAgo(3); // Search Console lags 2–3 days
const start = daysAgo(30);
const report = { date: today(), ios, window: { start, end }, sources: {}, gaps: [], striking: [], lowCtr: [], stale: [], suggestions: [], coverage: [], week: {} };

// ---------- Coverage and weekly cap ----------
report.coverage = articles.map(({ url, query, updated, checkedOn, published, title }) => ({ url, query, title, published, updated, checkedOn }));
const weekStart = daysAgo(6);
const publishedThisWeek = articles.filter((a) => a.published >= weekStart).map((a) => a.url);
report.week = { publishedThisWeek, openEnginePRs: OPEN_PRS, cap: WEEK_CAP, newPageAllowed: publishedThisWeek.length + OPEN_PRS < WEEK_CAP };

for (const a of articles) {
  const why = [];
  if (a.collection === 'guides' && ios && a.checkedOn && a.checkedOn.split('.')[0] !== ios.split('.')[0]) why.push(`steps checked on iOS ${a.checkedOn}; current is ${ios}`);
  if (a.updated && a.updated < daysAgo(180)) why.push(`not updated since ${a.updated}`);
  if (why.length) report.stale.push({ url: a.url, why });
}

// ---------- Backlog (so known ideas aren't reported as new) ----------
const backlogFile = path.join(ROOT, 'docs/engine/BACKLOG.md');
const backlog = fs.existsSync(backlogFile)
  ? [...fs.readFileSync(backlogFile, 'utf8').matchAll(/^\|\s*(todo|doing|done|skip|later)\s*\|\s*([^|]+?)\s*\|/gim)].map((m) => ({ status: m[1].toLowerCase(), query: m[2] }))
  : [];
const inBacklog = (q) => backlog.find((b) => similarity(q, b.query) >= 0.4);

// ---------- Google Search Console ----------
const expectedCtr = (pos) => (pos < 1.5 ? 0.28 : pos < 2.5 ? 0.16 : pos < 3.5 ? 0.11 : pos < 4.5 ? 0.08 : pos < 5.5 ? 0.06 : pos < 6.5 ? 0.045 : pos < 7.5 ? 0.035 : pos < 8.5 ? 0.028 : pos < 10.5 ? 0.02 : pos < 20.5 ? 0.01 : 0.003);

async function googleToken(sa) {
  const now = Math.floor(Date.now() / 1000);
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString('base64url');
  const unsigned = `${enc({ alg: 'RS256', typ: 'JWT' })}.${enc({ iss: sa.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600 })}`;
  const sig = crypto.sign('RSA-SHA256', Buffer.from(unsigned), sa.private_key).toString('base64url');
  const res = await get('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${sig}` }).toString(),
  });
  if (!res.json?.access_token) throw new Error(`token request failed (${res.status}): ${res.text.slice(0, 200)}`);
  return res.json.access_token;
}

async function searchConsole() {
  if (!env.GSC_SERVICE_ACCOUNT_JSON || !env.GSC_PROPERTY) return { status: 'not connected (set the GSC_SERVICE_ACCOUNT_JSON secret and GSC_PROPERTY variable)' };
  const token = await googleToken(JSON.parse(env.GSC_SERVICE_ACCOUNT_JSON));
  const res = await get(`https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(env.GSC_PROPERTY)}/searchAnalytics/query`, {
    method: 'POST',
    timeout: 60_000,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ startDate: start, endDate: end, dimensions: ['query', 'page'], rowLimit: 25000, type: 'web', dataState: 'all' }),
  });
  if (!res.ok) throw new Error(`query failed (${res.status}): ${res.text.slice(0, 300)}`);
  return { status: 'ok', rows: (res.json?.rows ?? []).map((r) => ({ query: r.keys[0], page: r.keys[1], clicks: r.clicks, impressions: r.impressions, position: r.position })) };
}

// ---------- Bing Webmaster Tools ----------
async function bing() {
  if (!env.BING_WEBMASTER_API_KEY) return { status: 'not connected (set the BING_WEBMASTER_API_KEY secret)' };
  const res = await get(`https://ssl.bing.com/webmaster/api.svc/json/GetQueryStats?siteUrl=${encodeURIComponent(SITE + '/')}&apikey=${encodeURIComponent(env.BING_WEBMASTER_API_KEY)}`, { timeout: 60_000 });
  if (!res.ok || !Array.isArray(res.json?.d)) throw new Error(`GetQueryStats failed (${res.status}): ${res.text.slice(0, 200)}`);
  const since = Date.parse(start);
  const byQuery = new Map();
  for (const r of res.json.d) {
    const t = Number(String(r.Date).match(/\d+/)?.[0] ?? 0);
    if (t < since) continue;
    const q = byQuery.get(r.Query) ?? { query: r.Query, impressions: 0, clicks: 0, posSum: 0 };
    q.impressions += r.Impressions; q.clicks += r.Clicks; q.posSum += r.AvgImpressionPosition * r.Impressions;
    byQuery.set(r.Query, q);
  }
  return { status: 'ok', queries: [...byQuery.values()].map((q) => ({ query: q.query, impressions: q.impressions, clicks: q.clicks, position: q.impressions ? q.posSum / q.impressions : null })) };
}

/** Turn per-(query, page) rows into gap, striking-distance and low-CTR lists. */
function analyse(rows, source) {
  const byQuery = new Map();
  for (const r of rows) {
    const q = byQuery.get(r.query) ?? { query: r.query, impressions: 0, clicks: 0, posSum: 0, pages: [] };
    q.impressions += r.impressions; q.clicks += r.clicks; q.posSum += r.position * r.impressions;
    if (r.page) q.pages.push({ url: r.page.replace(SITE, '') || '/', impressions: r.impressions, position: r.position });
    byQuery.set(r.query, q);
  }
  for (const q of byQuery.values()) {
    q.position = q.impressions ? q.posSum / q.impressions : null;
    q.pages.sort((a, b) => b.impressions - a.impressions);
    if (POLICY.test(q.query) || OFF_LANE.test(q.query)) continue;
    const match = bestMatch(q.query, articles);
    const own = match && match.score >= 0.5 ? match.article : null;
    const ownRow = own && q.pages.find((p) => p.url === own.url);
    if (!own && q.impressions >= 3) {
      report.gaps.push({ source, query: q.query, impressions: q.impressions, clicks: q.clicks, position: round(q.position), rankingPage: q.pages[0]?.url ?? null, closest: match ? { url: match.article.url, overlap: round(match.score) } : null, backlog: inBacklog(q.query)?.status ?? null });
    } else if (own && ownRow && ownRow.position >= 4 && ownRow.position <= 20 && q.impressions >= 10) {
      report.striking.push({ source, url: own.url, query: q.query, impressions: q.impressions, clicks: q.clicks, position: round(ownRow.position) });
    } else if (own && !ownRow && q.impressions >= 10) {
      report.striking.push({ source, url: own.url, query: q.query, impressions: q.impressions, clicks: q.clicks, position: round(q.position), note: `Google shows ${q.pages[0]?.url ?? 'another page'} instead` });
    }
  }
  if (source === 'gsc') {
    const byPage = new Map();
    for (const r of rows) {
      const url = r.page.replace(SITE, '') || '/';
      const p = byPage.get(url) ?? { url, impressions: 0, clicks: 0, posSum: 0 };
      p.impressions += r.impressions; p.clicks += r.clicks; p.posSum += r.position * r.impressions;
      byPage.set(url, p);
    }
    for (const p of byPage.values()) {
      const pos = p.posSum / p.impressions, ctr = p.clicks / p.impressions;
      if (p.impressions >= 100 && pos <= 15 && ctr < expectedCtr(pos) * 0.5) report.lowCtr.push({ url: p.url, impressions: p.impressions, clicks: p.clicks, ctr: round(ctr, 4), position: round(pos), expected: expectedCtr(pos) });
    }
  }
}
const round = (n, d = 1) => (n == null ? null : Math.round(n * 10 ** d) / 10 ** d);

for (const [name, fn, key] of [['gsc', searchConsole, 'rows'], ['bing', bing, 'queries']]) {
  try {
    const r = await fn();
    report.sources[name] = r.status;
    if (r[key]) {
      analyse(r[key], name);
      const totals = r[key].reduce((t, x) => ({ clicks: t.clicks + x.clicks, impressions: t.impressions + x.impressions }), { clicks: 0, impressions: 0 });
      report.sources[name] = `ok: ${totals.clicks} clicks, ${totals.impressions} impressions, ${new Set(r[key].map((x) => x.query)).size} queries`;
    }
  } catch (e) {
    report.sources[name] = `error: ${e.message}`;
  }
}
report.gaps.sort((a, b) => b.impressions - a.impressions);
report.striking.sort((a, b) => b.impressions - a.impressions);
report.lowCtr.sort((a, b) => b.impressions - a.impressions);

// ---------- Autocomplete: phrasings no page covers yet ----------
const seedsFile = path.join(ROOT, 'docs/engine/seeds.txt');
const seeds = fs.existsSync(seedsFile) ? fs.readFileSync(seedsFile, 'utf8').split('\n').map((l) => l.replace(/#.*/, '').trim()).filter(Boolean) : [];
if (env.ENGINE_SUGGEST === 'off' || !seeds.length) {
  report.sources.autocomplete = seeds.length ? 'off' : 'no seeds (docs/engine/seeds.txt)';
} else {
  const dayIndex = Math.floor(Date.now() / 86_400_000);
  const n = Math.min(SEEDS_PER_DAY, seeds.length);
  const todays = Array.from({ length: n }, (_, k) => seeds[(dayIndex * n + k) % seeds.length]);
  const found = new Map();
  let blocked = false, requests = 0;
  outer: for (const seed of todays) {
    for (const m of MODIFIERS) {
      const r = await suggest(seed + m);
      requests++;
      if (r.blocked) { blocked = true; break outer; }
      for (const s of r.list) if (!found.has(s)) found.set(s, seed);
      await sleep(1100);
    }
  }
  report.sources.autocomplete = `${blocked ? 'stopped early (Google refused)' : 'ok'}: ${requests} requests, seeds: ${todays.join('; ')}`;
  const kept = [];
  for (const [phrase, seed] of found) {
    const q = phrase.replace(/\breddit\b/gi, '').replace(/\s+/g, ' ').trim();
    if (q.split(' ').length < 3 || POLICY.test(q) || OFF_LANE.test(q)) continue;
    const match = bestMatch(q, articles);
    if (match && match.score >= 0.6) continue; // already answered by an article
    if (kept.some((k) => similarity(k.query, q) >= 0.8)) continue; // near-duplicate wording
    kept.push({ query: q, seed, closest: match ? { url: match.article.url, overlap: round(match.score) } : null, backlog: inBacklog(q)?.status ?? null });
  }
  report.suggestions = kept.slice(0, 80);
}

// ---------- Write ----------
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'opportunities.json'), JSON.stringify(report, null, 2));
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|');
const md = [
  `# Opportunities, ${report.date}`,
  '',
  `- iOS version pages are checked against: **${ios}**`,
  `- New pages: ${publishedThisWeek.length} published in the last 7 days + ${OPEN_PRS} open engine pull requests, cap ${WEEK_CAP}. **${report.week.newPageAllowed ? 'A new page is allowed today.' : 'At the cap: refresh an existing page instead.'}**`,
  ...Object.entries(report.sources).map(([k, v]) => `- ${{ gsc: 'Search Console', bing: 'Bing', autocomplete: 'Autocomplete' }[k]}: ${v}`),
  '',
  `## Searches with impressions but no page of their own (${start} to ${end})`,
  '',
  report.gaps.length ? '| Query | Source | Impr. | Clicks | Avg pos | Page Google shows | Closest article (overlap) | Backlog |\n|---|---|---|---|---|---|---|---|\n' + report.gaps.slice(0, 40).map((g) => `| ${esc(g.query)} | ${g.source} | ${g.impressions} | ${g.clicks} | ${g.position ?? ''} | ${g.rankingPage ?? ''} | ${g.closest ? `${g.closest.url} (${g.closest.overlap})` : ''} | ${g.backlog ?? ''} |`).join('\n') : '_None yet._',
  '',
  '## Articles close to the top (refresh candidates)',
  '',
  report.striking.length ? '| Article | Query | Source | Impr. | Clicks | Avg pos | Note |\n|---|---|---|---|---|---|---|\n' + report.striking.slice(0, 30).map((s) => `| ${s.url} | ${esc(s.query)} | ${s.source} | ${s.impressions} | ${s.clicks} | ${s.position ?? ''} | ${s.note ?? ''} |`).join('\n') : '_None yet._',
  '',
  '## Low click-through for their position (title and description candidates)',
  '',
  report.lowCtr.length ? '| Page | Impr. | Clicks | CTR | Avg pos | Typical CTR |\n|---|---|---|---|---|---|\n' + report.lowCtr.slice(0, 20).map((p) => `| ${p.url} | ${p.impressions} | ${p.clicks} | ${(p.ctr * 100).toFixed(1)}% | ${p.position} | ~${(p.expected * 100).toFixed(1)}% |`).join('\n') : '_None yet._',
  '',
  '## Pages due for a check',
  '',
  report.stale.length ? report.stale.map((s) => `- ${s.url}: ${s.why.join('; ')}`).join('\n') : '_None._',
  '',
  '## Autocomplete phrasings no article answers yet',
  '',
  'Phrasing ideas, not orders: many are variations of one intent, and one page should answer all of them. "Closest" is the most similar existing article (word overlap, 0 to 1).',
  '',
  report.suggestions.length ? report.suggestions.map((s) => `- ${esc(s.query)} _(seed: ${s.seed}${s.closest ? `; closest ${s.closest.url} ${s.closest.overlap}` : ''}${s.backlog ? `; backlog: ${s.backlog}` : ''})_`).join('\n') : '_None today._',
  '',
  '## Existing articles',
  '',
  '| Article | Target query | Published | Updated | Checked on |\n|---|---|---|---|---|\n' + report.coverage.map((c) => `| ${c.url} | ${esc(c.query)} | ${c.published} | ${c.updated} | ${c.checkedOn} |`).join('\n'),
  '',
].join('\n');
fs.writeFileSync(path.join(OUT, 'opportunities.md'), md);
summary(`### Discovery\n\n${Object.entries(report.sources).map(([k, v]) => `- ${k}: ${v}`).join('\n')}\n- gaps: ${report.gaps.length}, refresh candidates: ${report.striking.length}, low CTR: ${report.lowCtr.length}, due for a check: ${report.stale.length}, new phrasings: ${report.suggestions.length}\n- new page allowed: ${report.week.newPageAllowed}`);
console.log(`Wrote .engine/opportunities.md: ${report.gaps.length} gaps, ${report.striking.length} refresh candidates, ${report.lowCtr.length} low-CTR pages, ${report.stale.length} due for a check, ${report.suggestions.length} new phrasings.`);
for (const [k, v] of Object.entries(report.sources)) console.log(`  ${k}: ${v}`);
