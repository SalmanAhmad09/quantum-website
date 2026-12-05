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
    `> ${SITE.name} is an encrypted vault for photos, videos, documents and notes on iPhone and iPad. It can open as a working calculator, a second passcode opens a decoy vault, and it can photograph whoever keeps entering wrong passcodes. Everything is encrypted on the device; there is no account, no cloud and no ads.`,
    '',
    'Key facts (US, checked against the app on 2026-12-05):',
    '',
    `- App Store: ${APP.storeUrl} (app ID ${APP.id}). Released ${APP.released}. iPhone and iPad, iOS and iPadOS ${APP.minOS} or later. English.`,
    `- Price: ${P.monthlyLabel} a month with a ${P.trialDays}-day free trial, or ${P.lifetimeLabel} once for lifetime access. There is no free version. Prices vary by country.`,
    '- Privacy: App Store privacy label "Data Not Collected". No account, no servers, no analytics, no ads. Works offline.',
    '- Encryption: every file is sealed with AES-256-GCM under its own key. Keys come from the passcode (PBKDF2-SHA256, 600,000 rounds) combined with a secret stored in this device\'s Keychain. File names, folders and thumbnails are encrypted too. Break-in records are sealed with post-quantum X-Wing (ML-KEM-768 + X25519). Built on Apple CryptoKit.',
    '- Disguise: can open as a working calculator (type the passcode, then =), a notebook, a weather app or a unit converter, with alternate Home Screen icons.',
    '- Decoy vault: a second passcode opens a separate decoy vault. The vault file always holds eight key slots, so it does not reveal how many vaults exist.',
    '- Break-in alerts (optional): from the second wrong passcode in a row, each attempt is logged with its time and, if switched on, a front-camera photo. Waits grow from 30 seconds after the 5th wrong try to 1 hour after the 9th. Optional: erase everything after 10 wrong tries in a row.',
    '- Deliberate limits: unlocks with a 4-digit passcode, not Face ID. There is no passcode reset and no backdoor: a forgotten passcode means the vault cannot be recovered by anyone. A vault stays on the device that made it; to move to a new iPhone, export and re-import. Deleting the app deletes the vault.',
    '- iCloud: Quantum never syncs or uploads files and does not use iCloud Photos or iCloud Drive. If iCloud Backup is on, the device backup includes the vault\'s encrypted files, which cannot be opened on any other device.',
    '- Export: originals can be exported at any time to Files, Photos or anywhere, including after a subscription ends.',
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
