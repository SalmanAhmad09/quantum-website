/**
 * Privacy-friendly, cookieless analytics. Off until a provider is chosen (see docs/DECISIONS.md).
 * The site always calls window.qtrack(event, props); this file decides where events go.
 *
 * Events the site sends:
 *   appstore_click  {placement, page_type, path}   every App Store link (the conversion we optimise)
 *   demo_start / demo_unlock                         the calculator demo on the home page
 *   tool_use        {tool}                           a free tool was used
 *   qr_view                                          the desktop QR code was shown
 */
export const ANALYTICS = {
  /** '' (off) | 'plausible' | 'umami' */
  provider: '' as '' | 'plausible' | 'umami',
  /** Plausible: the site's domain as registered in Plausible. */
  plausibleDomain: 'quantumphotovault.com',
  plausibleSrc: 'https://plausible.io/js/script.outbound-links.tagged-events.js',
  /** Umami Cloud: the website ID from the Umami dashboard. */
  umamiWebsiteId: '',
  umamiSrc: 'https://cloud.umami.is/script.js',
  /** Cloudflare Web Analytics beacon token (page views only; can run alongside the above). */
  cloudflareToken: '',
} as const;
