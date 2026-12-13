/**
 * Maths for the encryption crack-time calculator (src/components/tools/CrackTime.astro).
 *
 * Pure functions, no DOM, so `npm run test:tools` can check them in Node. Everything is done in log10
 * space (exact counts in BigInt), so 2²⁵⁶ or 95⁶⁴ never overflow.
 *
 * Model: an attacker who knows the format of the secret tries every possibility at a fixed rate and finds
 * the right one halfway through on average. Key stretching divides the rate by the number of rounds.
 * Grover's algorithm needs about √N steps, each counted as fast as one ordinary guess (which flatters it).
 */

export type Tok = string | { sup: string } | { unit: string };
export interface Rich { toks: Tok[]; say: string }
export type Kind = 'instant' | 'short' | 'years' | 'sci';
export interface Dur extends Rich { kind: Kind }
export type Target = 'aes128' | 'aes256' | 'pin4' | 'pin6' | 'password' | 'passphrase';
export interface State {
  target: Target;
  length: number;
  /** Size of the password's character set (sum of the ticked sets). */
  charset: number;
  words: number;
  /** log10 of a preset's guesses a second, or 'custom'. */
  speed: number | 'custom';
  customLog: number;
  stretch: boolean;
  /** Key-stretching rounds (PBKDF2 iterations) when `stretch` is on. */
  rounds: number;
  quantum: boolean;
}

export const LOG2 = Math.log10(2);
export const LOG_MINUTE = Math.log10(60);
export const LOG_HOUR = Math.log10(3600);
export const LOG_DAY = Math.log10(86400);
export const LOG_YEAR = Math.log10(365.25 * 86400);
export const LOG_UNIVERSE_YEARS = Math.log10(13.8e9);
/** The age of the universe, in seconds (log10). */
export const LOG_UNIVERSE = LOG_YEAR + LOG_UNIVERSE_YEARS;
export const DEFAULT_ROUNDS = 600_000;
export const ROUND_CHOICES = [10_000, 100_000, 600_000, 1_000_000, 10_000_000];
export const DICEWARE_WORDS = 7776;
/** Custom speeds outside this range (log10 of guesses a second) are refused. */
export const RATE_MIN = -12;
export const RATE_MAX = 60;

export const SPEEDS = [
  { exp: 9, name: 'One laptop', short: 'Laptop', say: '1 billion' },
  { exp: 12, name: 'A GPU rig', short: 'GPU rig', say: '1 trillion' },
  { exp: 15, name: 'A large botnet', short: 'Botnet', say: '1 quadrillion' },
  { exp: 18, name: 'Every computer on Earth, generously', short: 'Every computer', say: '1 quintillion' },
];

const NB = ' ';
const TIMES = `${NB}×${NB}`;
const f2 = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 2 });
const f3 = new Intl.NumberFormat('en-US', { maximumSignificantDigits: 3 });
const fInt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const UNITS: [number, string, string, number][] = [
  [1, 'second', 'seconds', 60],
  [60, 'minute', 'minutes', 60],
  [3600, 'hour', 'hours', 24],
  [86400, 'day', 'days', 365],
];
const TINY: [number, string][] = [[-3, 'millisecond'], [-6, 'microsecond'], [-9, 'nanosecond']];

const sig = (x: number, d: number) => Number(x.toPrecision(d));
export const text = (s: string): Rich => ({ toks: [s], say: s });
const supText = (e: number) => (e < 0 ? `−${-e}` : String(e));
const supSay = (e: number) => (e < 0 ? `minus ${-e}` : String(e));
const flat = (toks: Tok[]): Tok[] => toks.map((t) => (typeof t === 'object' && 'unit' in t ? NB + t.unit : t));

const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '−': '⁻', '-': '⁻' };
/** 51 → "⁵¹": for SVG labels, where <sup> isn't available. */
export const sup = (s: string | number) => String(s).replace(/./g, (c) => SUP[c] ?? c);
/** A Rich value as one plain string with Unicode superscripts. */
export const plain = (r: Rich) => r.toks.map((t) => (typeof t === 'string' ? t : 'sup' in t ? sup(t.sup) : NB + t.unit)).join('');

/** m × 10^e with d significant figures, from a log10 value. */
export function sci(log: number, d: number): Rich {
  let e = Math.floor(log);
  let m = sig(10 ** (log - e), d);
  if (m >= 10) { m = sig(m / 10, d); e += 1; }
  return { toks: [`${m}${TIMES}10`, { sup: supText(e) }], say: `${m} times 10 to the power of ${supSay(e)}` };
}

/** base^power, exactly below 10¹³, otherwise to three significant figures from the exact digits. */
export function possibilities(base: number, power: number): Rich {
  const b = fInt.format(base);
  const head: Tok[] = [b, { sup: String(power) }];
  const said = `${b} to the power of ${power}`;
  const digits = (BigInt(base) ** BigInt(power)).toString();
  if (digits.length <= 13) {
    const v = fInt.format(Number(digits));
    return { toks: [...head, ` = ${v}`], say: `${said}, ${v}` };
  }
  let lead = Math.round(Number(digits.slice(0, 4)) / 10);
  let e = digits.length - 1;
  if (lead >= 1000) { lead = 100; e += 1; }
  const m = lead / 100;
  return { toks: [...head, ` ≈ ${m}${TIMES}10`, { sup: String(e) }], say: `${said}, about ${m} times 10 to the power of ${e}` };
}

export function bits(power: number, base: number): Rich {
  const b = power * Math.log2(base);
  if (Math.abs(b - Math.round(b)) < 1e-9) return text(`${Math.round(b)} bits`);
  return { toks: [`≈ ${b.toFixed(1)} bits`], say: `about ${b.toFixed(1)} bits` };
}

/** A count (average guesses, Grover steps): plain below a million, m × 10^e above. */
export function count(log: number): Rich {
  return log < 6 ? text(f3.format(10 ** log)) : sci(log, 2);
}

/** Guesses a second. Exact powers of ten stay as 10ⁿ. */
export function rate(log: number): Rich {
  const n = Math.round(log);
  if (Math.abs(log - n) < 1e-9) {
    if (n >= 0 && n <= 5) return text(fInt.format(10 ** n));
    return { toks: ['10', { sup: supText(n) }], say: `10 to the power of ${supSay(n)}` };
  }
  if (log >= 6 || log < -3) return sci(log, 3);
  const v = 10 ** log;
  return text(v >= 1000 ? fInt.format(v) : f3.format(v));
}

/** Seconds (as log10) → "Instantly", "3 seconds", "8,600 years" or "1.8 × 10⁵¹ years". */
export function duration(logSec: number): Dur {
  if (logSec < 0) return { toks: ['Instantly'], say: 'Instantly', kind: 'instant' };
  if (logSec < LOG_YEAR) {
    const t = 10 ** logSec;
    for (const [secs, one, many, next] of UNITS) {
      // Reaching a bigger unit means the smaller one rounded up to it, so 59.6 seconds is "1 minute", not "0.99 minutes".
      const v = Math.max(1, sig(t / secs, 2));
      if (v < next) {
        const u = v === 1 ? one : many;
        return { toks: [f2.format(v), { unit: u }], say: `${f2.format(v)} ${u}`, kind: 'short' };
      }
    }
  }
  const ly = logSec - LOG_YEAR;
  if (ly < 6) {
    const v = Math.max(1, sig(10 ** ly, 2));
    if (v < 1e6) {
      const u = v === 1 ? 'year' : 'years';
      return { toks: [f2.format(v), { unit: u }], say: `${f2.format(v)} ${u}`, kind: 'years' };
    }
  }
  const n = sci(ly, 2);
  return { toks: [...n.toks, { unit: 'years' }], say: `${n.say} years`, kind: 'sci' };
}

/** How far under a second. */
export function subSecond(logSec: number): Rich {
  for (let i = 0; i < TINY.length; i++) {
    const [p, name] = TINY[i];
    if (logSec < p) continue;
    const v = sig(10 ** (logSec - p), 2);
    if (v >= 1000) return text(i === 0 ? 'just under a second' : `about 1 ${TINY[i - 1][1]}`);
    return text(`about ${f2.format(v)} ${name}${v === 1 ? '' : 's'}`);
  }
  return text('less than a billionth of a second');
}

/** A short time for chart labels: "Instantly" becomes "4 microseconds", so close values stay apart. */
export function shortTime(logSec: number): string {
  if (logSec < 0) {
    const s = subSecond(logSec).say.replace(/^about /, '');
    return s === 'less than a billionth of a second' ? '< 1 nanosecond' : s === 'just under a second' ? '< 1 second' : s;
  }
  return plain(duration(logSec));
}

/** Years (as log10) against the age of the universe, 13.8 billion years. */
export function universe(ly: number): Rich {
  const r = ly - LOG_UNIVERSE_YEARS;
  const tail = ' times the age of the universe';
  if (r >= 6) {
    let e = Math.floor(r);
    let m = Math.round(10 ** (r - e));
    if (m >= 10) { m = 1; e += 1; }
    return m === 1
      ? { toks: ['about 10', { sup: String(e) }, tail], say: `about 10 to the power of ${e}${tail}` }
      : { toks: [`about ${m}${TIMES}10`, { sup: String(e) }, tail], say: `about ${m} times 10 to the power of ${e}${tail}` };
  }
  const x = 10 ** r;
  if (x >= 1.5) return text(`about ${f2.format(x)}${tail}`);
  if (x > 1 / 1.5) return text('about the age of the universe');
  if (x >= 0.1) return text(`about ${f2.format(x * 100)}% of the age of the universe`);
  const parts = f2.format(1 / x);
  return { toks: [`about 1/${parts} of the age of the universe`], say: `about one ${parts}th of the age of the universe` };
}

/** The line under a time: a sub-second figure, the worst case, or the universe comparison. */
export function context(d: Dur, logSec: number, quantum: boolean): Rich {
  if (d.kind === 'instant') return subSecond(logSec);
  if (d.kind === 'sci') return universe(logSec - LOG_YEAR);
  if (quantum) return text('on a quantum computer that doesn’t exist yet');
  const worst = duration(logSec + LOG2);
  return { toks: ['or up to ', ...flat(worst.toks), ' if it’s the last one tried'], say: `or up to ${worst.say} if it’s the last one tried` };
}

export function searchSpace(s: Pick<State, 'target' | 'charset' | 'length' | 'words'>): { base: number; power: number } {
  switch (s.target) {
    case 'aes128': return { base: 2, power: 128 };
    case 'aes256': return { base: 2, power: 256 };
    case 'pin4': return { base: 10, power: 4 };
    case 'pin6': return { base: 10, power: 6 };
    case 'password': return { base: s.charset, power: s.length };
    case 'passphrase': return { base: DICEWARE_WORDS, power: s.words };
  }
}

export const isKey = (t: Target) => t === 'aes128' || t === 'aes256';

/** log10 of the guesses a second the attacker manages against this target. */
export function effectiveRate(s: State, target: Target = s.target): number {
  const base = s.speed === 'custom' ? s.customLog : s.speed;
  return base - (s.stretch && !isKey(target) ? Math.log10(s.rounds) : 0);
}

/** Expected time = half the possibilities ÷ guesses a second; Grover needs about √N steps. */
export function crack(s: State) {
  const { base, power } = searchSpace(s);
  const key = isKey(s.target);
  const stretched = s.stretch && !key;
  const logN = power * Math.log10(base);
  const logRate = effectiveRate(s);
  return {
    base, power, isKey: key, stretched, logN, logRate,
    logAvg: logN - LOG2,
    logSec: logN - LOG2 - logRate,
    logSteps: logN / 2,
    logQSec: logN / 2 - logRate,
  };
}

/** "250000", "2e12", "10^20", "2×10^12", "5 billion" → log10, or null. */
export function parseRate(raw: string): number | null {
  const s = raw.toLowerCase().replace(/[\s,_]/g, '').replace(/(guesses)?(\/s|\/sec|persecond|asecond)$/, '');
  const words: Record<string, number> = { thousand: 3, million: 6, billion: 9, trillion: 12, quadrillion: 15, quintillion: 18 };
  let m: RegExpMatchArray | null;
  let log: number | null = null;
  if ((m = s.match(/^(\d*\.?\d+)(?:e([+-]?\d+))?$/))) log = Math.log10(Number(m[1])) + Number(m[2] ?? 0);
  else if ((m = s.match(/^(?:(\d*\.?\d+)[x×*])?10(?:\^|\*\*)([+-]?\d+(?:\.\d+)?)$/))) log = Math.log10(Number(m[1] ?? 1)) + Number(m[2]);
  else if ((m = s.match(/^(\d*\.?\d+)(thousand|million|billion|trillion|quadrillion|quintillion)$/))) log = Math.log10(Number(m[1])) + words[m[2]];
  return log !== null && Number.isFinite(log) ? log : null;
}

// ---------------------------------------------------------------------------------------------------------
// The verdict and the meter: one plain-language answer, and where it sits between "instantly" and "never".

export type Level = 'critical' | 'serious' | 'warning' | 'good';
export interface Verdict { level: Level; title: string; detail: string }

export function verdict(logSec: number): Verdict {
  if (logSec < 0) return { level: 'critical', title: 'Cracked instantly', detail: 'Found in under a second.' };
  if (logSec < LOG_DAY) return { level: 'critical', title: 'Cracked within a day', detail: 'Found before tomorrow.' };
  if (logSec < LOG_YEAR) return { level: 'serious', title: 'Cracked within a year', detail: 'A patient attacker gets there.' };
  if (logSec < LOG_YEAR + 2) return { level: 'warning', title: 'Could fall within a lifetime', detail: 'Faster computers will shorten this.' };
  if (logSec < LOG_UNIVERSE) return { level: 'good', title: 'Holds for longer than a lifetime', detail: 'Out of reach of brute force.' };
  return { level: 'good', title: 'Outlasts the universe', detail: 'Brute force is hopeless.' };
}

/**
 * The meter's five equal zones, so each stays readable however wide the numbers spread:
 * under a day, under a year, under 100 years, under the age of the universe, and beyond it.
 * Inside a zone the marker moves on a log scale.
 */
export const METER_EDGES = [-3, LOG_DAY, LOG_YEAR, LOG_YEAR + 2, LOG_UNIVERSE, LOG_UNIVERSE + 60];
export const METER_LABELS = ['1 day', '1 year', '100 years', 'Age of the universe'];
export const METER_SHORT = ['1 day', '1 year', '100 yrs', 'Universe'];

export function meterPos(logSec: number): number {
  const e = METER_EDGES;
  if (logSec <= e[0]) return 0;
  for (let i = 0; i < e.length - 1; i++) {
    if (logSec < e[i + 1]) return (i + (logSec - e[i]) / (e[i + 1] - e[i])) / (e.length - 1);
  }
  return 1;
}

// ---------------------------------------------------------------------------------------------------------
// Chart helpers.

/** Named moments for the time axes, as log10 seconds. Lower `rank` wins when labels would collide. */
export const LANDMARKS: { logSec: number; name: string; rank: number }[] = [
  { logSec: -9, name: '1 nanosecond', rank: 3 },
  { logSec: -6, name: '1 microsecond', rank: 3 },
  { logSec: -3, name: '1 millisecond', rank: 3 },
  { logSec: 0, name: '1 second', rank: 1 },
  { logSec: LOG_MINUTE, name: '1 minute', rank: 4 },
  { logSec: LOG_HOUR, name: '1 hour', rank: 2 },
  { logSec: LOG_DAY, name: '1 day', rank: 1 },
  { logSec: LOG_YEAR, name: '1 year', rank: 1 },
  { logSec: LOG_YEAR + 2, name: '100 years', rank: 2 },
  { logSec: LOG_YEAR + Math.log10(5000), name: 'All of recorded history', rank: 3 },
  { logSec: LOG_YEAR + Math.log10(66e6), name: 'Since the dinosaurs', rank: 3 },
  { logSec: LOG_UNIVERSE, name: 'Age of the universe', rank: 0 },
];

export interface Tick { logSec: number; label: string; rank: number }

/** Ticks for a time axis from lo to hi (log10 seconds): the landmarks inside it, then universes beyond. */
export function timeTicks(lo: number, hi: number): Tick[] {
  const ticks: Tick[] = LANDMARKS.filter((l) => l.logSec >= lo - 1e-9 && l.logSec <= hi + 1e-9).map((l) => ({ logSec: l.logSec, label: l.name, rank: l.rank }));
  // Past the age of the universe, count in universes: 10¹⁰ × universe, 10²⁰ × universe...
  const from = Math.max(lo, LOG_UNIVERSE);
  const span = hi - from;
  if (hi - LOG_UNIVERSE > 1) {
    const step = [1, 3, 6, 10, 20, 50, 100].find((s) => span / s <= 5) ?? 100;
    for (let k = step; LOG_UNIVERSE + k <= hi + 1e-9; k += step) {
      if (LOG_UNIVERSE + k < lo - 1e-9) continue;
      ticks.push({ logSec: LOG_UNIVERSE + k, label: `${timesWord(k)} × universe`, rank: 1 });
    }
  }
  return ticks;
}

const TIMES_WORDS: Record<number, string> = { 1: '10', 2: '100', 3: '1,000', 6: '1 million', 9: '1 billion', 12: '1 trillion' };
/** 10^k as people say it: "1 million" for 10⁶, then "10¹⁵" past a trillion. */
export const timesWord = (k: number) => TIMES_WORDS[k] ?? `10${sup(k)}`;

/** Keeps the ticks whose labels fit: higher-ranked first, none closer than `minGap` (in the same units as `px`). */
export function fitTicks<T extends Tick>(ticks: T[], px: (t: T) => number, width: (t: T) => number, minGap: number): T[] {
  const kept: T[] = [];
  for (const t of [...ticks].sort((a, b) => a.rank - b.rank || a.logSec - b.logSec)) {
    const a = px(t), wa = width(t) / 2;
    if (kept.every((k) => Math.abs(px(k) - a) >= wa + width(k) / 2 + minGap)) kept.push(t);
  }
  return kept.sort((a, b) => a.logSec - b.logSec);
}

export interface Point { x: number; logSec: number }
export interface Series { id: string; name: string; points: Point[] }
export interface LengthChart {
  /** What the x axis counts. */
  xName: string;
  unit: (x: number) => string;
  xs: number[];
  series: Series[];
  current: { x: number; logSec: number; name: string; series?: string };
  /** Extra labelled points, such as DES on the key-size line. */
  marks: { x: number; logSec: number; name: string }[];
}

const expected = (logN: number, logRate: number) => logN - LOG2 - logRate;
const range = (a: number, b: number, step = 1) => Array.from({ length: Math.floor((b - a) / step) + 1 }, (_, i) => a + i * step);

export const CHARSETS = [
  { id: 'digits', size: 10, name: 'Digits only', short: 'digits only' },
  { id: 'lower', size: 26, name: 'Lowercase', short: 'lowercase' },
  { id: 'letters', size: 52, name: 'Upper and lowercase', short: 'letters' },
  { id: 'all', size: 95, name: 'All 95 characters', short: 'all 95' },
];

/** "12 characters, all 95" or "12 characters, set of 36". */
export function passwordName(length: number, charset: number): string {
  const c = CHARSETS.find((x) => x.size === charset);
  return `${length} characters, ${c ? c.short : `set of ${charset}`}`;
}

/** Time against length for the current kind of secret, at the current attack speed. */
export function lengthChart(s: State): LengthChart {
  const r = crack(s);
  const lr = r.logRate;
  if (s.target === 'password') {
    const max = s.length > 32 ? Math.min(64, Math.ceil(s.length / 8) * 8) : 32;
    const xs = range(4, max);
    const series = CHARSETS.map((c) => ({ id: c.id, name: c.name, points: xs.map((x) => ({ x, logSec: expected(x * Math.log10(c.size), lr) })) }));
    const match = CHARSETS.find((c) => c.size === s.charset);
    return {
      xName: 'Length (characters)', unit: (x) => `${x} characters`, xs, series, marks: [],
      current: { x: s.length, logSec: r.logSec, name: `Yours: ${passwordName(s.length, s.charset)}`, series: match?.id },
    };
  }
  if (s.target === 'passphrase') {
    const xs = range(3, 10);
    return {
      xName: 'Length (words)', unit: (x) => `${x} words`, xs, marks: [],
      series: [{ id: 'words', name: 'Diceware words', points: xs.map((x) => ({ x, logSec: expected(x * Math.log10(DICEWARE_WORDS), lr) })) }],
      current: { x: s.words, logSec: r.logSec, name: `Yours: ${s.words} words`, series: 'words' },
    };
  }
  if (s.target === 'pin4' || s.target === 'pin6') {
    const xs = range(4, 12);
    const d = s.target === 'pin4' ? 4 : 6;
    return {
      xName: 'Length (digits)', unit: (x) => `${x} digits`, xs, marks: [],
      series: [{ id: 'digits', name: 'Digits', points: xs.map((x) => ({ x, logSec: expected(x, lr) })) }],
      current: { x: d, logSec: r.logSec, name: `Yours: ${d} digits`, series: 'digits' },
    };
  }
  const xs = range(32, 256, 8);
  const at = (b: number) => expected(b * LOG2, lr);
  const b = s.target === 'aes128' ? 128 : 256;
  return {
    xName: 'Key size (bits)', unit: (x) => `${x}-bit key`, xs,
    series: [{ id: 'bits', name: 'Random key', points: xs.map((x) => ({ x, logSec: at(x) })) }],
    marks: [{ x: 56, logSec: at(56), name: 'DES, 56-bit' }, ...(b === 256 ? [{ x: 128, logSec: at(128), name: 'AES-128' }] : [{ x: 256, logSec: at(256), name: 'AES-256' }])],
    current: { x: b, logSec: at(b), name: `Yours: AES-${b}`, series: 'bits' },
  };
}

export interface Row { id: string; name: string; logSec: number; current: boolean; quantum?: boolean }

/** The current secret against every attacker speed (and a quantum one, if it's on). */
export function attackerRows(s: State): Row[] {
  const { base, power } = searchSpace(s);
  const logN = power * Math.log10(base);
  const stretch = s.stretch && !isKey(s.target) ? Math.log10(s.rounds) : 0;
  const rows: Row[] = SPEEDS.map((p) => ({ id: `s${p.exp}`, name: p.name, logSec: expected(logN, p.exp - stretch), current: s.speed === p.exp }));
  if (s.speed === 'custom') rows.push({ id: 'custom', name: `Custom: ${plain(rate(s.customLog))}/s`, logSec: expected(logN, s.customLog - stretch), current: true });
  if (s.quantum) rows.push({ id: 'quantum', name: 'Quantum computer (in theory)', logSec: logN / 2 - (effectiveRate(s)), current: false, quantum: true });
  return rows;
}

/** Common secrets at the current attack speed, plus the visitor's own if it isn't one of them. */
export function secretRows(s: State): Row[] {
  const presets: { id: string; name: string; target: Target; charset?: number; length?: number; words?: number }[] = [
    { id: 'pin4', name: '4-digit PIN', target: 'pin4' },
    { id: 'pin6', name: '6-digit PIN', target: 'pin6' },
    { id: 'pw8', name: '8 random characters', target: 'password', charset: 95, length: 8 },
    { id: 'lower16', name: '16 random lowercase letters', target: 'password', charset: 26, length: 16 },
    { id: 'words6', name: '6 random words', target: 'passphrase', words: 6 },
    { id: 'pw12', name: '12 random characters', target: 'password', charset: 95, length: 12 },
    { id: 'aes128', name: 'AES-128 key', target: 'aes128' },
    { id: 'aes256', name: 'AES-256 key', target: 'aes256' },
  ];
  const same = (p: (typeof presets)[number]) =>
    p.target === s.target && (p.target !== 'password' || (p.charset === s.charset && p.length === s.length)) && (p.target !== 'passphrase' || p.words === s.words);
  const rows: Row[] = presets.map((p) => {
    const st: State = { ...s, target: p.target, charset: p.charset ?? s.charset, length: p.length ?? s.length, words: p.words ?? s.words };
    return { id: p.id, name: p.name, logSec: crack(st).logSec, current: same(p) };
  });
  if (!rows.some((r) => r.current)) {
    const name = s.target === 'password' ? `Yours: ${passwordName(s.length, s.charset)}` : `Yours: ${s.words} random words`;
    rows.push({ id: 'yours', name, logSec: crack(s).logSec, current: true });
  }
  return rows.sort((a, b) => a.logSec - b.logSec);
}

// ---------------------------------------------------------------------------------------------------------
// The live race: how much of the search an attacker would have covered since the settings last changed.

export interface Progress { done: boolean; logFraction: number; logTried: number }

export function progress(logN: number, logRate: number, elapsedSec: number): Progress {
  const logTried = logRate + Math.log10(Math.max(elapsedSec, 1e-6));
  const logFraction = Math.min(0, logTried - logN);
  return { done: logTried >= logN, logFraction, logTried };
}

/** A share of the search as a readable percentage: "37%", "0.0042%" or "3.1 × 10⁻⁴⁹%". */
export function percent(logFraction: number): Rich {
  const logPct = logFraction + 2;
  if (logPct >= 2) return text('100%');
  if (logPct >= 0) return text(`${f2.format(sig(10 ** logPct, 2))}%`);
  if (logPct >= -4) {
    const v = 10 ** logPct;
    const decimals = Math.min(6, 1 - Math.floor(logPct));
    return text(`${v.toFixed(decimals).replace(/0+$/, '')}%`);
  }
  const n = sci(logPct, 2);
  return { toks: [...n.toks, '%'], say: `${n.say} percent` };
}
