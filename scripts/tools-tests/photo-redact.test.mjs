import * as pr from '../../src/lib/tools/photo-redact.ts';

const B = { w: 1000, h: 800 };

await test('redact: regions from corners in any order, clamped to the photo', (assert) => {
  assert.deepEqual(pr.fromCorners({ x: 300, y: 400 }, { x: 100, y: 50 }, B, 1, 'rect'), { id: 1, x: 100, y: 50, w: 200, h: 350, shape: 'rect' });
  const r = pr.fromCorners({ x: -50, y: 700 }, { x: 1200, y: 900 }, B, 2, 'oval');
  assert.deepEqual([r.x, r.y, r.w, r.h], [0, 700, 1000, 100]);
});

await test('redact: hit testing finds handles first, then the topmost region', (assert) => {
  const a = { id: 1, x: 100, y: 100, w: 300, h: 200, shape: 'rect' };
  const b = { id: 2, x: 200, y: 150, w: 300, h: 200, shape: 'rect' };
  assert.deepEqual(pr.hitTest([a, b], null, { x: 250, y: 200 }, 10), { id: 2, handle: null });
  assert.deepEqual(pr.hitTest([a, b], 1, { x: 104, y: 97 }, 10), { id: 1, handle: 'nw' });
  assert.equal(pr.hitTest([a, b], null, { x: 900, y: 700 }, 10), null);
});

await test('redact: moving and resizing stay inside the photo', (assert) => {
  const r = { id: 1, x: 100, y: 100, w: 300, h: 200, shape: 'rect' };
  assert.deepEqual(pr.moved(r, 900, -500, B), { ...r, x: 700, y: 0 });
  const s = pr.resized(r, 'se', { x: 2000, y: 50 }, B, 20);
  assert.deepEqual([s.x, s.y, s.w, s.h], [100, 50, 900, 50]);
  const t = pr.resized(r, 'nw', { x: 399, y: 299 }, B, 20);
  assert.ok(t.w >= 20 && t.h >= 20, JSON.stringify(t));
});

await test('redact: effect size scales with the photo and has a floor', (assert) => {
  assert.equal(pr.effectSize('pixelate', 5, { w: 4000, h: 3000 }), 90);
  assert.equal(pr.effectSize('blur', 1, { w: 300, h: 200 }), 4);
  assert.ok(pr.effectSize('blur', 10, B) > pr.effectSize('blur', 2, B));
});

await test('redact: big photos are scaled under the canvas limit', (assert) => {
  assert.equal(pr.fitScale({ w: 4000, h: 3000 }), 1);
  const s = pr.fitScale({ w: 8064, h: 6048 });
  assert.ok(8064 * s * 6048 * s <= pr.MAX_PIXELS + 1);
});

await test('redact: saved names', (assert) => {
  assert.equal(pr.savedName('IMG_1234.HEIC', 'image/jpeg'), 'IMG_1234-redacted.jpg');
  assert.equal(pr.savedName('Screenshot 2026-12-13 at 9.41.00.png', 'image/png'), 'Screenshot 2026-12-13 at 9.41.00-redacted.png');
  assert.equal(pr.savedName('<script>.jpg', 'image/jpeg'), 'script-redacted.jpg');
});
