/**
 * The free tools, in the order the /tools/ hub shows them. A tool appears on the hub (and in the footer and
 * sitemap-driven lists) only once its page exists at src/pages/tools/<slug>.astro.
 */
export interface ToolInfo {
  slug: string;
  name: string;
  /** One sentence: what the visitor gets. */
  blurb: string;
  /** Short label for the card's chip. */
  tag: string;
  icon: 'scan' | 'timer' | 'key' | 'image' | 'shield';
  /** Last meaningful change (YYYY-MM-DD), for the sitemap. */
  updated: string;
}

export const TOOLS: ToolInfo[] = [
  {
    slug: 'photo-privacy-scanner',
    name: 'Photo privacy scanner',
    blurb: 'See the location, date and device details hidden in any photo, then download a clean copy with all of it removed.',
    tag: 'Photos',
    icon: 'scan',
    updated: '2026-12-05',
  },
  {
    slug: 'heic-to-jpg',
    name: 'HEIC to JPG converter',
    blurb: 'Turn iPhone HEIC photos into JPGs or PNGs, as many as you like, without uploading them and without their location data.',
    tag: 'Photos',
    icon: 'image',
    updated: '2026-12-13',
  },
  {
    slug: 'blur-photo',
    name: 'Photo blur and redact',
    blurb: 'Blur faces, pixelate plates and black out names and numbers in a photo or screenshot, then save a clean copy with no location data.',
    tag: 'Photos',
    icon: 'image',
    updated: '2026-12-13',
  },
  {
    slug: 'password-generator',
    name: 'Password generator',
    blurb: 'Make a strong random password, a passphrase you can remember or a PIN nobody else picks, with how long each would take to crack.',
    tag: 'Passwords',
    icon: 'key',
    updated: '2026-12-13',
  },
  {
    slug: 'password-strength-checker',
    name: 'Password strength checker',
    blurb: 'See how long a password would hold out, what an attacker would try first, and whether it has already leaked, without it leaving your device.',
    tag: 'Passwords',
    icon: 'shield',
    updated: '2026-12-13',
  },
  {
    slug: 'wifi-qr-code-generator',
    name: 'Wi-Fi QR code generator',
    blurb: 'Make a QR code that joins your Wi-Fi in one scan, then print the card or save it. Your password never leaves your device.',
    tag: 'Wi-Fi',
    icon: 'scan',
    updated: '2026-12-13',
  },
  {
    slug: 'browser-privacy-test',
    name: 'Browser privacy test',
    blurb: 'See what every website learns about you without asking: your IP address, rough location, device and a fingerprint that survives private browsing.',
    tag: 'Browser',
    icon: 'shield',
    updated: '2026-12-13',
  },
  {
    slug: 'iphone-privacy-checkup',
    name: 'iPhone privacy checkup',
    blurb: 'Go through the iPhone privacy settings that matter, with Apple’s steps for iOS 27, and tick them off as you go.',
    tag: 'iPhone',
    icon: 'shield',
    updated: '2026-12-10',
  },
  {
    slug: 'encryption-crack-time',
    name: 'Encryption crack-time calculator',
    blurb: 'How long would it take to guess a passcode, a password or an AES key? See it on a timeline, against every attacker, and what slows them down.',
    tag: 'Encryption',
    icon: 'timer',
    updated: '2026-12-13',
  },
];

export const toolPath = (slug: string) => `/tools/${slug}/`;
