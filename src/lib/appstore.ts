import { APP } from '../config/site';

/** Where on a page a link sits. */
export type Placement =
  | 'header'
  | 'hero'
  | 'sticky'
  | 'inline'
  | 'end'
  | 'footer'
  | 'tool'
  | 'compare'
  | 'feature'
  | 'pricing'
  | 'download'
  | 'qr'
  | 'banner';

/** Page templates. Keep this list short: Apple hides a campaign until it has 5 first-time downloads. */
const TYPES: Record<string, string> = {
  home: 'home',
  feature: 'feature',
  guide: 'guide',
  learn: 'learn',
  compare: 'compare',
  tool: 'tool',
  page: 'page',
};

/**
 * The custom product page (key in APP.customProductPages) that matches each in-article card angle, so a
 * reader who came for documents lands on the documents page. Unset IDs fall back to the default page.
 */
export const CPP_FOR_ANGLE: Record<string, string> = {
  hide: 'photos',
  calculator: 'calculator',
  decoy: 'decoy',
  breakins: 'breakins',
  documents: 'documents',
  encryption: 'encryption',
  switch: 'switchers',
};

/** Apple's documented maximum for a campaign token. */
const MAX_CT = 30;

/**
 * Campaign token: "w-<template>-<placement>", e.g. "w-guide-inline".
 * Deliberately coarse. App Store Connect only shows a campaign after 5 first-time downloads
 * from different users, so per-URL tokens would stay hidden for months. Per-URL clicks are
 * measured in the site's own cookieless analytics instead (data-track attributes).
 */
export function campaignToken(type = 'page', placement: Placement | string = 'inline'): string {
  const t = TYPES[type] ?? 'page';
  return `w-${t}-${placement}`.toLowerCase().replace(/[^a-z0-9-]+/g, '-').slice(0, MAX_CT);
}

/**
 * App Store link with attribution.
 * - No storefront in the path: Apple routes each visitor to their own country's store.
 * - pt + ct + mt=8 only when the provider token is configured (a ct without pt is ignored).
 * - ppid opens a custom product page matched to the page's intent, when one exists.
 */
export function appStoreUrl(opts: { type?: string; placement?: Placement | string; cpp?: string } = {}): string {
  const url = new URL(`https://apps.apple.com/app/secret-photo-vault-quantum/id${APP.id}`);
  const ppid = opts.cpp ? APP.customProductPages[opts.cpp] : '';
  if (ppid) url.searchParams.set('ppid', ppid);
  if (APP.providerToken) {
    url.searchParams.set('pt', APP.providerToken);
    url.searchParams.set('ct', campaignToken(opts.type, opts.placement ?? 'inline'));
    url.searchParams.set('mt', '8');
  }
  return url.toString();
}

/**
 * Safari Smart App Banner content. `affiliate-data` carrying pt/ct is undocumented by Apple
 * but reported by developers to attribute banner installs to a campaign; harmless if ignored.
 */
export function smartBannerContent(type = 'page', argument?: string): string {
  const parts = [`app-id=${APP.id}`];
  if (APP.providerToken) parts.push(`affiliate-data=pt=${APP.providerToken}&ct=${campaignToken(type, 'banner')}&mt=8`);
  if (argument) parts.push(`app-argument=${argument}`);
  return parts.join(', ');
}
