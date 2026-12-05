#!/usr/bin/env node
/**
 * Builds the site's icons from the app icon: favicon.ico, favicon.svg, apple-touch-icon,
 * manifest icons and the 512 px logo used in structured data. Run: node scripts/make-icons.mjs
 */
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'src/assets/brand/app-icon.png');
const pub = path.join(root, 'public');
await fs.mkdir(path.join(pub, 'brand'), { recursive: true });

const png = (size) => sharp(src).resize(size, size, { kernel: 'lanczos3' }).png({ compressionLevel: 9 }).toBuffer();

// ICO container holding PNG images (supported by every browser since IE Vista era).
function ico(images) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = 6 + 16 * images.length;
  const dirs = images.map(({ size, buf }) => {
    const d = Buffer.alloc(16);
    d.writeUInt8(size >= 256 ? 0 : size, 0);
    d.writeUInt8(size >= 256 ? 0 : size, 1);
    d.writeUInt16LE(1, 4);
    d.writeUInt16LE(32, 6);
    d.writeUInt32LE(buf.length, 8);
    d.writeUInt32LE(offset, 12);
    offset += buf.length;
    return d;
  });
  return Buffer.concat([header, ...dirs, ...images.map((i) => i.buf)]);
}

const icoImages = await Promise.all([16, 32, 48].map(async (size) => ({ size, buf: await png(size) })));
await fs.writeFile(path.join(pub, 'favicon.ico'), ico(icoImages));
await fs.writeFile(path.join(pub, 'apple-touch-icon.png'), await png(180));
await fs.writeFile(path.join(pub, 'icon-192.png'), await png(192));
await fs.writeFile(path.join(pub, 'icon-512.png'), await png(512));
await fs.writeFile(path.join(pub, 'brand/quantum-icon-512.png'), await png(512));
await fs.writeFile(path.join(pub, 'brand/quantum-icon-1024.png'), await png(1024));

// Vector favicon: the Q on the app icon's night background (crisp at every size).
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="g" x1="12" y1="12" x2="54" y2="54" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#8B5CF6"/><stop offset="1" stop-color="#22D3EE"/></linearGradient></defs><rect width="64" height="64" rx="15" fill="#120b2e"/><circle cx="31.7" cy="31" r="19.2" fill="none" stroke="url(#g)" stroke-width="7.6"/><path d="M40.1 39.5 51.5 50.9" stroke="url(#g)" stroke-width="7.6" stroke-linecap="round"/></svg>\n`;
await fs.writeFile(path.join(pub, 'favicon.svg'), svg);

const manifest = {
  name: 'Quantum — Secret Photo Vault',
  short_name: 'Quantum',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
  theme_color: '#120b2e',
  background_color: '#0a0914',
  display: 'browser',
};
await fs.writeFile(path.join(pub, 'site.webmanifest'), JSON.stringify(manifest, null, 2) + '\n');
console.log('Icons written to public/');
