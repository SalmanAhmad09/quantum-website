/**
 * Single source of truth for brand, product and link facts.
 * Change a price, token or URL HERE and every page follows.
 *
 * Rules (see docs/BRIEF.md §2):
 *  - Never write "QVault" anywhere a visitor can read it. The public names are below.
 *  - Never invent ratings, reviews, user counts or awards.
 */

export const SITE = {
  /** Brand shown in the header and in titles. */
  name: 'Quantum',
  /** The App Store name. */
  fullName: 'Secret Photo Vault: Quantum',
  /** Used in <title> of the home page and as the default social title. */
  titleDefault: 'Quantum — Secret Photo Vault for iPhone, Hidden as a Calculator',
  /** Appended to page titles: "Page title · Quantum". */
  titleSuffix: ' · Quantum',
  description:
    'Hide private photos and videos in an encrypted iPhone vault that looks like a working calculator. Decoy vault, break-in photos. Free to start. No account, no ads.',
  tagline: 'No one can get in. Except you.',
  lang: 'en',
  locale: 'en_US',
  /** Contact address shown on the site. Set up with Cloudflare Email Routing (docs/OWNER-TASKS.md). */
  email: 'support@quantumlock.app',
  /** Publisher / developer, used in structured data and the About page. */
  developer: {
    name: 'Salman Ahmad',
    appStoreUrl: 'https://apps.apple.com/us/developer/salman-ahmad/id1889302487',
    site: 'https://salmanahmad09.github.io/SalmanApps/',
  },
  /** Profiles that identify the brand (structured data sameAs). Add real ones only. */
  sameAs: ['https://apps.apple.com/us/app/secret-photo-vault-quantum/id6837414279'] as string[],
} as const;

export const APP = {
  id: '6837414279',
  bundleId: 'com.sal.QVault', // internal; never rendered
  name: 'Secret Photo Vault: Quantum',
  shortName: 'Quantum',
  storeUrl: 'https://apps.apple.com/us/app/secret-photo-vault-quantum/id6837414279',
  /**
   * App Store Connect provider token (the `pt` in campaign links).
   * Find it in App Store Connect › Analytics › Acquisition › Campaigns › "Generate a campaign link".
   * Leave empty until the owner supplies it; links then fall back to the plain store URL.
   */
  providerToken: '',
  /**
   * Custom product page IDs (the `ppid` in links), created in App Store Connect › Custom Product Pages.
   * Empty = use the default product page. Which pages use which: CPP_FOR_ANGLE in src/lib/appstore.ts,
   * plus `cpp` on feature pages and in article front matter. Launch order: docs/OWNER-TASKS.md.
   */
  customProductPages: {
    calculator: '',
    documents: '',
    switchers: '',
    photos: '',
    decoy: '',
    breakins: '',
    encryption: '',
  } as Record<string, string>,
  minOS: '26',
  platforms: ['iPhone', 'iPad'],
  category: 'Utilities',
  secondaryCategory: 'Photo & Video',
  released: '2026-11-21',
  version: '2.1',
  languages: ['English'],
  ageRating: '4+',
  /**
   * US prices for Quantum Pro. Prices differ by country; always say so near a price.
   * The app is free for the first `freeItems` items in a vault; Quantum Pro removes the limit.
   * There is no free trial on any plan.
   */
  price: {
    monthly: 1.99,
    monthlyLabel: '$1.99',
    yearly: 19.99,
    yearlyLabel: '$19.99',
    lifetime: 39.99,
    lifetimeLabel: '$39.99',
    freeItems: 10,
    currency: 'USD',
  },
  /**
   * Real App Store rating, refreshed by `scripts/refresh-app-facts.mjs` (iTunes lookup API).
   * Shown only when count >= SHOW_RATING_FROM so a single rating never looks thin.
   */
  rating: { value: 5, count: 1, checked: '2026-12-05' },
} as const;

export const SHOW_RATING_FROM = 20;

/** Facts with their sources: the only numbers the site may claim about the app's security. */
export const FACTS = {
  keys: { display: '10⁷⁷', label: 'possible keys', note: '2²⁵⁶ ≈ 1.16 × 10⁷⁷ (AES-256)' },
  years: { display: '10⁵¹', label: 'years to crack', note: 'Half the key space at 10¹⁸ guesses a second ≈ 1.8 × 10⁵¹ years' },
  cracked: { display: '0', label: 'times cracked', note: 'No practical attack on full AES-256 has been published since 2001' },
  pbkdf2Rounds: '600,000',
  cipher: 'AES-256-GCM',
  pq: 'X-Wing (ML-KEM-768 + X25519)',
} as const;

/** Primary navigation. */
export const NAV = [
  { href: '/features/', label: 'Features' },
  { href: '/security/', label: 'Security' },
  { href: '/guides/', label: 'Guides' },
  { href: '/tools/', label: 'Free tools' },
  { href: '/compare/', label: 'Compare' },
  { href: '/pricing/', label: 'Pricing' },
] as const;

/** iOS versions used in guides ("Checked on iOS …") and comparisons. Update when Apple ships a release. */
export const IOS = {
  /** Latest public release the guides are checked against (iOS 27.2, released 2026-10-26). */
  current: '27.2',
  major: '27',
} as const;
