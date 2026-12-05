/**
 * Social images (1200 × 630), one per page, rendered at build time with Satori + resvg.
 * Seo.astro points og:image at /og/<path>.png (and /og/home.png for the home page).
 */
import type { APIRoute, GetStaticPaths } from 'astro';
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { PAGES } from '../../config/pages';
import { TOOLS, toolPath } from '../../config/tools';
import { KINDS, allEntries, urlOf, formatDate } from '../../lib/content';

type Card = { title: string; eyebrow: string; footer: string };

const slugOf = (p: string) => (p === '/' ? 'home' : p.replace(/^\/|\/$/g, ''));
const PRODUCT_FOOTER = 'Encrypted photo vault for iPhone and iPad';

export const getStaticPaths = (async () => {
  const cards: { slug: string; card: Card }[] = [];
  for (const p of PAGES) cards.push({ slug: slugOf(p.path), card: { title: p.og, eyebrow: p.eyebrow, footer: PRODUCT_FOOTER } });
  for (const t of TOOLS) cards.push({ slug: slugOf(toolPath(t.slug)), card: { title: t.name, eyebrow: 'Free tool', footer: 'Runs in your browser. Nothing is uploaded.' } });
  for (const { kind, entry } of await allEntries()) {
    const checked = 'checkedOn' in entry.data && entry.data.checkedOn ? `Checked on iOS ${entry.data.checkedOn} · ` : '';
    cards.push({ slug: slugOf(urlOf(kind, entry.id)), card: { title: entry.data.title, eyebrow: KINDS[kind].singular, footer: `${checked}Updated ${formatDate(entry.data.updated)}` } });
  }
  return cards.map(({ slug, card }) => ({ params: { slug }, props: card }));
}) satisfies GetStaticPaths;

const root = process.cwd();
const font = (w: number) => fs.readFileSync(path.join(root, `node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff`));
let assets: Promise<{ fonts: { name: string; data: Buffer; weight: 500 | 600 | 800; style: 'normal' }[]; icon: string }> | null = null;
const load = () =>
  (assets ??= (async () => {
    const png = await sharp(path.join(root, 'src/assets/brand/app-icon.png')).resize(128, 128).png().toBuffer();
    return {
      fonts: [
        { name: 'Inter', data: font(500), weight: 500, style: 'normal' },
        { name: 'Inter', data: font(600), weight: 600, style: 'normal' },
        { name: 'Inter', data: font(800), weight: 800, style: 'normal' },
      ],
      icon: `data:image/png;base64,${png.toString('base64')}`,
    };
  })());

type Node = { type: string; props: Record<string, unknown> };
const el = (type: string, style: Record<string, unknown>, children?: unknown, extra: Record<string, unknown> = {}): Node => ({ type, props: { style, children, ...extra } });

function titleSize(t: string): number {
  const n = t.length;
  if (n <= 30) return 80;
  if (n <= 46) return 70;
  if (n <= 64) return 60;
  if (n <= 84) return 52;
  return 46;
}

export const GET: APIRoute = async ({ props }) => {
  const { title, eyebrow, footer } = props as Card;
  const { fonts, icon } = await load();
  const tree = el('div', {
    // Satori sizes boxes without their padding: 1056 + 2 × 72 = 1200 wide, 506 + 60 + 64 = 630 tall.
    width: 1056, height: 506, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    paddingTop: 60, paddingRight: 72, paddingBottom: 64, paddingLeft: 72, position: 'relative', color: '#fff', fontFamily: 'Inter',
    backgroundColor: '#0d0a24',
    backgroundImage: 'radial-gradient(circle at 8% 0%, rgba(139,92,246,0.62), rgba(139,92,246,0) 52%), radial-gradient(circle at 100% 100%, rgba(34,211,238,0.38), rgba(34,211,238,0) 48%), linear-gradient(140deg, #150c36 0%, #0c0a22 60%, #0a1427 100%)',
  }, [
    el('div', { display: 'flex', alignItems: 'center', width: 1056 }, [
      el('img', { width: 64, height: 64, borderRadius: 15 }, undefined, { src: icon, width: 64, height: 64 }),
      el('div', { fontSize: 34, fontWeight: 800, letterSpacing: -1, marginLeft: 18 }, 'Quantum'),
      el('div', { display: 'flex', flexGrow: 1 }),
      el('div', {
        display: 'flex', fontSize: 21, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', paddingTop: 10, paddingBottom: 10, paddingLeft: 22, paddingRight: 22,
        borderRadius: 999, border: '2px solid rgba(255,255,255,0.26)', backgroundColor: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.92)',
      }, eyebrow),
    ]),
    el('div', { display: 'flex', fontSize: titleSize(title), fontWeight: 800, letterSpacing: -2.4, lineHeight: 1.06, maxWidth: 1020, textWrap: 'balance' }, title),
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 1056, fontSize: 24, fontWeight: 500, color: 'rgba(255,255,255,0.74)' }, [
      el('div', { display: 'flex' }, footer),
      el('div', { display: 'flex', fontWeight: 600, color: 'rgba(255,255,255,0.6)' }, 'quantumphotovault.com'),
    ]),
    el('div', { display: 'flex', position: 'absolute', left: 0, top: 622, width: 1200, height: 8, backgroundImage: 'linear-gradient(90deg, #8b5cf6, #22d3ee)' }),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  const raw = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  const png = await sharp(raw).png({ compressionLevel: 9, palette: true, quality: 100, dither: 0, effort: 8 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } });
};

