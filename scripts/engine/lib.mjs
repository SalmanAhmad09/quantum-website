/**
 * Shared helpers for the content engine scripts. Node built-ins only, so they run anywhere without `npm ci`.
 */
import fs from 'node:fs';
import path from 'node:path';

export const SITE = 'https://quantumphotovault.com';
export const ROOT = process.cwd();
export const COLLECTIONS = ['guides', 'learn', 'compare'];

/** Today's date in UTC, YYYY-MM-DD. */
export const today = () => new Date().toISOString().slice(0, 10);
export const daysAgo = (n, from = new Date()) => new Date(from.getTime() - n * 86_400_000).toISOString().slice(0, 10);

/** Top-level scalar fields of a YAML front matter block (enough for our article schema). */
export function frontMatter(src) {
  const m = src.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  const out = {};
  if (!m) return out;
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([A-Za-z][\w]*):\s*(.*)$/);
    if (!kv) continue;
    let v = kv[2].trim();
    if (v.startsWith('"')) v = JSON.parse(v.match(/^"(?:[^"\\]|\\.)*"/)?.[0] ?? '""');
    else if (v.startsWith("'")) v = v.slice(1, v.lastIndexOf("'")).replace(/''/g, "'");
    else v = v.replace(/\s+#.*$/, '');
    out[kv[1]] = v;
  }
  return out;
}

/** Every article with the fields the engine reasons about. */
export function readArticles() {
  const list = [];
  for (const collection of COLLECTIONS) {
    const dir = path.join(ROOT, 'src/content', collection);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.mdx')).sort()) {
      const fm = frontMatter(fs.readFileSync(path.join(dir, file), 'utf8'));
      const slug = file.replace(/\.mdx$/, '');
      list.push({
        collection, slug, file: `src/content/${collection}/${file}`, url: `/${collection}/${slug}/`,
        title: fm.title ?? slug, query: fm.query ?? '', description: fm.description ?? '',
        published: fm.published ?? '', updated: fm.updated ?? '', checkedOn: fm.checkedOn ?? '', draft: fm.draft === 'true',
      });
    }
  }
  return list;
}

/** The iOS version pages are checked against (src/config/site.ts → IOS.current). */
export function iosCurrent() {
  const src = fs.readFileSync(path.join(ROOT, 'src/config/site.ts'), 'utf8');
  return src.match(/IOS\s*=\s*\{[\s\S]*?current:\s*'([\d.]+)'/)?.[1] ?? '';
}

const STOP = new Set('a an and are can do does for from how i in is it my of on or the to what when where which who why with without you your vs'.split(' '));
/** Content words of a query, lightly stemmed, for overlap checks. */
export function tokens(q) {
  return new Set(
    q.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
      .filter((t) => t && !STOP.has(t))
      .map((t) => (t.length > 3 && t.endsWith('s') && !t.endsWith('ss') ? t.slice(0, -1) : t))
      .map((t) => ({ pics: 'photo', pic: 'photo', pictures: 'photo', picture: 'photo', images: 'photo', image: 'photo', ios: 'iphone' })[t] ?? t),
  );
}
/** Jaccard overlap of two queries' content words, 0–1. */
export function similarity(a, b) {
  const A = tokens(a), B = tokens(b);
  if (!A.size || !B.size) return 0;
  let n = 0;
  for (const t of A) if (B.has(t)) n++;
  return n / (A.size + B.size - n);
}

/** The article whose target query best matches `q`, with its similarity. */
export function bestMatch(q, articles) {
  let best = null;
  for (const a of articles) {
    const s = Math.max(similarity(q, a.query), similarity(q, a.title) * 0.9);
    if (!best || s > best.score) best = { article: a, score: s };
  }
  return best;
}

/** Map a repository file to the public URL path it produces, or null if it isn't a page. */
export function fileToUrl(file) {
  const f = file.replace(/\\/g, '/');
  let m = f.match(/^src\/content\/(guides|learn|compare)\/([a-z0-9-]+)\.mdx$/);
  if (m) return `/${m[1]}/${m[2]}/`;
  m = f.match(/^src\/pages\/(.+)\.astro$/);
  if (m && !m[1].includes('[') && m[1] !== '404') return '/' + m[1].replace(/(^|\/)index$/, '').replace(/\/?$/, '/').replace(/^\/+/, '');
  return null;
}

/** Write a key=value pair for later GitHub Actions steps (no-op outside Actions). */
export function setOutput(key, value) {
  if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${value}\n`);
}
export function summary(markdown) {
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, markdown + '\n');
}

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** fetch with a timeout; never throws, returns { ok, status, text, json } */
export async function get(url, { timeout = 15_000, headers = {}, method = 'GET', body } = {}) {
  try {
    const res = await fetch(url, { method, headers, body, signal: AbortSignal.timeout(timeout), redirect: 'follow' });
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch { /* not JSON */ }
    return { ok: res.ok, status: res.status, text, json };
  } catch (e) {
    return { ok: false, status: 0, text: String(e?.message ?? e), json: null };
  }
}
