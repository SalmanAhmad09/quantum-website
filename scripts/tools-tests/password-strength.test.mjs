import { zxcvbn as z, fuzzy } from '../../src/lib/tools/zxcvbn-load.ts';
import * as ps from '../../src/lib/tools/password-strength.ts';
import * as ct from '../../src/lib/tools/crack-time.ts';

// The same trimmed lists the page ships (src/lib/tools/zxcvbn-lists.json).
const a = (p) => ps.analyse(z.check(p), (t) => z.check(t), fuzzy);
const time = (p, rate = 12) => ct.shortTime(ps.crackLogSec(a(p).log10Guesses, rate));

await test('strength: common passwords fall instantly', (assert) => {
  for (const p of ['password1', '123456', 'qwerty', 'iloveyou']) {
    const r = a(p);
    assert.ok(r.parts.some((x) => x.kind === 'common' || x.kind === 'keyboard' || x.kind === 'sequence'), p);
    assert.ok(ps.crackLogSec(r.log10Guesses, 12) < 0, p);
  }
});

await test('strength: a random 12-character password matches the crack-time calculator', (assert) => {
  const r = a('x7#Kp2!mQz9w');
  assert.deepEqual(r.parts.map((p) => p.kind), ['random']);
  const calc = ct.crack({ target: 'password', length: 12, charset: 95, words: 6, speed: 12, customLog: 12, stretch: false, rounds: 600000, quantum: false });
  assert.ok(Math.abs(ps.crackLogSec(r.log10Guesses, 12) - calc.logSec) < 1e-9);
});

await test('strength: patterns are named', (assert) => {
  const kinds = (p) => a(p).parts.map((x) => x.kind);
  assert.ok(kinds('Summer1987').includes('year'), JSON.stringify(kinds('Summer1987')));
  assert.ok(kinds('qwertyuiop').includes('keyboard') || kinds('qwertyuiop').includes('common'));
  assert.ok(kinds('aaaaaaaa').includes('repeat') || kinds('aaaaaaaa').includes('common'));
  assert.ok(kinds('correcthorsebatterystaple').every((k) => k === 'word' || k === 'name'));
});

await test('strength: a word-built password is weaker than random characters of the same length', (assert) => {
  assert.ok(a('Mustardrocket!').log10Guesses < a('q8#Vw!2mZp9xL$').log10Guesses);
});

await test('strength: checks', (assert) => {
  const c = Object.fromEntries(ps.checks(a('Summer1987')).map((x) => [x.id, x.ok]));
  assert.equal(c.length, false);
  assert.equal(c.dates, false);
  const d = Object.fromEntries(ps.checks(a('q8#Vw!2mZp9xL$kT')).map((x) => [x.id, x.ok]));
  assert.ok(Object.values(d).every(Boolean), JSON.stringify(d));
});

await test('strength: a year hiding in a random-looking chunk is found', (assert) => {
  const r = a('Summer1987!');
  assert.ok(r.parts.some((p) => p.kind === 'year' && p.token === '1987'), JSON.stringify(r.parts));
  assert.ok(ps.crackLogSec(r.log10Guesses, 12) < 0);
});

await test('strength: Tr0ub4dor&3 is weak, as xkcd said', (assert) => {
  const r = a('Tr0ub4dor&3');
  assert.ok(r.parts.some((p) => p.kind !== 'random'), JSON.stringify(r.parts));
  assert.equal(r.parts.map((p) => p.token).join(''), 'Tr0ub4dor&3', 'parts keep the original characters');
  assert.ok(ps.crackLogSec(r.log10Guesses, 12) < 3600, time('Tr0ub4dor&3'));
});

await test('strength: words between spaces are words', (assert) => {
  const r = a('correct horse battery staple');
  assert.ok(r.parts.filter((p) => p.kind === 'word' || p.kind === 'name').length >= 4, JSON.stringify(r.parts));
  assert.ok(!r.parts.some((p) => p.kind === 'random' && /[a-z]{3}/.test(p.token)), JSON.stringify(r.parts));
});

await test('strength: short fragments never become words', (assert) => {
  const r = a('h7Gq9!');
  assert.deepEqual(r.parts.map((p) => p.kind), ['random']);
});

await test('strength: empty input', (assert) => {
  assert.equal(ps.analyse(z.check('')).length, 0);
});

await test('strength: SHA-1 and range parsing (the HIBP API documentation example)', async (assert) => {
  assert.equal(await ps.sha1Hex('password'), '5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8');
  const body = '1E2AAA439972480CEC7F16C795BBB429372:1\r\n1E4C9B93F3F0682250B6CF8331B7EE68FD8:3861493\r\n1E4C9B93F3F0682250B6CF8331B7EE68FD9:0';
  assert.equal(ps.countInRange(body, '1E4C9B93F3F0682250B6CF8331B7EE68FD8'), 3861493);
  assert.equal(ps.countInRange(body, '1E4C9B93F3F0682250B6CF8331B7EE68FD9'), 0);
  assert.equal(ps.countInRange(body, 'FFFFF'), 0);
});
