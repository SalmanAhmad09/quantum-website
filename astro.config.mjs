// @ts-check
import { defineConfig } from 'astro/config';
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
