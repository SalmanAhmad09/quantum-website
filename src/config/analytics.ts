/**
 * Privacy-friendly, cookieless analytics. Off until the owner picks a provider (docs/OWNER-TASKS.md §8).
 *
 * Visitors' browsers never contact the provider. The script loads from /a/ and events go to /a/, where a
 * small Worker (worker/index.js) passes them on with the IP address cut down to its network
 * (docs/DECISIONS.md D8). The site always calls window.qtrack(event, props); this file picks the provider.
 *
 * Events the site sends:
 *   appstore_click  {placement, page_type, path}   every App Store link (the conversion we optimise)
 *   demo_start / demo_unlock                         the calculator demo on the home page
 *   tool_use        {tool}                           a free tool was used
 *   qr_view                                          the desktop QR code was shown
 */
export const ANALYTICS = {
  /** '' (off) | 'umami' (Umami Cloud, free Hobby plan) | 'plausible' ($9/month) */
  provider: '' as '' | 'plausible' | 'umami',
  /** Umami: the Website ID from the Umami dashboard. */
  umamiWebsiteId: '',
  /** Plausible: the site's domain as registered in Plausible. */
  plausibleDomain: 'quantumphotovault.com',
} as const;
