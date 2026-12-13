import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as heic from '../../src/lib/tools/heic.ts';

const require = createRequire(import.meta.url);
const fixture = new Uint8Array(readFileSync(new URL('./fixtures/sample.heic', import.meta.url)));

await test('heic: recognises HEIC by its contents, not its name', (assert) => {
  assert.equal(heic.isHeic(fixture), true);
  const jpeg = new Uint8Array(readFileSync(new URL('../../public/tools/sample-photo.jpg', import.meta.url)));
  assert.equal(heic.isHeic(jpeg), false);
});

await test('heic: output names', (assert) => {
  assert.equal(heic.outputName('IMG_1234.HEIC', 'image/jpeg'), 'IMG_1234.jpg');
  assert.equal(heic.outputName('IMG_1234.heic', 'image/png'), 'IMG_1234.png');
  assert.deepEqual(heic.uniqueNames(['a.jpg', 'b.jpg', 'A.jpg', 'a.jpg']), ['a.jpg', 'b.jpg', 'A (2).jpg', 'a (3).jpg']);
});

await test('heic: libheif (WebAssembly) decodes a HEIC made by macOS', async (assert) => {
  const libheif = require('libheif-js/wasm-bundle');
  const out = await heic.decodeHeic(libheif, fixture);
  assert.equal(out.width, 1200);
  assert.equal(out.height, 900);
  assert.equal(out.data.length, 1200 * 900 * 4);
  // The sample's top-left is the night sky: dark purple, fully opaque.
  const [r, g, b, a] = out.data.slice(0, 4);
  assert.ok(r < 80 && g < 60 && b > 40 && b < 140 && a === 255, `${r},${g},${b},${a}`);
});
