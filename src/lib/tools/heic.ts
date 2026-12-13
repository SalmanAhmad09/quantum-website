/**
 * Logic for the HEIC to JPG converter (src/components/tools/HeicConverter.astro).
 *
 * Safari decodes HEIC itself; other browsers use libheif (LGPL-3.0, via libheif-js) compiled to WebAssembly,
 * run in a Web Worker (heic-worker.ts) so the page stays responsive. Either way the picture is redrawn on a
 * canvas and saved as a new file, which carries none of the original's metadata: no location, no date, no
 * camera details. Pure helpers here; `npm run test:tools` checks them and the libheif decode in Node.
 */
export type OutType = 'image/jpeg' | 'image/png';

const HEIF_BRANDS = /^(heic|heix|hevc|hevx|heim|heis|mif1|msf1|avci)$/;

/** HEIC or HEIF, from the file's own "ftyp" box rather than its name: the major brand or a compatible one. */
export function isHeic(bytes: Uint8Array): boolean {
  if (bytes.length < 16) return false;
  const str = (i: number) => String.fromCharCode(bytes[i], bytes[i + 1], bytes[i + 2], bytes[i + 3]);
  if (str(4) !== 'ftyp') return false;
  const size = Math.min(bytes.length, ((bytes[0] << 24) | (bytes[1] << 16) | (bytes[2] << 8) | bytes[3]) >>> 0 || 32);
  if (str(8) === 'avif') return false;
  for (let i = 8; i + 4 <= size; i += 4) if (i !== 12 && HEIF_BRANDS.test(str(i))) return true;
  return false;
}

/** "IMG_1234.HEIC" → "IMG_1234.jpg". */
export function outputName(name: string, type: OutType): string {
  const base = name.replace(/\.[^./\\]+$/, '').replace(/[^\w\- .()]+/g, '').trim() || 'photo';
  return `${base}.${type === 'image/png' ? 'png' : 'jpg'}`;
}

/** Names unique within a ZIP: a second "IMG_1.jpg" becomes "IMG_1 (2).jpg". */
export function uniqueNames(names: string[]): string[] {
  const seen = new Map<string, number>();
  return names.map((n) => {
    const key = n.toLowerCase();
    const count = (seen.get(key) ?? 0) + 1;
    seen.set(key, count);
    return count === 1 ? n : n.replace(/(\.[^.]+)$/, ` (${count})$1`);
  });
}

/** The minimal part of libheif-js's API this tool uses. */
export interface HeifImage {
  get_width(): number;
  get_height(): number;
  display(target: { data: Uint8ClampedArray; width: number; height: number }, done: (r: unknown) => void): void;
  free?(): void;
}
export interface Libheif { HeifDecoder: new () => { decode(buf: Uint8Array | ArrayBuffer): HeifImage[] } }

export interface Decoded { width: number; height: number; data: Uint8ClampedArray }

/** Decodes the primary picture of a HEIC/HEIF file to RGBA pixels. Rotation and mirroring are applied. */
export async function decodeHeic(lib: Libheif, bytes: Uint8Array): Promise<Decoded> {
  const images = new lib.HeifDecoder().decode(bytes);
  if (!images?.length) throw new Error('No picture found in this file.');
  const img = images[0];
  const width = img.get_width();
  const height = img.get_height();
  const data = new Uint8ClampedArray(width * height * 4);
  await new Promise<void>((resolve, reject) => {
    img.display({ data, width, height }, (r) => (r ? resolve() : reject(new Error('The picture couldn’t be decoded.'))));
  });
  for (const i of images) i.free?.();
  return { width, height, data };
}
