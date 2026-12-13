/**
 * Geometry and settings for the photo blur and redact tool (src/components/tools/PhotoRedact.astro).
 *
 * Regions are kept in the photo's own pixels, so the preview (scaled to fit the screen) and the saved copy
 * (full size) hide exactly the same area. Effect strength is relative to the photo's size, so a level-6 blur
 * looks the same on a screenshot and on a 48-megapixel photo. Pure functions, tested by `npm run test:tools`.
 */

export type Effect = 'blur' | 'pixelate' | 'box';
export type Shape = 'rect' | 'oval';
export interface Region { id: number; x: number; y: number; w: number; h: number; shape: Shape; effect?: Effect; strength?: number }
export interface Size { w: number; h: number }
export interface Point { x: number; y: number }
export type Handle = 'nw' | 'ne' | 'sw' | 'se';

/** Safari's canvas limit is about 16.7 million pixels; saved copies stay under it. */
export const MAX_PIXELS = 16_000_000;

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** The scale (≤ 1) that keeps an image under a pixel budget. */
export function fitScale(size: Size, maxPixels = MAX_PIXELS): number {
  const px = size.w * size.h;
  return px <= maxPixels ? 1 : Math.sqrt(maxPixels / px);
}

/** A region from two corners, in any order, kept inside the photo. */
export function fromCorners(a: Point, b: Point, bounds: Size, id: number, shape: Shape): Region {
  const x1 = clamp(Math.min(a.x, b.x), 0, bounds.w);
  const y1 = clamp(Math.min(a.y, b.y), 0, bounds.h);
  const x2 = clamp(Math.max(a.x, b.x), 0, bounds.w);
  const y2 = clamp(Math.max(a.y, b.y), 0, bounds.h);
  return { id, x: x1, y: y1, w: x2 - x1, h: y2 - y1, shape };
}

/** A new region in the middle of the photo, a quarter of its shorter side across (for "Add a box"). */
export function centred(bounds: Size, id: number, shape: Shape): Region {
  const s = Math.round(Math.min(bounds.w, bounds.h) * 0.28);
  const w = shape === 'oval' ? s : Math.round(s * 1.6);
  return { id, x: Math.round((bounds.w - w) / 2), y: Math.round((bounds.h - s) / 2), w, h: s, shape };
}

export function corners(r: Region): Record<Handle, Point> {
  return { nw: { x: r.x, y: r.y }, ne: { x: r.x + r.w, y: r.y }, sw: { x: r.x, y: r.y + r.h }, se: { x: r.x + r.w, y: r.y + r.h } };
}

/** What a point touches: a corner handle of the selected region, else the topmost region under it. */
export function hitTest(regions: Region[], selected: number | null, p: Point, tolerance: number): { id: number; handle: Handle | null } | null {
  const sel = regions.find((r) => r.id === selected);
  if (sel) {
    for (const [h, c] of Object.entries(corners(sel)) as [Handle, Point][]) {
      if (Math.abs(p.x - c.x) <= tolerance && Math.abs(p.y - c.y) <= tolerance) return { id: sel.id, handle: h };
    }
  }
  for (let i = regions.length - 1; i >= 0; i--) {
    const r = regions[i];
    if (p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h) return { id: r.id, handle: null };
  }
  return null;
}

/** Moves a region by (dx, dy), kept inside the photo. */
export function moved(r: Region, dx: number, dy: number, bounds: Size): Region {
  return { ...r, x: clamp(r.x + dx, 0, bounds.w - r.w), y: clamp(r.y + dy, 0, bounds.h - r.h) };
}

/** Drags one corner to a point, keeping the opposite corner fixed and the region at least `min` across. */
export function resized(r: Region, handle: Handle, p: Point, bounds: Size, min: number): Region {
  const opp = corners(r)[({ nw: 'se', ne: 'sw', sw: 'ne', se: 'nw' } as const)[handle]];
  const q = { x: clamp(p.x, 0, bounds.w), y: clamp(p.y, 0, bounds.h) };
  const out = fromCorners(opp, q, bounds, r.id, r.shape);
  if (out.w < min) { out.w = min; if (q.x < opp.x) out.x = opp.x - min; }
  if (out.h < min) { out.h = min; if (q.y < opp.y) out.y = opp.y - min; }
  return { ...out, x: clamp(out.x, 0, bounds.w - out.w), y: clamp(out.y, 0, bounds.h - out.h) };
}

/**
 * The effect's size in photo pixels for a strength from 1 to 10: the pixelate block, or the distance a blur
 * spreads each pixel. Relative to the photo's shorter side, never under 4 pixels.
 */
export function effectSize(effect: Effect, strength: number, bounds: Size): number {
  const s = clamp(Math.round(strength), 1, 10);
  const short = Math.min(bounds.w, bounds.h);
  const frac = effect === 'pixelate' ? 0.006 * s : 0.004 * s;
  return Math.max(4, Math.round(short * frac));
}

/** Name for the saved copy: "IMG_1234.HEIC" → "IMG_1234-redacted.jpg". */
export function savedName(original: string, type: 'image/jpeg' | 'image/png'): string {
  const base = original.replace(/\.[^./\\]+$/, '').replace(/[^\w\- .()]+/g, '').trim() || 'photo';
  return `${base}-redacted.${type === 'image/png' ? 'png' : 'jpg'}`;
}
