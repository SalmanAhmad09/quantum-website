/**
 * First-party analytics proxy (docs/DECISIONS.md D8).
 *
 * Pages load the analytics script from /a/ and send events to /a/, so a visitor's browser only ever talks
 * to this site, and the strict Content Security Policy on /tools/* needs no exceptions. Before an event is
 * passed on, the visitor's IP address is cut down to its network (the last byte of an IPv4 address, or all
 * but the first 48 bits of IPv6). That's enough for the analytics service to tell countries apart and count
 * visitors, and not enough to identify anyone.
 *
 * Only /a/* and /api/* reach this Worker (`assets.run_worker_first` in wrangler.jsonc). Every page and file is
 * served as a static asset without running any code. Which service is used is set in
 * src/config/analytics.ts; this Worker serves both so switching needs no change here.
 */

/** Analytics scripts, served from this site. */
export const SCRIPTS = {
  '/a/u.js': 'https://cloud.umami.is/script.js',
  '/a/p.js': 'https://plausible.io/js/script.outbound-links.tagged-events.js',
};

/** Event endpoints. Umami's script posts to `${data-host-url}/api/send`; Plausible's to `data-api`. */
export const EVENTS = {
  '/a/api/send': { url: 'https://gateway.umami.is/api/send', headers: ['x-umami-cache', 'x-umami-website-id', 'x-umami-hostname'] },
  '/a/api/event': { url: 'https://plausible.io/api/event', headers: [] },
};

/**
 * Leaked-password check (k-anonymity). The password checker hashes the password with SHA-1 in the browser and
 * sends only the first 5 of its 40 hex characters here. This Worker asks Have I Been Pwned for every leaked hash
 * that starts with them (with padding, so the reply's size gives nothing away), and the browser looks for the
 * rest of its hash in the reply. The password, and the visitor's IP address, never reach Have I Been Pwned.
 */
export const PWNED_PATH = /^\/api\/pwned\/range\/([0-9a-fA-F]{5})$/;
const PWNED_UPSTREAM = 'https://api.pwnedpasswords.com/range/';

/** What any website can tell from a visitor's connection: the IP address and what Cloudflare derives from it. */
export function whoami(request) {
  const cf = request.cf ?? {};
  const pick = (v) => (typeof v === 'string' && v ? v : null);
  return {
    ip: pick(request.headers.get('CF-Connecting-IP')),
    country: pick(cf.country),
    region: pick(cf.region),
    city: pick(cf.city),
    postalCode: pick(cf.postalCode),
    timezone: pick(cf.timezone),
    network: pick(cf.asOrganization),
    latitude: pick(cf.latitude),
    longitude: pick(cf.longitude),
  };
}

const MAX_EVENT_BYTES = 16 * 1024;
const DAY = 86400;

/** The visitor's network, not their address: 203.0.113.0 for 203.0.113.57; 2001:db8:85a3:: for IPv6. */
export function coarseIp(ip) {
  if (!ip) return '';
  ip = ip.trim();
  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(ip)) return ip.split('.').slice(0, 3).join('.') + '.0';
  if (!ip.includes(':')) return '';
  const head = ip.split('::')[0];
  const groups = head.split(':').filter(Boolean).slice(0, 3);
  return groups.length ? `${groups.join(':')}::` : '';
}

const plain = (status, text = '', extra = {}) =>
  new Response(text, { status, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store', ...extra } });

export default {
  async fetch(request) {
    const url = new URL(request.url);

    const script = SCRIPTS[url.pathname];
    if (script) {
      if (request.method !== 'GET' && request.method !== 'HEAD') return plain(405, '', { Allow: 'GET, HEAD' });
      const upstream = await fetch(script, { cf: { cacheTtl: DAY, cacheEverything: true } });
      if (!upstream.ok) return plain(502);
      return new Response(request.method === 'HEAD' ? null : upstream.body, {
        headers: {
          'Content-Type': 'application/javascript; charset=utf-8',
          'Cache-Control': `public, max-age=${DAY}`,
          'X-Content-Type-Options': 'nosniff',
        },
      });
    }

    // The browser privacy test: tells visitors what their own connection shows every website. Not logged,
    // not cached, and only for this site's own pages.
    if (url.pathname === '/api/whoami') {
      if (request.method !== 'GET') return plain(405, '', { Allow: 'GET' });
      const site = request.headers.get('Sec-Fetch-Site');
      if (site && site !== 'same-origin') return plain(403);
      return new Response(JSON.stringify(whoami(request)), {
        headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store, private', 'X-Content-Type-Options': 'nosniff' },
      });
    }

    const range = url.pathname.match(PWNED_PATH);
    if (range || url.pathname.startsWith('/api/pwned/')) {
      if (!range) return plain(400, 'Send the first 5 hex characters of a SHA-1 hash.');
      if (request.method !== 'GET') return plain(405, '', { Allow: 'GET' });
      // Only this site's own pages may use it (browsers send Sec-Fetch-Site on every fetch).
      const site = request.headers.get('Sec-Fetch-Site');
      if (site && site !== 'same-origin') return plain(403);
      const upstream = await fetch(PWNED_UPSTREAM + range[1].toUpperCase(), {
        headers: { 'Add-Padding': 'true', 'User-Agent': 'quantumlock.app password checker' },
        cf: { cacheTtl: DAY, cacheEverything: true },
      });
      if (!upstream.ok) return plain(502, 'The leak database didn’t answer. Try again in a moment.');
      return new Response(upstream.body, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': `public, max-age=${DAY}`, 'X-Content-Type-Options': 'nosniff' },
      });
    }

    const api = EVENTS[url.pathname];
    if (api) {
      if (request.method !== 'POST') return plain(405, '', { Allow: 'POST' });
      // Only this site's own pages may send events (browsers always send Origin on POST).
      if (request.headers.get('Origin') !== url.origin) return plain(403);
      const body = await request.arrayBuffer();
      if (body.byteLength > MAX_EVENT_BYTES) return plain(413);

      const headers = new Headers({
        'Content-Type': request.headers.get('Content-Type') || 'application/json',
        'User-Agent': request.headers.get('User-Agent') || '',
      });
      for (const name of api.headers) {
        const value = request.headers.get(name);
        if (value) headers.set(name, value);
      }
      const network = coarseIp(request.headers.get('CF-Connecting-IP'));
      if (network) headers.set('X-Forwarded-For', network);

      const upstream = await fetch(api.url, { method: 'POST', headers, body });
      return new Response(upstream.body, {
        status: upstream.status,
        headers: { 'Content-Type': upstream.headers.get('Content-Type') || 'text/plain', 'Cache-Control': 'no-store' },
      });
    }

    return plain(404, 'Not found');
  },
};
