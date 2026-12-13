/**
 * Logic for the password strength checker (src/components/tools/PasswordChecker.astro).
 *
 * zxcvbn-ts finds the patterns in a password: common passwords, words, names, keyboard runs, repeats,
 * sequences, years and dates. Each part it recognises keeps zxcvbn's guess count. For the parts it doesn't
 * recognise, zxcvbn deliberately counts only 10 guesses a character; here they count as random characters
 * from the classes they use (26 lowercase, 26 uppercase, 10 digits, 33 symbols), the same model as the
 * crack-time calculator, so the site's tools agree. The total is the product of the parts, times the number
 * of ways to order them, which is how zxcvbn combines parts too.
 *
 * Pure functions over zxcvbn's result, so `npm run test:tools` checks them with the real library.
 */

/** The parts of zxcvbn's result this module reads (kept loose so a minor library change can't break the build). */
export interface ZMatch {
  pattern: string;
  token: string;
  i?: number;
  j?: number;
  guesses?: number;
  guessesLog10?: number;
  dictionaryName?: string;
  rank?: number;
  l33t?: boolean;
  reversed?: boolean;
  regexName?: string;
  graph?: string;
  repeatCount?: number;
}
export interface ZResult {
  password: string;
  guessesLog10: number;
  sequence: ZMatch[];
  feedback: { warning: string | null; suggestions: string[] };
}

export type PartKind = 'common' | 'name' | 'word' | 'keyboard' | 'repeat' | 'sequence' | 'year' | 'date' | 'random';
export interface Part { token: string; kind: PartKind; label: string; log10: number }

export const KIND_LABEL: Record<PartKind, string> = {
  common: 'Common password',
  name: 'Name',
  word: 'Dictionary word',
  keyboard: 'Keyboard pattern',
  repeat: 'Repeat',
  sequence: 'Sequence',
  year: 'Year',
  date: 'Date',
  random: 'Random-looking',
};

/** Size of the character classes a string uses: lowercase 26, uppercase 26, digits 10, anything else 33. */
export function classSize(s: string): number {
  let n = 0;
  if (/[a-z]/.test(s)) n += 26;
  if (/[A-Z]/.test(s)) n += 26;
  if (/[0-9]/.test(s)) n += 10;
  if (/[^a-zA-Z0-9]/.test(s)) n += 33;
  return n || 26;
}

function kindOf(m: ZMatch): PartKind {
  switch (m.pattern) {
    case 'dictionary': {
      const d = m.dictionaryName ?? '';
      if (d.startsWith('passwords') || d.startsWith('userInputs')) return 'common';
      if (/names/i.test(d)) return 'name';
      return 'word';
    }
    case 'spatial': return 'keyboard';
    case 'repeat': return 'repeat';
    case 'sequence': return 'sequence';
    case 'regex': return m.regexName === 'recentYear' ? 'year' : 'random';
    case 'date': return 'date';
    default: return 'random';
  }
}

function partLabel(kind: PartKind, m: ZMatch): string {
  let label = KIND_LABEL[kind];
  if (kind === 'common' && m.rank) label = `Common password, #${m.rank.toLocaleString('en-US')} on the list`;
  if ((kind === 'word' || kind === 'name' || kind === 'common') && m.l33t) label += ', with swaps like 4 for a';
  if ((kind === 'word' || kind === 'name') && m.reversed) label += ', reversed';
  return label;
}

const log10Factorial = (n: number) => { let s = 0; for (let i = 2; i <= n; i++) s += Math.log10(i); return s; };

export interface Analysis {
  parts: Part[];
  /** log10 of the guesses an attacker needs. */
  log10Guesses: number;
  length: number;
  warning: string | null;
  suggestions: string[];
}

/**
 * zxcvbn picks the cheapest reading under its own prices, where random characters cost 10 guesses each, so it
 * sometimes calls "1987!" random rather than a year plus a symbol. Once random characters are priced as random,
 * a pattern inside such a chunk is the cheaper reading, so each random-looking chunk is checked again on its own.
 */
/** Common character swaps: 0→o, 1→i, 3→e, 4→a, 5→s, 7→t, 8→b, @→a, $→s, !→i. */
const LEET: Record<string, string> = { '0': 'o', '1': 'i', '3': 'e', '4': 'a', '5': 's', '7': 't', '8': 'b', '@': 'a', '$': 's', '!': 'i' };
const isLetter = (c: string | undefined) => !!c && /[a-z]/i.test(c);

/**
 * Undoes swaps only where a character sits between two letters, as the 0 and 4 in "Tr0ub4dor" do, so the 1987
 * in "Summer1987" stays a number. Returns the text with swaps undone and how many were undone.
 */
export function unleet(s: string): { text: string; swaps: number } {
  const c = [...s];
  let swaps = 0;
  const text = c.map((ch, i) => {
    if (LEET[ch] && isLetter(c[i - 1]) && isLetter(c[i + 1])) { swaps++; return LEET[ch]; }
    return ch;
  }).join('');
  return { text, swaps };
}

type CheckFn = (s: string) => ZResult;

/**
 * A random-looking chunk, looked at again: split into runs of letters (with swaps undone) and everything else,
 * and each run checked on its own. That finds "horse" in " horse " and "Tr0ub4dor" in "Tr0ub4dor&3". A run of
 * six or more letters may also match a dictionary word by near-miss spelling (`fuzzy`), but only as one whole
 * word, so short fragments never turn into words.
 */
function relook(token: string, check: CheckFn, fuzzy: CheckFn | undefined, depth: number): Part[] | null {
  const { text } = unleet(token);
  const chars = [...token];
  const plainChars = [...text];
  const runs: { from: number; to: number; letters: boolean }[] = [];
  plainChars.forEach((ch, i) => {
    const letters = isLetter(ch);
    const last = runs[runs.length - 1];
    if (last && last.letters === letters) last.to = i;
    else runs.push({ from: i, to: i, letters });
  });
  if (runs.length === 1 && text === token) return null;
  let found = false;
  const parts = runs.flatMap((r): Part[] => {
    const orig = chars.slice(r.from, r.to + 1).join('');
    const plain = plainChars.slice(r.from, r.to + 1).join('');
    if (r.letters && plain.length >= 3) {
      let seq = check(plain).sequence;
      const whole = (q: ZMatch[]) => q.length === 1 && q[0].pattern === 'dictionary';
      if (!whole(seq) && fuzzy && plain.length >= 6) {
        const f = fuzzy(plain).sequence;
        if (whole(f)) seq = f;
      }
      if (seq.length === 1 && seq[0].pattern === 'dictionary') {
        found = true;
        const w = seq[0];
        const k = kindOf(w);
        const swaps = [...orig].filter((ch, x) => ch !== plainChars[r.from + x]).length;
        const base = Math.max(0, w.guessesLog10 ?? Math.log10(Math.max(1, w.guesses ?? 1)));
        return [{ token: orig, kind: k, label: swaps ? `${partLabel(k, w)}, with swaps like 4 for a` : partLabel(k, w), log10: base + swaps * Math.log10(2) }];
      }
      if (plain === orig && seq.some((x) => kindOf(x) !== 'random')) {
        found = true;
        return toParts(seq, check, fuzzy, depth + 1);
      }
    }
    const inner = check(orig).sequence;
    if (inner.some((x) => kindOf(x) !== 'random')) found = true;
    return toParts(inner, check, fuzzy, depth + 1);
  });
  return found ? parts : null;
}

function toParts(seq: ZMatch[], check?: CheckFn, fuzzy?: CheckFn, depth = 0): Part[] {
  return seq.flatMap((m) => {
    const kind = kindOf(m);
    const n = [...m.token].length;
    if (kind === 'random' && check && depth < 2 && n >= 3) {
      const inner = check(m.token).sequence;
      if (inner.some((x) => kindOf(x) !== 'random')) return toParts(inner, check, fuzzy, depth + 1);
      const again = relook(m.token, check, fuzzy, depth);
      if (again) return again;
    }
    const log10 = kind === 'random' ? n * Math.log10(classSize(m.token)) : Math.max(0, m.guessesLog10 ?? Math.log10(Math.max(1, m.guesses ?? 1)));
    return [{ token: m.token, kind, label: partLabel(kind, m), log10 }];
  });
}

/**
 * `check` (zxcvbn's own check) lets random-looking chunks be searched again for patterns; `fuzzy` is the same
 * check with near-miss spelling on, used only for whole runs of letters.
 */
export function analyse(r: ZResult, check?: CheckFn, fuzzy?: CheckFn): Analysis {
  const length = [...r.password].length;
  if (!length) return { parts: [], log10Guesses: 0, length: 0, warning: null, suggestions: [] };
  const parts = toParts(r.sequence, check, fuzzy);
  // A separator repeated between words ("purple-tiger-ocean") is one choice, not one per gap, and separators
  // don't add to the number of ways the parts can be ordered.
  const isSep = (p: Part) => p.kind === 'random' && [...p.token].length === 1 && !/[a-z0-9]/i.test(p.token);
  const seen = new Set<string>();
  for (const p of parts) {
    if (!isSep(p)) continue;
    p.label = seen.has(p.token) ? 'Separator, again' : 'Separator';
    if (seen.has(p.token)) p.log10 = 0;
    seen.add(p.token);
  }
  const total = parts.reduce((a, p) => a + p.log10, 0) + log10Factorial(parts.filter((p) => !isSep(p)).length);
  return { parts, log10Guesses: Math.max(0, total), length, warning: r.feedback.warning, suggestions: r.feedback.suggestions };
}

/** How fast each kind of attacker guesses, as log10 of guesses a second. */
export const SCENARIOS = [
  { id: 'online-limited', name: 'A website that limits tries', note: '100 guesses an hour', logRate: Math.log10(100 / 3600) },
  { id: 'online', name: 'A website that doesn’t', note: '10 guesses a second', logRate: 1 },
  { id: 'slow-hash', name: 'A leaked database, slow hash', note: 'bcrypt or similar: 10,000 a second', logRate: 4 },
  { id: 'fast-hash', name: 'A leaked database, fast hash', note: 'A GPU rig: a trillion a second', logRate: 12 },
] as const;

/** Average time to crack, as log10 seconds: half the guesses, at the scenario's rate. */
export const crackLogSec = (log10Guesses: number, logRate: number) => log10Guesses - Math.log10(2) - logRate;

export interface Check { id: string; ok: boolean; text: string }

export function checks(a: Analysis): Check[] {
  const has = (k: PartKind) => a.parts.some((p) => p.kind === k);
  return [
    { id: 'length', ok: a.length >= 15, text: a.length >= 15 ? `${a.length} characters: at least the 15 NIST asks for` : `${a.length} characters: NIST asks for at least 15` },
    { id: 'common', ok: !has('common'), text: has('common') ? 'Contains a common password' : 'Not a common password' },
    { id: 'words', ok: !has('word') && !has('name'), text: has('word') || has('name') ? 'Built from dictionary words or names' : 'No dictionary words or names found' },
    { id: 'patterns', ok: !has('keyboard') && !has('repeat') && !has('sequence'), text: has('keyboard') || has('repeat') || has('sequence') ? 'Has a keyboard run, repeat or sequence' : 'No keyboard runs, repeats or sequences' },
    { id: 'dates', ok: !has('year') && !has('date'), text: has('year') || has('date') ? 'Contains a year or a date' : 'No years or dates' },
  ];
}

// ---------------------------------------------------------------------------------------------------------
// Leak check: Have I Been Pwned's range API, through this site (worker/index.js), by k-anonymity.

/** SHA-1 of the password as 40 uppercase hex characters (Web Crypto, in the browser or Node). */
export async function sha1Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-1', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('').toUpperCase();
}

/** How many times the hash's suffix appears in a range reply ("SUFFIX:COUNT" lines). Padding lines count 0. */
export function countInRange(body: string, suffix: string): number {
  const want = suffix.toUpperCase();
  for (const line of body.split(/\r?\n/)) {
    const [s, c] = line.trim().split(':');
    if (s && s.toUpperCase() === want) return Number(c) || 0;
  }
  return 0;
}
