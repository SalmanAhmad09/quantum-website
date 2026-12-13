/**
 * Logic for the password, passphrase and PIN generator (src/components/tools/PasswordGenerator.astro).
 *
 * Pure functions that take a random source, so `npm run test:tools` can check them with a seeded one. In the
 * browser the source is `secureRandom`, built on crypto.getRandomValues with rejection sampling, so every
 * character, word and digit is equally likely (no modulo bias).
 *
 * Strength is reported as the exact size of the space the result was drawn from, in bits. A rule like
 * "include at least one digit" or "skip 1234" shrinks that space, and the counts below account for it.
 */

/** A uniform random integer in [0, n). */
export type Rand = (n: number) => number;

/** crypto.getRandomValues with rejection sampling: uniform for any n up to 2³². */
export function secureRandom(n: number): number {
  if (!Number.isInteger(n) || n < 1 || n > 2 ** 32) throw new RangeError(`bad range ${n}`);
  const limit = 2 ** 32 - (2 ** 32 % n);
  const buf = new Uint32Array(1);
  for (;;) {
    crypto.getRandomValues(buf);
    if (buf[0] < limit) return buf[0] % n;
  }
}

export const SETS = {
  lower: 'abcdefghijklmnopqrstuvwxyz',
  upper: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
  digits: '0123456789',
  symbols: '!@#$%^&*()-_=+[]{};:,.?/~',
} as const;
export type SetName = keyof typeof SETS;
export const SET_ORDER: SetName[] = ['lower', 'upper', 'digits', 'symbols'];
/** Characters that are easy to misread or mistype: I l 1 | O 0 o, and quote-like marks. */
export const LOOKALIKES = 'Il1O0o|`\'"';

export interface PasswordOptions {
  length: number;
  sets: SetName[];
  /** Leave out I, l, 1, O, 0 and o. */
  noLookalikes: boolean;
}

export function alphabets(o: Pick<PasswordOptions, 'sets' | 'noLookalikes'>): string[] {
  return SET_ORDER.filter((s) => o.sets.includes(s)).map((s) => [...SETS[s]].filter((c) => !o.noLookalikes || !LOOKALIKES.includes(c)).join(''));
}

/**
 * A random password that uses every chosen set at least once. Drawing from the whole alphabet and redrawing
 * until each set appears keeps every valid password equally likely.
 */
export function password(o: PasswordOptions, rand: Rand): string {
  const groups = alphabets(o);
  if (!groups.length) throw new Error('choose at least one set');
  const all = groups.join('');
  const need = o.length >= groups.length;
  for (;;) {
    let s = '';
    for (let i = 0; i < o.length; i++) s += all[rand(all.length)];
    if (!need || groups.every((g) => [...s].some((c) => g.includes(c)))) return s;
  }
}

/** log2 of a BigInt. */
function log2Big(n: bigint): number {
  if (n <= 0n) return 0;
  const digits = n.toString(2).length;
  if (digits <= 52) return Math.log2(Number(n));
  const shift = BigInt(digits - 52);
  return Math.log2(Number(n >> shift)) + Number(shift);
}

/** Exact count of passwords of this length that use every chosen set at least once (inclusion–exclusion). */
export function passwordSpace(o: PasswordOptions): bigint {
  const sizes = alphabets(o).map((g) => BigInt(g.length));
  const len = BigInt(o.length);
  if (o.length < sizes.length) return sizes.reduce((a, b) => a + b, 0n) ** len;
  let total = 0n;
  const k = sizes.length;
  for (let mask = 0; mask < 1 << k; mask++) {
    let size = 0n;
    let picked = 0;
    for (let i = 0; i < k; i++) if (mask & (1 << i)) { size += sizes[i]; picked++; }
    const term = size ** len;
    total += (k - picked) % 2 === 0 ? term : -term;
  }
  return total;
}

export const passwordBits = (o: PasswordOptions) => log2Big(passwordSpace(o));

// ---------------------------------------------------------------------------------------------------------

export const SEPARATORS = [
  { id: 'dash', char: '-', label: 'Dash' },
  { id: 'space', char: ' ', label: 'Space' },
  { id: 'dot', char: '.', label: 'Dot' },
  { id: 'none', char: '', label: 'None' },
] as const;

export interface PassphraseOptions {
  words: number;
  separator: string;
  capitalize: boolean;
  /** Add one random digit to the end of one random word. */
  number: boolean;
}

export function passphrase(o: PassphraseOptions, list: readonly string[], rand: Rand): string {
  const picked = Array.from({ length: o.words }, () => list[rand(list.length)]);
  const words = o.capitalize ? picked.map((w) => w[0].toUpperCase() + w.slice(1)) : picked;
  if (o.number) {
    const i = rand(words.length);
    words[i] += String(rand(10));
  }
  return words.join(o.separator);
}

/**
 * Bits of a passphrase: log2(list size) per word, plus the digit and its position. Capitals add nothing:
 * every word is capitalized the same way, so an attacker who knows the format gains nothing to guess.
 * With no separator two different word lists can join into the same text, so this is an upper bound there.
 */
export function passphraseBits(o: PassphraseOptions, listSize: number): number {
  return o.words * Math.log2(listSize) + (o.number ? Math.log2(10 * o.words) : 0);
}

// ---------------------------------------------------------------------------------------------------------

/**
 * The 4-digit codes people pick most. From DataGenetics' 2012 study of 3.4 million leaked four-digit
 * passwords, where these 20 covered 26.83% of the set. Kept out when "Skip easy-to-guess PINs" is on.
 */
export const COMMON_PIN4 = ['1234', '1111', '0000', '1212', '7777', '1004', '2000', '4444', '2222', '6969', '9999', '3333', '5555', '6666', '1122', '1313', '8888', '4321', '2001', '1010'];
const COMMON_PIN6 = ['123456', '654321', '111111', '000000', '121212', '123123', '112233', '696969', '159753', '147258', '123321', '789456', '102030'];

/** Easy-to-guess PINs: one repeated digit, a run up or down, a short repeating block, a year, or a known favourite. */
export function isWeakPin(pin: string): boolean {
  const d = [...pin].map(Number);
  const n = d.length;
  if (d.every((x) => x === d[0])) return true;
  if (d.every((x, i) => i === 0 || x === (d[i - 1] + 1) % 10)) return true;
  if (d.every((x, i) => i === 0 || x === (d[i - 1] + 9) % 10)) return true;
  for (const p of [2, 3]) {
    if (n % p === 0 && n > p && d.every((x, i) => x === d[i % p])) return true;
  }
  if (n === 4 && /^(19|20)\d\d$/.test(pin)) return true;
  return (n === 4 && COMMON_PIN4.includes(pin)) || (n === 6 && COMMON_PIN6.includes(pin));
}

export function pin(length: number, skipWeak: boolean, rand: Rand): string {
  for (;;) {
    let s = '';
    for (let i = 0; i < length; i++) s += String(rand(10));
    if (!skipWeak || !isWeakPin(s)) return s;
  }
}

const pinCounts = new Map<number, number>();
/** How many PINs of this length are allowed: exact up to 7 digits, where skipping matters at all. */
export function pinSpace(length: number, skipWeak: boolean): number {
  const all = 10 ** length;
  if (!skipWeak || length > 7) return all;
  if (!pinCounts.has(length)) {
    let weak = 0;
    for (let i = 0; i < all; i++) if (isWeakPin(String(i).padStart(length, '0'))) weak++;
    pinCounts.set(length, all - weak);
  }
  return pinCounts.get(length)!;
}

export const pinBits = (length: number, skipWeak: boolean) => Math.log2(pinSpace(length, skipWeak));

// ---------------------------------------------------------------------------------------------------------

/** Splits a password into runs by kind, so the page can colour digits and symbols. */
export function runs(s: string): { kind: 'letter' | 'digit' | 'symbol' | 'space'; text: string }[] {
  const kind = (c: string) => (/[a-z]/i.test(c) ? 'letter' : /\d/.test(c) ? 'digit' : c === ' ' ? 'space' : 'symbol') as 'letter' | 'digit' | 'symbol' | 'space';
  const out: { kind: 'letter' | 'digit' | 'symbol' | 'space'; text: string }[] = [];
  for (const c of s) {
    const k = kind(c);
    const last = out[out.length - 1];
    if (last && last.kind === k) last.text += c;
    else out.push({ kind: k, text: c });
  }
  return out;
}
