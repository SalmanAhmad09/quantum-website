/**
 * One sitemap for the whole site. lastmod comes from real content dates (front matter `updated`,
 * src/config/pages.ts and src/config/tools.ts), never from the build time, so search engines can trust it.
 */
import type { APIRoute } from 'astro';
import { PAGES } from '../config/pages';
import { TOOLS, toolPath } from '../config/tools';
import { KINDS, entries, urlOf, type Kind } from '../lib/content';
import { abs } from '../lib/schema';

export const GET: APIRoute = async () => {
  const toolPages = import.meta.glob('./tools/*.astro');
  const urls = new Map<string, string>();
  const add = (path: string, lastmod: string) => {
    const prev = urls.get(path);
    if (!prev || lastmod > prev) urls.set(path, lastmod);
  };

  // Newest article date per hub, so a hub's lastmod moves when a page is added or updated.
  const newest: Partial<Record<string, string>> = {};
  for (const kind of Object.keys(KINDS) as Kind[]) {
    for (const e of await entries(kind)) {
      add(urlOf(kind, e.id), e.data.updated);
      if (!newest[kind] || e.data.updated > newest[kind]!) newest[kind] = e.data.updated;
    }
  }
  const liveTools = TOOLS.filter((t) => `./tools/${t.slug}.astro` in toolPages);
  for (const t of liveTools) add(toolPath(t.slug), t.updated);
  const newestTool = liveTools.reduce((m, t) => (t.updated > m ? t.updated : m), '');

  for (const p of PAGES) {
    if (p.index === false) continue;
    const hubKind = p.path.replace(/\//g, '');
    const childDate = hubKind === 'tools' ? newestTool : newest[hubKind] ?? '';
    add(p.path, childDate > p.updated ? childDate : p.updated);
  }

  const body = [...urls.entries()]
    .sort(([a], [b]) => (a === '/' ? -1 : b === '/' ? 1 : a.localeCompare(b)))
    .map(([path, lastmod]) => `  <url><loc>${abs(path)}</loc><lastmod>${lastmod}</lastmod></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
