#!/usr/bin/env node
/**
 * Copies real app captures and brand art from the sibling QVault (app) project into
 * src/assets/, resized to web-friendly sources. Astro's image pipeline makes the
 * final AVIF/WebP sizes at build time, so these only need to be sharp enough for 2x
 * retina at the largest size we ever show them.
 *
 * Run after the app's store media is re-captured:
 *   npm run assets:import
 *
 * Source of truth for captures: ../QVault/build/store-media/raw-{iphone,ipad}/
 * (made by `Marketing/AppStore/make.sh capture` in the app repo).
 */
import { existsSync, mkdirSync, readdirSync, copyFileSync } from 'node:fs';
import { join, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const app = join(root, '..', 'QVault');

const jobs = [
  { from: join(app, 'build/store-media/raw-iphone'), to: join(root, 'src/assets/app/iphone'), width: 900 },
  { from: join(app, 'build/store-media/raw-ipad'), to: join(root, 'src/assets/app/ipad'), width: 1400 },
];

if (!existsSync(app)) {
  console.error(`App project not found at ${app}. Nothing imported.`);
  process.exit(1);
}

let count = 0;
for (const job of jobs) {
  if (!existsSync(job.from)) {
    console.warn(`skip: ${job.from} does not exist`);
    continue;
  }
  mkdirSync(job.to, { recursive: true });
  for (const file of readdirSync(job.from).filter((f) => f.endsWith('.png'))) {
    const out = join(job.to, basename(file, '.png') + '.webp');
    await sharp(join(job.from, file))
      .resize({ width: job.width, withoutEnlargement: true })
      .webp({ quality: 92, effort: 6 })
      .toFile(out);
    count++;
  }
}

// Brand: the primary app icon (1024 px) and the alternate cover icons.
const brand = join(root, 'src/assets/brand');
mkdirSync(brand, { recursive: true });
const icons = {
  'app-icon.png': 'QVault/Assets.xcassets/AppIcon.appiconset/icon.png',
  'icon-light.png': 'QVault/Assets.xcassets/IconLight.appiconset/icon.png',
  'icon-calculator.png': 'QVault/Assets.xcassets/IconCalc.appiconset/icon.png',
  'icon-notebook.png': 'QVault/Assets.xcassets/IconNotebook.appiconset/icon.png',
  'icon-forecast.png': 'QVault/Assets.xcassets/IconForecast.appiconset/icon.png',
  'icon-converter.png': 'QVault/Assets.xcassets/IconTools.appiconset/icon.png',
  'icon-neon.png': 'QVault/Assets.xcassets/IconNeon.appiconset/icon.png',
  'icon-stealth.png': 'QVault/Assets.xcassets/IconStealth.appiconset/icon.png',
};
for (const [name, rel] of Object.entries(icons)) {
  const src = join(app, rel);
  if (existsSync(src)) {
    copyFileSync(src, join(brand, name));
    count++;
  } else {
    console.warn(`skip: ${rel} not found`);
  }
}

// Final App Store screenshots (composed marketing images) for the press kit.
const shots = join(app, 'Marketing/AppStore/screenshots/iphone-6.9');
const press = join(root, 'public/press/screenshots');
if (existsSync(shots)) {
  mkdirSync(press, { recursive: true });
  for (const file of readdirSync(shots).filter((f) => f.endsWith('.png'))) {
    await sharp(join(shots, file)).resize({ width: 1320 }).jpeg({ quality: 88, mozjpeg: true }).toFile(join(press, basename(file, '.png') + '.jpg'));
    count++;
  }
}

// The same screenshots for the site's own pages (src/assets/store/), minus 05, which stays off the
// site. device/ holds each one cut just below its own headline, for use beside a page's heading.
const STORE_ON_SITE = ['01-photo-vault', '02-calculator-disguise', '03-break-in-photos', '04-decoy-vault', '06-covers', '07-photos-videos-documents', '08-export-anytime'];
const HEADLINE_SHARE = 0.255;
if (existsSync(shots)) {
  const store = join(root, 'src/assets/store');
  mkdirSync(join(store, 'device'), { recursive: true });
  for (const name of STORE_ON_SITE) {
    const src = join(shots, `${name}.png`);
    if (!existsSync(src)) { console.warn(`skip: ${name}.png not found`); continue; }
    const { width, height } = await sharp(src).metadata();
    await sharp(src).resize({ width: 1000 }).webp({ quality: 90, effort: 6 }).toFile(join(store, `${name}.webp`));
    const top = Math.round(height * HEADLINE_SHARE);
    const cut = await sharp(src).extract({ left: 0, top, width, height: height - top }).png().toBuffer();
    await sharp(cut).resize({ width: 1000 }).webp({ quality: 90, effort: 6 }).toFile(join(store, 'device', `${name}.webp`));
    count += 2;
  }
}

console.log(`Imported ${count} files.`);
