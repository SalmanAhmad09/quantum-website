// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { tablesPlugin } from './src/lib/satteri-tables.mjs';

// The production domain. Change it here (and in src/config/site.ts) if the domain changes.
export const SITE_URL = 'https://quantumlock.app';

export default defineConfig({
  site: SITE_URL,
  // Every URL ends in "/" and is a folder with index.html: one canonical form, no redirects.
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [mdx()],
  // Sätteri is Astro's default Markdown/MDX processor; this only adds the article-table plugin to it
  // (a frame that can scroll, and on phones each row of a wide table shown as a card).
  markdown: { processor: satteri({ hastPlugins: [tablesPlugin] }) },
  // Prefetch on hover/touch only for links that opt in, so we never waste a visitor's data.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { responsiveStyles: true },
  // Self-hosted fonts (files come from the @fontsource-variable packages, so builds never fetch them and no
  // visitor's browser contacts a font service). Astro writes the @font-face rules, a metric-matched
  // fallback so text doesn't jump when the font arrives, and the preload link (see Base.astro).
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Bricolage Grotesque',
      cssVariable: '--font-bricolage',
      fallbacks: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Arial', 'sans-serif'],
      options: { variants: [{ src: ['@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2'], weight: '200 800', style: 'normal' }] },
    },
    {
      provider: fontProviders.local(),
      name: 'Caveat',
      cssVariable: '--font-caveat',
      fallbacks: ['Bradley Hand', 'Segoe Print', 'cursive'],
      options: { variants: [{ src: ['@fontsource-variable/caveat/files/caveat-latin-wght-normal.woff2'], weight: '400 700', style: 'normal' }] },
    },
  ],
  devToolbar: { enabled: false },
  vite: {
    build: {
      // Astro builds for "esnext", so the CSS minifier was given no browsers to support. It then treated
      // backdrop-filter and -webkit-backdrop-filter as one property and kept only the last, which took
      // the frosted glass away from either Chrome or older Safari. With real targets (Vite's "widely
      // available" baseline) it keeps the standard property and adds the -webkit- copy Safari 16–17 need.
      cssTarget: ['chrome111', 'edge111', 'firefox114', 'safari16.4'],
    },
  },
});
