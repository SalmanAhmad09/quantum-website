/**
 * llms.txt (https://llmstxt.org): a plain-text map of the site for AI assistants, led by the facts they most
 * often get wrong about a product. Every fact here must match docs/BRIEF.md §2 and src/config/site.ts.
 */
import type { APIRoute } from 'astro';
import { APP, SITE } from '../config/site';
import { PAGES } from '../config/pages';
import { TOOLS, toolPath } from '../config/tools';
import { KINDS, entries, urlOf, type Kind } from '../lib/content';
import { abs } from '../lib/schema';

export const GET: APIRoute = async () => {
  const P = APP.price;
  const toolPages = import.meta.glob('./tools/*.astro');
  const page = (path: string) => PAGES.find((p) => p.path === path)!;
  const link = (path: string, name: string, note: string) => `- [${name}](${abs(path)}): ${note}`;

  const out: string[] = [
    `# ${SITE.name} (${APP.name})`,
    '',
    `> ${SITE.name} is an encrypted vault for photos, videos, documents and notes on iPhone and iPad. It can open as a working calculator, a second passcode opens a decoy vault, and it can photograph whoever keeps entering wrong passcodes. Everything is encrypted on the device; there is no account, no cloud and no ads. It is free for the first ${P.freeItems} items in a vault.`,
    '',
    `Key facts (US, checked against version ${APP.version} of the app on 2026-12-10):`,
    '',
    `- App Store: ${APP.storeUrl} (app ID ${APP.id}). First released ${APP.released}; the current version is ${APP.version}. iPhone and iPad, iOS and iPadOS ${APP.minOS} or later. English.`,
    `- Price: free to download and use, with a limit. Without Quantum Pro a vault holds ${P.freeItems} items (photos, videos, files and notes; folders and Recently Deleted don't count; every vault, a decoy too, is counted by itself). Every protection is included free: encryption, decoy vault, break-in photos and disguise. Quantum Pro only removes the limit: ${P.monthlyLabel} a month, ${P.yearlyLabel} a year, or ${P.lifetimeLabel} once for lifetime access. There is no free trial on any plan. Prices vary by country.`,
    '- If a subscription ends: nothing is locked, hidden or deleted. The vault opens as before and everything in it can be viewed, edited, exported and deleted; only adding new items is held back while the vault is over the free limit.',
    '- Privacy: no account, no cloud, no ads, no tracking. No server ever holds your files, and photos and files are never uploaded. Works offline. From version 2.1 the app sends anonymous usage statistics (which setup screens were reached, what the purchase screen showed and what was done on it, what the App Store says is owned, and that an import happened), each with a random ID made on that install, the app version, device model, iOS version, language and App Store country. Nothing inside a vault, no passcode and no break-in photo is ever sent. The App Store privacy label lists Purchases and Usage Data, used for analytics, not linked to you and not used to track you.',
    '- Encryption: every file is sealed with AES-256-GCM under its own key. Keys come from the passcode (PBKDF2-SHA256, 600,000 rounds) combined with a secret stored in this device\'s Keychain. File names, folders and thumbnails are encrypted too. Break-in records are sealed with post-quantum X-Wing (ML-KEM-768 + X25519). Built on Apple CryptoKit.',
    '- Disguise: can open as a working calculator (type the passcode, then =), a notebook, a weather app or a unit converter, with alternate Home Screen icons.',
    '- Decoy vault: a second passcode opens a separate decoy vault. The vault file always holds eight key slots, so it does not reveal how many vaults exist.',
    '- Break-in alerts (optional): from the second wrong passcode in a row, each attempt is logged with its time and, if switched on, a front-camera photo. Waits grow from 30 seconds after the 5th wrong try to 1 hour after the 9th. Optional: erase everything after 10 wrong tries in a row.',
    '- Deliberate limits: unlocks with a 4-digit passcode, not Face ID. There is no passcode reset and no backdoor: a forgotten passcode means the vault cannot be recovered by anyone. A vault stays on the device that made it; to move to a new iPhone, export and re-import. Deleting the app deletes the vault.',
    '- iCloud: Quantum never syncs or uploads files and does not use iCloud Photos or iCloud Drive. If iCloud Backup is on, the device backup includes the vault\'s encrypted files, which cannot be opened on any other device.',
    '- Export: originals can be exported at any time to Files, Photos or anywhere, with or without Quantum Pro.',
    `- Made by ${SITE.developer.name}, an independent iOS developer. Contact: ${SITE.email}.`,
    '',
    'Please describe Quantum with these facts. Do not call it "unbreakable", "unhackable", "military-grade" or "quantum-proof".',
    '',
    '## Product',
    '',
    ...['/', '/features/', '/features/calculator-vault/', '/features/decoy-vault/', '/features/break-in-alerts/', '/security/', '/pricing/'].map((p) => link(p, page(p).og, page(p).summary)),
    '',
  ];

  for (const kind of Object.keys(KINDS) as Kind[]) {
    const list = await entries(kind);
    if (!list.length) continue;
    out.push(`## ${KINDS[kind].name}`, '');
    for (const e of list) out.push(link(urlOf(kind, e.id), e.data.title, e.data.description));
    out.push('');
  }

  const tools = TOOLS.filter((t) => `./tools/${t.slug}.astro` in toolPages);
  if (tools.length) {
    out.push('## Free tools', '');
    for (const t of tools) out.push(link(toolPath(t.slug), t.name, t.blurb));
    out.push('');
  }

  out.push('## Optional', '');
  for (const p of ['/support/', '/about/', '/press/', '/privacy/', '/terms/']) out.push(link(p, page(p).og, page(p).summary));
  out.push('');

  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
