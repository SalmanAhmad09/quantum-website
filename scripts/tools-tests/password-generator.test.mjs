import * as pg from '../../src/lib/tools/password-generator.ts';
import { EFF_WORDS } from '../../src/lib/tools/eff-wordlist.ts';

/** A seeded, deterministic source for repeatable tests (mulberry32). */
function seeded(seed) {
  let a = seed >>> 0;
  return (n) => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return Math.floor((((t ^ (t >>> 14)) >>> 0) / 4294967296) * n);
  };
}

await test('generator: secureRandom stays in range and covers it evenly', (assert) => {
  const counts = new Array(7).fill(0);
  for (let i = 0; i < 70000; i++) counts[pg.secureRandom(7)]++;
  for (const c of counts) assert.ok(c > 9300 && c < 10700, `count ${c}`);
  assert.throws(() => pg.secureRandom(0));
});

await test('generator: passwords have the length and every chosen set', (assert) => {
  const r = seeded(1);
  for (let i = 0; i < 300; i++) {
    const o = { length: 4 + (i % 30), sets: ['lower', 'upper', 'digits', 'symbols'], noLookalikes: i % 2 === 0 };
    const p = pg.password(o, r);
    assert.equal(p.length, o.length);
    for (const g of pg.alphabets(o)) assert.ok([...p].some((c) => g.includes(c)), `${p} misses a set`);
    if (o.noLookalikes) assert.ok(![...p].some((c) => pg.LOOKALIKES.includes(c)), p);
  }
});

await test('generator: password space matches brute force on a small case', (assert) => {
  const o = { length: 3, sets: ['digits', 'symbols'], noLookalikes: false };
  const [a, b] = pg.alphabets(o);
  const all = a + b;
  let n = 0;
  for (const x of all) for (const y of all) for (const z of all) {
    const s = x + y + z;
    if ([...s].some((c) => a.includes(c)) && [...s].some((c) => b.includes(c))) n++;
  }
  assert.equal(pg.passwordSpace(o), BigInt(n));
});

await test('generator: password bits for the default 16 characters, all sets', (assert) => {
  const bits = pg.passwordBits({ length: 16, sets: ['lower', 'upper', 'digits', 'symbols'], noLookalikes: false });
  // 87 characters: 16 × log2(87) = 103.1 bits, a little less once every set must appear.
  assert.ok(bits > 102.5 && bits < 103.1, String(bits));
});

await test('generator: passphrases', (assert) => {
  assert.equal(EFF_WORDS.length, 7776);
  assert.equal(new Set(EFF_WORDS).size, 7776);
  const r = seeded(2);
  const p = pg.passphrase({ words: 6, separator: ' ', capitalize: true, number: true }, EFF_WORDS, r);
  const parts = p.split(' ');
  assert.equal(parts.length, 6);
  assert.equal(parts.filter((w) => /\d$/.test(w)).length, 1);
  for (const w of parts) assert.ok(/^[A-Z]/.test(w), w);
  assert.ok(Math.abs(pg.passphraseBits({ words: 6, separator: '-', capitalize: false, number: false }, 7776) - 77.55) < 0.01);
});

await test('generator: weak PINs', (assert) => {
  for (const p of ['1234', '1111', '0000', '1212', '1987', '2024', '4321', '8901', '123123', '121212', '654321', '999999']) assert.ok(pg.isWeakPin(p), p);
  for (const p of ['8302', '5719', '284613', '730195']) assert.ok(!pg.isWeakPin(p), p);
  const r = seeded(3);
  for (let i = 0; i < 2000; i++) {
    const p = pg.pin(4, true, r);
    assert.equal(p.length, 4);
    assert.ok(!pg.isWeakPin(p));
  }
  assert.ok(pg.pinSpace(4, true) < 10000 && pg.pinSpace(4, true) > 9600);
  assert.equal(pg.pinSpace(8, true), 1e8);
});

await test('generator: runs split letters, digits and symbols', (assert) => {
  assert.deepEqual(pg.runs('ab12$c').map((r) => r.kind), ['letter', 'digit', 'symbol', 'letter']);
});
