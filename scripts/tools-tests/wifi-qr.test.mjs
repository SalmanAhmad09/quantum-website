import * as wq from '../../src/lib/tools/wifi-qr.ts';
import QRCode from 'qrcode';

await test('wifi: payloads', (assert) => {
  assert.equal(wq.wifiPayload({ ssid: 'Home', password: 'correct-horse', security: 'WPA', hidden: false }), 'WIFI:T:WPA;S:Home;P:correct-horse;;');
  assert.equal(wq.wifiPayload({ ssid: 'Cafe', password: 'ignored', security: 'nopass', hidden: true }), 'WIFI:T:nopass;S:Cafe;H:true;;');
  assert.equal(wq.wifiPayload({ ssid: 'a;b,c', password: 'p:q"r\\s', security: 'WPA', hidden: false }), 'WIFI:T:WPA;S:a\\;b\\,c;P:p\\:q\\"r\\\\s;;');
});

await test('wifi: warnings', (assert) => {
  assert.equal(wq.warnings({ ssid: 'Home', password: 'longenough', security: 'WPA', hidden: false }).length, 0);
  assert.ok(wq.warnings({ ssid: 'Home', password: 'short', security: 'WPA', hidden: false })[0].includes('8 to 63'));
  assert.ok(wq.warnings({ ssid: '', password: 'longenough', security: 'WPA', hidden: false })[0].includes('network name'));
  assert.ok(wq.warnings({ ssid: 'x'.repeat(33), password: 'longenough', security: 'WPA', hidden: false })[0].includes('32 bytes'));
  assert.equal(wq.warnings({ ssid: 'Old', password: 'abcde', security: 'WEP', hidden: false }).length, 1);
});

await test('wifi: file names', (assert) => {
  assert.equal(wq.fileStem('Home WiFi 5G'), 'Home-WiFi-5G-wifi-qr');
  assert.equal(wq.fileStem('🏠'), 'wifi-wifi-qr');
});

await test('wifi: the QR library encodes the payload as an SVG', async (assert) => {
  const svg = await QRCode.toString(wq.wifiPayload({ ssid: 'Home', password: 'correct-horse', security: 'WPA', hidden: false }), { type: 'svg', errorCorrectionLevel: 'M', margin: 0 });
  assert.match(svg, /^<svg[^>]*viewBox="0 0 \d+ \d+"/);
});
