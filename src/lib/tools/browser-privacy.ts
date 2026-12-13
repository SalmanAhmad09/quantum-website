/**
 * Logic for the browser privacy test (src/components/tools/BrowserPrivacy.astro): naming the browser and system
 * from the user-agent string, and turning the signals a page can read into a fingerprint ID.
 *
 * The page collects the signals (it needs the DOM); this module only names and hashes them, so
 * `npm run test:tools` can check it. Nothing here is sent anywhere: the ID is computed and shown on the device.
 */

export interface Named { browser: string; os: string }

/** "Safari 26 on iOS 27", roughly, from a user-agent string. Good enough to name things, not to make decisions. */
export function nameAgent(ua: string): Named {
  const v = (re: RegExp) => ua.match(re)?.[1]?.replace(/_/g, '.');
  let os = 'an unknown system';
  if (/iPhone|iPad|iPod/.test(ua)) os = `${/iPad/.test(ua) ? 'iPadOS' : 'iOS'} ${v(/OS (\d+[_.]\d+)/) ?? ''}`.trim();
  else if (/Android/.test(ua)) os = `Android ${v(/Android (\d+(?:\.\d+)?)/) ?? ''}`.trim();
  else if (/Mac OS X/.test(ua)) os = 'macOS';
  else if (/Windows NT/.test(ua)) os = 'Windows';
  else if (/CrOS/.test(ua)) os = 'ChromeOS';
  else if (/Linux/.test(ua)) os = 'Linux';

  let browser = 'an unknown browser';
  const ver = (re: RegExp) => v(re)?.split('.')[0];
  if (/Edg\//.test(ua)) browser = `Edge ${ver(/Edg\/(\d+)/) ?? ''}`;
  else if (/OPR\//.test(ua)) browser = `Opera ${ver(/OPR\/(\d+)/) ?? ''}`;
  else if (/SamsungBrowser\//.test(ua)) browser = `Samsung Internet ${ver(/SamsungBrowser\/(\d+)/) ?? ''}`;
  else if (/Firefox\/|FxiOS\//.test(ua)) browser = `Firefox ${ver(/(?:Firefox|FxiOS)\/(\d+)/) ?? ''}`;
  else if (/CriOS\//.test(ua)) browser = `Chrome ${ver(/CriOS\/(\d+)/) ?? ''}`;
  else if (/Chrome\//.test(ua)) browser = `Chrome ${ver(/Chrome\/(\d+)/) ?? ''}`;
  else if (/Safari\//.test(ua)) browser = `Safari ${ver(/Version\/(\d+)/) ?? ''}`;
  return { browser: browser.trim(), os };
}

/** How much a signal narrows a visitor down, roughly, from the published fingerprinting studies. */
export type Weight = 'low' | 'medium' | 'high';
export const WEIGHT_LABEL: Record<Weight, string> = { low: 'Shared by many', medium: 'Narrows you down', high: 'Very identifying' };

export interface Signal { id: string; group: 'connection' | 'device' | 'browser' | 'rendering'; label: string; value: string; weight: Weight; note: string; stable: boolean }

/** SHA-256 of the stable signals, as "7F3A-91C2-04BE": the same in a private window if nothing protects you. */
export async function fingerprintId(signals: Signal[]): Promise<string> {
  const text = signals.filter((s) => s.stable).map((s) => `${s.id}=${s.value}`).sort().join('\n');
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  const hex = [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
  return `${hex.slice(0, 4)}-${hex.slice(4, 8)}-${hex.slice(8, 12)}`;
}

/** A short hash for showing a long value (a canvas drawing) without showing it. */
export async function shortHash(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].slice(0, 4).map((b) => b.toString(16).padStart(2, '0')).join('');
}

/** Fonts worth testing for: common on one system and rare on others, so their presence says something. */
export const TEST_FONTS = [
  'Arial', 'Arial Black', 'Arial Narrow', 'Avenir', 'Avenir Next', 'Baskerville', 'Bradley Hand', 'Calibri', 'Cambria', 'Candara',
  'Century Gothic', 'Comic Sans MS', 'Consolas', 'Constantia', 'Corbel', 'Courier New', 'DejaVu Sans', 'Didot', 'Franklin Gothic Medium',
  'Futura', 'Garamond', 'Geneva', 'Georgia', 'Gill Sans', 'Helvetica Neue', 'Hoefler Text', 'Impact', 'Lucida Console', 'Lucida Grande',
  'Menlo', 'Monaco', 'Noto Sans', 'Optima', 'Palatino', 'Roboto', 'Segoe UI', 'Tahoma', 'Times New Roman', 'Trebuchet MS', 'Ubuntu', 'Verdana',
];

/** "Portland, Oregon, US" from whatever parts are known. */
export function placeName(p: { city?: string | null; region?: string | null; country?: string | null }): string | null {
  const parts = [p.city, p.region, p.country].filter((x): x is string => !!x);
  const unique = parts.filter((x, i) => parts.indexOf(x) === i);
  return unique.length ? unique.join(', ') : null;
}
