#!/usr/bin/env node
/**
 * Tests for the analytics proxy Worker (worker/index.js), with the network replaced by a fake.
 *   node scripts/test-worker.mjs
 */
import assert from 'node:assert/strict';
import worker, { coarseIp } from '../worker/index.js';

const SITE = 'https://quantumlock.app';
const calls = [];
globalThis.fetch = async (url, init = {}) => {
  calls.push({ url: String(url), init });
  if (String(url).endsWith('.js')) return new Response('/* analytics */', { status: 200 });
  return new Response('{"cache":"tok"}', { status: 200, headers: { 'Content-Type': 'application/json' } });
};
const run = (path, init = {}) => worker.fetch(new Request(SITE + path, init));
let n = 0;
const test = async (name, fn) => { calls.length = 0; await fn(); n++; console.log(`ok  ${name}`); };

await test('IPv4 keeps only the network', () => assert.equal(coarseIp('203.0.113.57'), '203.0.113.0'));
await test('IPv6 keeps the first 48 bits', () => assert.equal(coarseIp('2001:db8:85a3:8d3:1319:8a2e:370:7348'), '2001:db8:85a3::'));
await test('compressed IPv6 stays coarse', () => assert.equal(coarseIp('2001:db8::1'), '2001:db8::'));
await test('junk gives nothing', () => { assert.equal(coarseIp('not an ip'), ''); assert.equal(coarseIp(null), ''); });

await test('serves the Umami script first-party', async () => {
  const r = await run('/a/u.js');
  assert.equal(r.status, 200);
  assert.match(r.headers.get('Content-Type'), /javascript/);
  assert.equal(calls[0].url, 'https://cloud.umami.is/script.js');
});

await test('forwards a Umami event with a coarse IP and its headers', async () => {
  const r = await run('/a/api/send', {
    method: 'POST',
    body: JSON.stringify({ type: 'event', payload: { website: 'abc', url: '/' } }),
    headers: { Origin: SITE, 'Content-Type': 'application/json', 'User-Agent': 'UA/1', 'CF-Connecting-IP': '198.51.100.23', 'x-umami-cache': 'c1', Cookie: 'secret=1' },
  });
  assert.equal(r.status, 200);
  const { url, init } = calls[0];
  assert.equal(url, 'https://gateway.umami.is/api/send');
  assert.equal(init.headers.get('X-Forwarded-For'), '198.51.100.0');
  assert.equal(init.headers.get('x-umami-cache'), 'c1');
  assert.equal(init.headers.get('User-Agent'), 'UA/1');
  assert.equal(init.headers.get('Cookie'), null, 'never forwards cookies');
});

await test('forwards a Plausible event', async () => {
  const r = await run('/a/api/event', { method: 'POST', body: '{"n":"pageview"}', headers: { Origin: SITE, 'CF-Connecting-IP': '2001:db8:85a3::7' } });
  assert.equal(r.status, 200);
  assert.equal(calls[0].url, 'https://plausible.io/api/event');
  assert.equal(calls[0].init.headers.get('X-Forwarded-For'), '2001:db8:85a3::');
});

await test('rejects events from other sites', async () => {
  assert.equal((await run('/a/api/send', { method: 'POST', body: '{}', headers: { Origin: 'https://evil.example' } })).status, 403);
  assert.equal((await run('/a/api/send', { method: 'POST', body: '{}' })).status, 403);
  assert.equal(calls.length, 0);
});

await test('rejects oversized events and wrong methods', async () => {
  assert.equal((await run('/a/api/event', { method: 'POST', body: 'x'.repeat(17 * 1024), headers: { Origin: SITE } })).status, 413);
  assert.equal((await run('/a/api/event')).status, 405);
  assert.equal((await run('/a/u.js', { method: 'POST', body: 'x' })).status, 405);
  assert.equal(calls.length, 0);
});

await test('anything else under /a/ is a 404 and touches no upstream', async () => {
  assert.equal((await run('/a/anything')).status, 404);
  assert.equal(calls.length, 0);
});

await test('looks up a leaked-password range with padding, from this site only', async () => {
  const r = await run('/api/pwned/range/5baa6', { headers: { 'Sec-Fetch-Site': 'same-origin' } });
  assert.equal(r.status, 200);
  assert.equal(calls[0].url, 'https://api.pwnedpasswords.com/range/5BAA6');
  assert.equal(calls[0].init.headers['Add-Padding'], 'true');
  assert.equal((await run('/api/pwned/range/5BAA6', { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
});

await test('refuses anything but a 5-character hex prefix', async () => {
  for (const p of ['/api/pwned/range/5BAA', '/api/pwned/range/5BAA61', '/api/pwned/range/GGGGG', '/api/pwned/password/abc', '/api/pwned/']) {
    assert.equal((await run(p)).status, 400, p);
  }
  assert.equal((await run('/api/pwned/range/5BAA6', { method: 'POST', body: 'x' })).status, 405);
  assert.equal(calls.length, 0);
});

await test('whoami echoes the connection back, uncached, to this site only', async () => {
  const req = new Request(SITE + '/api/whoami', { headers: { 'CF-Connecting-IP': '198.51.100.23', 'Sec-Fetch-Site': 'same-origin' } });
  Object.defineProperty(req, 'cf', { value: { country: 'US', city: 'Portland', region: 'Oregon', asOrganization: 'Example ISP', timezone: 'America/Los_Angeles' } });
  const r = await worker.fetch(req);
  assert.equal(r.status, 200);
  assert.match(r.headers.get('Cache-Control'), /no-store/);
  const body = await r.json();
  assert.equal(body.ip, '198.51.100.23');
  assert.equal(body.city, 'Portland');
  assert.equal(body.network, 'Example ISP');
  assert.equal(body.postalCode, null);
  assert.equal((await run('/api/whoami', { headers: { 'Sec-Fetch-Site': 'cross-site' } })).status, 403);
  assert.equal((await run('/api/whoami', { method: 'POST', body: 'x' })).status, 405);
  assert.equal(calls.length, 0, 'never calls out');
});

console.log(`\n${n} worker tests passed.`);
