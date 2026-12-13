/**
 * Logic for the Wi-Fi QR code generator (src/components/tools/WifiQr.astro).
 *
 * The code holds the de facto standard Wi-Fi string that iPhone and Android cameras read:
 *   WIFI:T:WPA;S:<network name>;P:<password>;H:true;;
 * In the name and password, \ ; , : and " are escaped with a backslash. T is WPA (which covers WPA, WPA2
 * and WPA3 personal), WEP, or nopass for an open network; H:true marks a hidden network.
 * Pure functions, tested by `npm run test:tools`.
 */

export type Security = 'WPA' | 'WEP' | 'nopass';
export interface Wifi { ssid: string; password: string; security: Security; hidden: boolean }

/** Escapes the characters the Wi-Fi string uses as syntax. */
export const escapeWifi = (s: string) => s.replace(/([\\;,:"])/g, '\\$1');

export function wifiPayload(w: Wifi): string {
  const parts = [`T:${w.security}`, `S:${escapeWifi(w.ssid)}`];
  if (w.security !== 'nopass') parts.push(`P:${escapeWifi(w.password)}`);
  if (w.hidden) parts.push('H:true');
  return `WIFI:${parts.join(';')};;`;
}

const utf8Length = (s: string) => new TextEncoder().encode(s).length;

/** Problems worth flagging before someone prints the code. None of them stop it being made. */
export function warnings(w: Wifi): string[] {
  const out: string[] = [];
  if (!w.ssid) out.push('Enter the network name exactly as it appears in your Wi-Fi list, capitals included.');
  else if (utf8Length(w.ssid) > 32) out.push('Network names can be at most 32 bytes. Check the name; this one is longer.');
  if (w.ssid !== w.ssid.trim()) out.push('The network name starts or ends with a space. Make sure that’s really part of it.');
  if (w.security === 'WPA') {
    const hex64 = /^[0-9a-f]{64}$/i.test(w.password);
    if (!w.password) out.push('Enter the Wi-Fi password, or choose None for an open network.');
    else if (!hex64 && (w.password.length < 8 || w.password.length > 63)) out.push('WPA passwords are 8 to 63 characters. Check this one; phones won’t join with it.');
  }
  if (w.security === 'WEP') {
    const n = w.password.length;
    const ok = n === 5 || n === 13 || ((n === 10 || n === 26) && /^[0-9a-f]+$/i.test(w.password));
    if (!ok) out.push('WEP keys are 5 or 13 characters, or 10 or 26 hex digits. WEP is also easy to break, so switch the router to WPA2 or WPA3 if you can.');
    else out.push('WEP is easy to break. If your router offers WPA2 or WPA3, switch to it.');
  }
  return out;
}

/** "Home WiFi" → "Home-WiFi-wifi-qr" for a file name. */
export function fileStem(ssid: string): string {
  const s = ssid.normalize('NFKD').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '-').slice(0, 40);
  return `${s || 'wifi'}-wifi-qr`;
}
