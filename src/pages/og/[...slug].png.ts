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

/** Silk ribbons in the App Store art's colours (the same motif as the site's hero), as an image Satori can place. */
const RIBBONS = (() => {
  const lines = Array.from({ length: 14 }, (_, i) => i);
  const a = lines.map((i) => `<path d="M140 700 C 360 560, 470 520, 640 400 S 900 140, 1120 90" transform="translate(${i * 6} ${i * 10})" stroke="url(#a)" stroke-width="${i % 4 === 0 ? 3.2 : 1.8}" opacity="${(0.25 + 0.6 * Math.sin((Math.PI * (i + 1)) / 15)).toFixed(2)}"/>`).join('');
  const b = lines.slice(0, 10).map((i) => `<path d="M380 250 C 520 190, 640 230, 760 170 S 980 50, 1120 60" transform="translate(${-i * 4} ${i * 8})" stroke="url(#b)" stroke-width="${i % 4 === 0 ? 2.8 : 1.5}" opacity="${(0.2 + 0.5 * Math.sin((Math.PI * (i + 1)) / 11)).toFixed(2)}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><defs><linearGradient id="a" gradientUnits="userSpaceOnUse" x1="140" y1="700" x2="1120" y2="90"><stop offset="0" stop-color="#7a3bff"/><stop offset=".45" stop-color="#3b5bff"/><stop offset=".8" stop-color="#22d3ee"/><stop offset="1" stop-color="#a6f2d2"/></linearGradient><linearGradient id="b" gradientUnits="userSpaceOnUse" x1="380" y1="250" x2="1120" y2="60"><stop offset="0" stop-color="#ff6fa5"/><stop offset=".5" stop-color="#ff9a5a"/><stop offset="1" stop-color="#ffd25c"/></linearGradient></defs><g fill="none" stroke-linecap="round">${a}${b}</g></svg>`;
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
})();

export const GET: APIRoute = async ({ props }) => {
  const { eyebrow, footer } = props as Card;
  // Keep "iOS 27" together on one line.
  const title = (props as Card).title.replace(/\b(iOS|iPadOS) (\d)/g, '$1\u00a0$2');
  const { fonts, icon } = await load();
  const tree = el('div', {
    // Satori sizes boxes without their padding: 1056 + 2 × 72 = 1200 wide, 506 + 60 + 64 = 630 tall.
    width: 1056, height: 506, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    paddingTop: 60, paddingRight: 72, paddingBottom: 64, paddingLeft: 72, position: 'relative', color: '#16133a', fontFamily: 'Inter',
    backgroundColor: '#fdfdff',
    backgroundImage: [
      'radial-gradient(circle at 0% 0%, rgba(196,176,255,0.85), rgba(196,176,255,0) 46%)',
      'radial-gradient(circle at 100% 0%, rgba(143,216,255,0.8), rgba(143,216,255,0) 44%)',
      'radial-gradient(circle at 100% 100%, rgba(255,169,203,0.7), rgba(255,169,203,0) 46%)',
      'radial-gradient(circle at 0% 100%, rgba(255,233,143,0.55), rgba(255,233,143,0) 40%)',
      'radial-gradient(circle at 55% 110%, rgba(166,242,210,0.55), rgba(166,242,210,0) 42%)',
    ].join(', '),
  }, [
    el('img', { position: 'absolute', left: 0, top: 0, width: 1200, height: 630, opacity: 0.42 }, undefined, { src: RIBBONS, width: 1200, height: 630 }),
    el('div', { display: 'flex', alignItems: 'center', width: 1056 }, [
      el('img', { width: 64, height: 64, borderRadius: 15, boxShadow: '0 10px 24px rgba(58,44,150,0.28)' }, undefined, { src: icon, width: 64, height: 64 }),
      el('div', { fontSize: 34, fontWeight: 800, letterSpacing: -1, marginLeft: 18 }, 'Quantum'),
      el('div', { display: 'flex', flexGrow: 1 }),
      el('div', {
        display: 'flex', fontSize: 21, fontWeight: 600, letterSpacing: 3, textTransform: 'uppercase', paddingTop: 10, paddingBottom: 10, paddingLeft: 22, paddingRight: 22,
        borderRadius: 999, border: '2px solid rgba(255,255,255,0.95)', backgroundColor: 'rgba(255,255,255,0.72)', color: '#4a4766',
        boxShadow: '0 10px 26px rgba(58,44,150,0.16)',
      }, eyebrow),
    ]),
    el('div', { display: 'flex', fontSize: titleSize(title), fontWeight: 800, letterSpacing: -2.4, lineHeight: 1.06, maxWidth: 1020, textWrap: 'balance' }, title),
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: 1056, fontSize: 24, fontWeight: 500, color: '#4a4766' }, [
      el('div', { display: 'flex' }, footer),
      el('div', { display: 'flex', fontWeight: 600, color: '#6b6886' }, 'quantumlock.app'),
    ]),
    el('div', { display: 'flex', position: 'absolute', left: 0, top: 622, width: 1200, height: 8, backgroundImage: 'linear-gradient(90deg, #7a3bff, #e22aa8 30%, #ff6a3d 50%, #ffc95c 66%, #22d3ee 84%, #3b5bff)' }),
  ]);
  const svg = await satori(tree as never, { width: 1200, height: 630, fonts });
  const raw = new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
  // Soft pastel gradients band in a 256-colour palette, so these stay full colour.
  const png = await sharp(raw).png({ compressionLevel: 9, effort: 8 }).toBuffer();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png', 'Cache-Control': 'public, max-age=86400' } });
};
