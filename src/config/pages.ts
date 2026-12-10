/**
 * Registry of the hand-built pages (everything that isn't a guide, explainer, comparison or tool).
 * Used by the sitemap, the social-image generator and llms.txt. When you add or meaningfully change a page,
 * add it here or bump its `updated` date: the sitemap's lastmod must reflect real content changes.
 */
export interface PageInfo {
  path: string;
  /** Short headline for the social image (≤ 60 characters reads best). */
  og: string;
  /** Small label above the headline on the social image. */
  eyebrow: string;
  /** Last meaningful content change (YYYY-MM-DD). */
  updated: string;
  /** One line for llms.txt. */
  summary: string;
  group: 'product' | 'hub' | 'company' | 'legal';
  /** false for noindex pages: kept out of the sitemap and llms.txt. */
  index?: boolean;
}

export const PAGES: PageInfo[] = [
  { path: '/', og: 'The photo vault that looks like a calculator', eyebrow: 'Secret Photo Vault', updated: '2026-12-10', group: 'product',
    summary: 'What Quantum is: an encrypted photo, video, document and note vault for iPhone and iPad that can open as a working calculator.' },
  { path: '/features/', og: 'Disguise, decoy vault and break-in photos', eyebrow: 'Features', updated: '2026-12-10', group: 'product',
    summary: 'Every feature, grouped by what it protects against, with the trade-offs stated.' },
  { path: '/features/calculator-vault/', og: 'A calculator that opens your vault', eyebrow: 'Calculator vault', updated: '2026-12-10', group: 'product',
    summary: 'How the calculator disguise works, with a working in-page demo, the other covers, and the limits of camouflage.' },
  { path: '/features/decoy-vault/', og: 'A second passcode opens a decoy vault', eyebrow: 'Decoy vault', updated: '2026-12-10', group: 'product',
    summary: 'How the decoy vault works and how to keep it believable.' },
  { path: '/features/break-in-alerts/', og: 'See who tried to open your vault', eyebrow: 'Break-in alerts', updated: '2026-12-10', group: 'product',
    summary: 'Front-camera break-in photos from the second wrong passcode in a row, the waiting times between guesses, and the optional erase after 10.' },
  { path: '/security/', og: 'How Quantum encrypts your photos', eyebrow: 'Security', updated: '2026-12-10', group: 'product',
    summary: 'The full encryption design: AES-256-GCM per file, PBKDF2 with a device-bound secret, X-Wing post-quantum sealing, a threat table and the limits.' },
  { path: '/pricing/', og: 'Free to start. Unlimited from $1.99 a month', eyebrow: 'Pricing', updated: '2026-12-10', group: 'product',
    summary: 'What is free (10 items in a vault, every protection), the Quantum Pro prices, cancelling, refunds and moving to a new iPhone.' },
  { path: '/tools/', og: 'Privacy tools that never see your files', eyebrow: 'Free tools', updated: '2026-12-05', group: 'hub',
    summary: 'Free in-browser privacy tools.' },
  { path: '/guides/', og: 'iPhone privacy guides, step by step', eyebrow: 'Guides', updated: '2026-12-10', group: 'hub',
    summary: 'All step-by-step guides.' },
  { path: '/learn/', og: 'Encryption and privacy, explained', eyebrow: 'Learn', updated: '2026-12-10', group: 'hub',
    summary: 'All explainers.' },
  { path: '/compare/', og: 'Photo vault apps, compared fairly', eyebrow: 'Compare', updated: '2026-12-10', group: 'hub',
    summary: 'All comparisons.' },
  { path: '/support/', og: 'Help with Quantum', eyebrow: 'Support', updated: '2026-12-10', group: 'company',
    summary: 'How-tos and troubleshooting: opening the vault, forgotten passcodes, moving devices, cancelling.' },
  { path: '/about/', og: 'About Quantum and how we write our guides', eyebrow: 'About', updated: '2026-12-10', group: 'company',
    summary: 'Who makes Quantum, and the editorial process behind the guides (sources, testing, corrections).' },
  { path: '/press/', og: 'Quantum press kit', eyebrow: 'Press', updated: '2026-12-10', group: 'company',
    summary: 'Key facts, the app icon and screenshots for coverage.' },
  { path: '/privacy/', og: 'Privacy, in plain words', eyebrow: 'Privacy', updated: '2026-12-10', group: 'legal',
    summary: 'Privacy policy for the website and the app.' },
  { path: '/terms/', og: 'Terms of use', eyebrow: 'Terms', updated: '2026-12-05', group: 'legal',
    summary: 'Terms of use for the website.' },
  { path: '/download/', og: 'Get Quantum for iPhone and iPad', eyebrow: 'Download', updated: '2026-12-10', group: 'product', index: false,
    summary: 'Download page.' },
  { path: '/404/', og: 'This page is hidden a little too well', eyebrow: 'Not found', updated: '2026-12-05', group: 'legal', index: false,
    summary: 'Not found.' },
];
