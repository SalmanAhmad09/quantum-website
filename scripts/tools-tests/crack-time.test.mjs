import * as ct from '../../src/lib/tools/crack-time.ts';

const base = { target: 'aes256', length: 12, charset: 95, words: 6, speed: 18, customLog: 18, stretch: false, rounds: 600000, quantum: false };
const time = (s) => ct.plain(ct.duration(ct.crack({ ...base, ...s }).logSec));

await test('crack-time: figures the page states in prose and in its table', (assert) => {
  assert.equal(time({}), '1.8 × 10⁵¹ years');
  assert.equal(time({ target: 'aes128' }), '5.4 × 10¹² years');
  assert.equal(time({ target: 'password', length: 8, speed: 12 }), '55 minutes');
  assert.equal(time({ target: 'password', length: 8, speed: 12, stretch: true }), '63 years');
  assert.equal(time({ target: 'password', length: 12, speed: 12 }), '8,600 years');
  assert.equal(time({ target: 'password', length: 16, charset: 26, speed: 12 }), '690 years');
  assert.equal(time({ target: 'passphrase', words: 6, speed: 12 }), '3,500 years');
  assert.equal(time({ target: 'aes256', speed: 12 }), '1.8 × 10⁵⁷ years');
  assert.equal(time({ target: 'pin4', speed: 9 }), 'Instantly');
});

await test('crack-time: PBKDF2 at 600,000 rounds makes a 4-digit PIN take about 3 seconds on a laptop', (assert) => {
  assert.equal(time({ target: 'pin4', speed: 9, stretch: true }), '3 seconds');
});

await test('crack-time: other round counts', (assert) => {
  assert.equal(time({ target: 'password', length: 8, speed: 12, stretch: true, rounds: 10_000_000 }), '1,100 years');
  assert.equal(time({ target: 'password', length: 8, speed: 12, stretch: true, rounds: 10_000 }), '1.1 years');
});

await test('crack-time: stretching never applies to random keys', (assert) => {
  assert.equal(time({ target: 'aes128', stretch: true }), time({ target: 'aes128' }));
});

await test('crack-time: verdicts', (assert) => {
  const v = (s) => ct.verdict(ct.crack({ ...base, ...s }).logSec);
  assert.equal(v({ target: 'pin4' }).title, 'Cracked instantly');
  assert.equal(v({ target: 'password', length: 8, speed: 12 }).level, 'critical');
  assert.equal(v({ target: 'password', length: 8, speed: 12, stretch: true }).level, 'warning');
  assert.equal(v({ target: 'password', length: 12, speed: 12 }).level, 'good');
  assert.equal(v({}).title, 'Outlasts the universe');
});

await test('crack-time: the meter runs from 0 to 1 and never goes backwards', (assert) => {
  let last = -1;
  for (let l = -20; l < 120; l += 0.25) {
    const p = ct.meterPos(l);
    assert.ok(p >= 0 && p <= 1, `position ${p} at ${l}`);
    assert.ok(p >= last, `went back at ${l}`);
    last = p;
  }
  assert.equal(ct.meterPos(ct.LOG_DAY), 0.2);
  assert.equal(ct.meterPos(ct.LOG_UNIVERSE), 0.8);
});

await test('crack-time: secret rows mark exactly one current row, sorted fastest first', (assert) => {
  for (const s of [{}, { target: 'password', length: 8 }, { target: 'password', length: 13, charset: 36 }, { target: 'passphrase', words: 9 }, { target: 'pin6' }]) {
    const rows = ct.secretRows({ ...base, ...s });
    assert.equal(rows.filter((r) => r.current).length, 1, JSON.stringify(s));
    for (let i = 1; i < rows.length; i++) assert.ok(rows[i].logSec >= rows[i - 1].logSec);
  }
});

await test('crack-time: attacker rows follow the chosen speed', (assert) => {
  const rows = ct.attackerRows({ ...base, speed: 12, quantum: true });
  assert.equal(rows.find((r) => r.current).name, 'A GPU rig');
  assert.ok(rows.at(-1).quantum);
  const custom = ct.attackerRows({ ...base, speed: 'custom', customLog: 20 });
  assert.equal(custom.filter((r) => r.current).length, 1);
  assert.equal(custom.at(-1).id, 'custom');
});

await test('crack-time: the length chart puts the current point on its own line', (assert) => {
  const c = ct.lengthChart({ ...base, target: 'password', length: 12, charset: 95, speed: 12 });
  const line = c.series.find((s) => s.id === 'all');
  const p = line.points.find((q) => q.x === 12);
  assert.ok(Math.abs(p.logSec - c.current.logSec) < 1e-9);
  assert.equal(c.current.series, 'all');
  const long = ct.lengthChart({ ...base, target: 'password', length: 50 });
  assert.equal(long.xs.at(-1), 56);
  const key = ct.lengthChart(base);
  assert.equal(key.current.x, 256);
  assert.ok(key.marks.some((m) => m.name.startsWith('DES')));
});

await test('crack-time: time ticks and label fitting', (assert) => {
  const ticks = ct.timeTicks(-3, ct.LOG_UNIVERSE + 45);
  assert.ok(ticks.some((t) => t.label === 'Age of the universe'));
  assert.ok(ticks.some((t) => t.label.includes('× universe')));
  const fit = ct.fitTicks(ticks, (t) => t.logSec * 10, () => 60, 4);
  for (let i = 1; i < fit.length; i++) assert.ok(fit[i].logSec * 10 - fit[i - 1].logSec * 10 >= 64);
  assert.ok(fit.some((t) => t.label === 'Age of the universe'));
});

await test('crack-time: progress and percentages', (assert) => {
  const p = ct.progress(4, 9, 1);
  assert.ok(p.done);
  const q = ct.progress(256 * Math.log10(2), 18, 10);
  assert.ok(!q.done);
  assert.equal(ct.plain(ct.percent(q.logFraction)), '8.6 × 10⁻⁵⁷%');
  assert.equal(ct.plain(ct.percent(Math.log10(0.37))), '37%');
  assert.equal(ct.plain(ct.percent(Math.log10(0.0000421))), '0.0042%');
  assert.equal(ct.plain(ct.percent(0)), '100%');
});

await test('crack-time: parseRate', (assert) => {
  assert.equal(ct.parseRate('10^20'), 20);
  assert.equal(ct.parseRate('1,000,000'), 6);
  assert.ok(Math.abs(ct.parseRate('2e12') - Math.log10(2e12)) < 1e-12);
  assert.equal(ct.parseRate('5 billion'), Math.log10(5) + 9);
  assert.equal(ct.parseRate('fast'), null);
});

await test('crack-time: shortTime keeps sub-second values apart', (assert) => {
  assert.equal(ct.shortTime(-5), '10 microseconds');
  assert.equal(ct.shortTime(Math.log10(55 * 60)), '55 minutes');
});

await test('crack-time: ticks far past the universe stay inside the range', (assert) => {
  const lo = ct.LOG_UNIVERSE + 40, hi = ct.LOG_UNIVERSE + 52;
  const ticks = ct.timeTicks(lo, hi);
  assert.ok(ticks.length >= 2);
  for (const t of ticks) assert.ok(t.logSec >= lo - 1e-9 && t.logSec <= hi + 1e-9, t.label);
});
