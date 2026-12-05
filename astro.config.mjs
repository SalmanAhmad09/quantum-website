// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

// The production domain. Change it here (and in src/config/site.ts) if the domain changes.
export const SITE_URL = 'https://quantumphotovault.com';

export default defineConfig({
  site: SITE_URL,
  // Every URL ends in "/" and is a folder with index.html: one canonical form, no redirects.
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  integrations: [mdx()],
  // Prefetch on hover/touch only for links that opt in, so we never waste a visitor's data.
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  image: { responsiveStyles: true },
  devToolbar: { enabled: false },
});
