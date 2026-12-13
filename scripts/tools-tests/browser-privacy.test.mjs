import * as bp from '../../src/lib/tools/browser-privacy.ts';

await test('browser: names common user agents', (assert) => {
  const iphone = 'Mozilla/5.0 (iPhone; CPU iPhone OS 27_2 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/27.2 Mobile/15E148 Safari/604.1';
  assert.deepEqual(bp.nameAgent(iphone), { browser: 'Safari 27', os: 'iOS 27.2' });
  const chromeMac = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';
  assert.deepEqual(bp.nameAgent(chromeMac), { browser: 'Chrome 143', os: 'macOS' });
  const edge = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0';
  assert.deepEqual(bp.nameAgent(edge), { browser: 'Edge 143', os: 'Windows' });
  const fxAndroid = 'Mozilla/5.0 (Android 15; Mobile; rv:146.0) Gecko/146.0 Firefox/146.0';
  assert.deepEqual(bp.nameAgent(fxAndroid), { browser: 'Firefox 146', os: 'Android 15' });
  const crios = 'Mozilla/5.0 (iPhone; CPU iPhone OS 26_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/142.0 Mobile/15E148 Safari/604.1';
  assert.equal(bp.nameAgent(crios).browser, 'Chrome 142');
});

await test('browser: fingerprint IDs depend only on stable signals', async (assert) => {
  const s = (id, value, stable = true) => ({ id, group: 'device', label: id, value, weight: 'low', note: '', stable });
  const a = await bp.fingerprintId([s('screen', '1440x900'), s('tz', 'Europe/London'), s('ip', '1.2.3.4', false)]);
  const b = await bp.fingerprintId([s('tz', 'Europe/London'), s('screen', '1440x900'), s('ip', '5.6.7.8', false)]);
  const c = await bp.fingerprintId([s('screen', '1280x800'), s('tz', 'Europe/London')]);
  assert.match(a, /^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/);
  assert.equal(a, b);
  assert.notEqual(a, c);
});

await test('browser: place names skip gaps and repeats', (assert) => {
  assert.equal(bp.placeName({ city: 'Portland', region: 'Oregon', country: 'US' }), 'Portland, Oregon, US');
  assert.equal(bp.placeName({ city: 'Singapore', region: null, country: 'Singapore' }), 'Singapore');
  assert.equal(bp.placeName({}), null);
});
