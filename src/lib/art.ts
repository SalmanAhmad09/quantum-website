/**
 * Illustrations for articles, hubs and tools: small scenes drawn in code, in the site's colour-block style.
 * Each returns the inside of a 400 × 280 SVG (see src/components/ui/Art.astro). They are decoration: the
 * component marks them aria-hidden. `currentColor` is the tile's ink colour, so a scene takes its tile's hue.
 *
 * To add one: write a function below, add it to SCENES, and name it in an article's `art:` front matter.
 */

const INK = '#16133a';
const n = (v: number) => Math.round(v * 10) / 10;

type Pal = { sky: string; sun: string; hill: string };
const PALS: Record<string, Pal> = {
  blue: { sky: '#cfe3ff', sun: '#ffd36b', hill: '#7fb0ff' },
  warm: { sky: '#ffe1d2', sun: '#ff8a5c', hill: '#ffb08a' },
  green: { sky: '#dcf5e7', sun: '#ffd36b', hill: '#74d3a3' },
  violet: { sky: '#eadfff', sun: '#ff9ec4', hill: '#b39bff' },
};

/** A printed photo: white card, a little landscape, a caption line. Centred on (x, y). */
function photo(x: number, y: number, w: number, rot = 0, pal: keyof typeof PALS = 'blue'): string {
  const h = w * 1.2, p = w * 0.08, P = PALS[pal];
  const top = -h / 2 + p, picH = h * 0.66, base = top + picH;
  return `<g transform="translate(${x} ${y}) rotate(${rot})">
    <rect x="${n(-w / 2)}" y="${n(-h / 2 + 7)}" width="${w}" height="${n(h)}" rx="${n(w * 0.12)}" fill="${INK}" opacity=".1"/>
    <rect x="${n(-w / 2)}" y="${n(-h / 2)}" width="${w}" height="${n(h)}" rx="${n(w * 0.12)}" fill="#fff"/>
    <rect x="${n(-w / 2 + p)}" y="${n(top)}" width="${n(w - 2 * p)}" height="${n(picH)}" rx="${n(w * 0.07)}" fill="${P.sky}"/>
    <circle cx="${n(w * 0.2)}" cy="${n(top + picH * 0.3)}" r="${n(w * 0.09)}" fill="${P.sun}"/>
    <path d="M${n(-w / 2 + p)} ${n(base)}v${n(-picH * 0.28)}l${n(w * 0.24)} ${n(-picH * 0.3)} ${n(w * 0.2)} ${n(picH * 0.24)} ${n(w * 0.14)} ${n(-picH * 0.14)} ${n(w - 2 * p - w * 0.58)} ${n(picH * 0.26)}v${n(picH * 0.22)}z" fill="${P.hill}"/>
    <rect x="${n(-w / 2 + p)}" y="${n(base + h * 0.07)}" width="${n(w * 0.46)}" height="${n(w * 0.055)}" rx="${n(w * 0.03)}" fill="${INK}" opacity=".16"/>
  </g>`;
}

/** A round badge with a white stroke icon (paths on a 24 × 24 grid). */
function badge(x: number, y: number, r: number, fill: string, icon: string): string {
  const s = (r * 1.15) / 12;
  return `<g transform="translate(${x} ${y})">
    <circle r="${r + 5}" fill="#fff"/><circle r="${r}" fill="${fill}"/>
    <g transform="scale(${n(s)}) translate(-12 -12)" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${icon}</g>
  </g>`;
}
const I = {
  lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  eyeoff: '<path d="M3.5 12c2-3.700 5-5.600 8.500-5.600s6.500 1.900 8.500 5.600c-2 3.700-5 5.600-8.500 5.600S5.500 15.700 3.500 12z"/><circle cx="12" cy="12" r="2.600"/><path d="M5.500 4.500l13 15"/>',
  key: '<circle cx="8.5" cy="15" r="3.6"/><path d="M11.100 12.400 19 4.500M16 7.500l2.200 2.200"/>',
  check: '<path d="m6.500 12.500 3.600 3.600L17.500 8.500"/>',
  alert: '<path d="M12 6.500v7M12 17.300h.01"/>',
  question: '<path d="M9 9.200a3 3 0 1 1 4.600 2.500c-.9.600-1.600 1.200-1.600 2.300M12 17.400h.01"/>',
  pin: '<path d="M12 20.500s6-5.400 6-10a6 6 0 1 0-12 0c0 4.600 6 10 6 10z"/><circle cx="12" cy="10.500" r="2.200"/>',
};

/** A phone outline with a coloured screen. (x, y) is its top-left. */
function phone(x: number, y: number, w: number, h: number, screen: string, inner = ''): string {
  return `<g transform="translate(${x} ${y})">
    <rect y="8" width="${w}" height="${h}" rx="${n(w * 0.2)}" fill="${INK}" opacity=".12"/>
    <rect width="${w}" height="${h}" rx="${n(w * 0.2)}" fill="${INK}"/>
    <rect x="5" y="5" width="${w - 10}" height="${h - 10}" rx="${n(w * 0.15)}" fill="${screen}"/>${inner}
  </g>`;
}

const line = (x: number, y: number, w: number, o = 0.16) => `<rect x="${x}" y="${y}" width="${w}" height="7" rx="3.500" fill="${INK}" opacity="${o}"/>`;
const pill = (x: number, y: number, text: string, fill = INK) =>
  `<g transform="translate(${x} ${y})"><rect x="-34" y="-15" width="68" height="30" rx="15" fill="${fill}"/><text y="5.500" text-anchor="middle" font-size="15" font-weight="700" letter-spacing="2" fill="#fff" font-family="ui-monospace,SFMono-Regular,Menlo,monospace">${text}</text></g>`;

const SCENES: Record<string, () => string> = {
  /** Two photos in view, a third slipped out of sight. */
  hide: () => `${photo(128, 150, 104, -11, 'blue')}${photo(206, 138, 104, 5, 'warm')}
    <rect x="252" y="82" width="104" height="125" rx="13" fill="#fff" opacity=".45"/>
    <rect x="252" y="82" width="104" height="125" rx="13" fill="none" stroke="currentColor" stroke-width="2.500" stroke-dasharray="7 8" stroke-linecap="round"/>
    ${badge(304, 144, 25, 'currentColor', I.eyeoff)}`,

  /** A calculator with a photo tucked behind it. */
  calculator: () => {
    const keys = Array.from({ length: 16 }, (_, i) => {
      const c = i % 4, r = Math.floor(i / 4);
      const fill = i === 15 ? '#6d70f3' : c === 3 ? '#12a191' : r === 0 ? '#1d242e' : '#2b333f';
      return `<rect x="${140 + c * 31}" y="${100 + r * 31}" width="25" height="25" rx="8" fill="${fill}"/>`;
    }).join('');
    return `${photo(292, 150, 100, 11, 'violet')}
      <rect x="126" y="38" width="146" height="212" rx="26" fill="${INK}" opacity=".12"/>
      <rect x="126" y="30" width="146" height="212" rx="26" fill="#10141a"/>
      <rect x="140" y="46" width="118" height="42" rx="11" fill="#1b222c"/>
      <text x="248" y="76" text-anchor="end" font-size="24" fill="#f5f7fa" font-family="-apple-system,BlinkMacSystemFont,system-ui,sans-serif">2,486</text>${keys}`;
  },

  /** Two codes, two vaults. */
  decoy: () => {
    const card = (x: number, tiles: string[]) => `<g transform="translate(${x} 48)">
      <rect y="8" width="130" height="150" rx="18" fill="${INK}" opacity=".1"/><rect width="130" height="150" rx="18" fill="#fff"/>
      ${tiles.map((f, i) => `<rect x="${14 + (i % 2) * 54}" y="${14 + Math.floor(i / 2) * 54}" width="48" height="48" rx="10" fill="${f}"/>`).join('')}
      ${line(14, 126, 62)}</g>`;
    return `${card(52, ['#cfe3ff', '#ffd9c7', '#e6dcff', '#d5f3e2'])}${card(218, ['#fff0c2', '#e9eef5', '#e9eef5', '#ffe3d2'])}
      ${pill(117, 228, '2486')}${pill(283, 228, '9753', 'currentColor')}`;
  },

  /** A lock screen, a flash, and the photo it took. */
  breakins: () => {
    const dots = [0, 1, 2, 3].map((i) => `<circle cx="${33 + i * 18}" cy="52" r="5" fill="${i < 3 ? '#fff' : 'none'}" stroke="#fff" stroke-width="1.800"/>`).join('');
    const pad = Array.from({ length: 12 }, (_, i) => (i === 9 || i === 11 ? '' : `<circle cx="${34 + (i % 3) * 26}" cy="${88 + Math.floor(i / 3) * 26}" r="9.500" fill="#fff" opacity=".2"/>`)).join('');
    return `${phone(84, 34, 120, 218, '#2a2466', dots + pad)}
      <g stroke="currentColor" stroke-width="5" stroke-linecap="round"><path d="M144 22V8M112 26l-7-12M176 26l7-12"/></g>
      <g transform="translate(288 148) rotate(8)">
        <rect x="-62" y="-66" width="124" height="146" rx="12" fill="${INK}" opacity=".1"/><rect x="-62" y="-74" width="124" height="146" rx="12" fill="#fff"/>
        <rect x="-50" y="-62" width="100" height="96" rx="8" fill="#ffd9e2"/>
        <circle cx="0" cy="-26" r="20" fill="#ff8fab"/><path d="M-36 34c2-24 18-34 36-34s34 10 36 34z" fill="#ff8fab"/>
        ${line(-50, 46, 58)}
      </g>${badge(338, 78, 19, '#e11d48', I.alert)}`;
  },

  /** A passport and an ID card, kept under lock. */
  documents: () => `<g transform="translate(96 44) rotate(-7)">
      <rect y="8" width="118" height="164" rx="14" fill="${INK}" opacity=".12"/><rect width="118" height="164" rx="14" fill="#2c3a94"/>
      <circle cx="59" cy="70" r="26" fill="none" stroke="#f3cf73" stroke-width="3.500"/><path d="M33 70h52M59 44c-14 14-14 38 0 52M59 44c14 14 14 38 0 52" fill="none" stroke="#f3cf73" stroke-width="3"/>
      <rect x="30" y="118" width="58" height="7" rx="3.500" fill="#f3cf73"/><rect x="42" y="134" width="34" height="6" rx="3" fill="#f3cf73" opacity=".6"/>
    </g>
    <g transform="translate(188 122) rotate(6)">
      <rect y="8" width="168" height="108" rx="16" fill="${INK}" opacity=".1"/><rect width="168" height="108" rx="16" fill="#fff"/>
      <rect x="14" y="16" width="52" height="64" rx="9" fill="#d5f3e2"/><circle cx="40" cy="40" r="11" fill="#74d3a3"/><path d="M20 80c1-14 9-20 20-20s19 6 20 20z" fill="#74d3a3"/>
      ${line(80, 22, 70)}${line(80, 40, 52, 0.1)}${line(80, 58, 62, 0.1)}${line(14, 90, 40, 0.1)}
    </g>${badge(338, 70, 22, 'currentColor', I.lock)}`,

  /** Five layers around one key. */
  encryption: () => {
    const fills = ['#e9e2ff', '#d8ecff', '#d5f3e2', '#fff0c2', '#ffe0cf'];
    const rings = fills.map((f, i) => { const s = 232 - i * 42; return `<rect x="${n(200 - s / 2)}" y="${n(140 - s / 2)}" width="${s}" height="${s}" rx="${n(s * 0.26)}" fill="${f}" stroke="#fff" stroke-width="4"/>`; }).join('');
    return `<rect x="84" y="32" width="232" height="232" rx="60" fill="${INK}" opacity=".08"/>${rings}${badge(200, 140, 19, INK, I.key)}`;
  },

  /** From one iPhone to another. */
  switch: () => `${phone(64, 60, 98, 178, '#e9e2ff', `<rect x="18" y="26" width="62" height="62" rx="12" fill="#b39bff"/>${line(18, 102, 44)}`)}
    ${phone(238, 60, 98, 178, '#d5f3e2', `<rect x="18" y="26" width="62" height="62" rx="12" fill="#fff" stroke="#74d3a3" stroke-width="2.500" stroke-dasharray="6 7"/>${line(18, 102, 44)}`)}
    <path d="M150 62c28-34 72-34 100 0" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 12"/>
    <path d="M238 46l13 17-21 3" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    ${photo(200, 44, 44, -6, 'violet')}`,

  /** A library everyone can see, and one photo kept out of it. */
  shared: () => {
    const who = (x: number, f: string, d: string) => `<g transform="translate(${x} 214)"><circle r="30" fill="#fff"/><circle r="26" fill="${f}"/><circle cy="-6" r="9" fill="${d}"/><path d="M-16 19c1-11 7-16 16-16s15 5 16 16z" fill="${d}"/></g>`;
    return `${photo(150, 92, 86, -8, 'green')}${photo(206, 86, 86, 4, 'blue')}
      <g fill="none" stroke="${INK}" stroke-opacity=".22" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9"><path d="M112 186l34-40M200 182v-36M288 186l-34-40"/></g>
      ${who(104, '#ffe0cf', '#ff9d73')}${who(200, '#e9e2ff', '#9d83f5')}${who(296, '#d8ecff', '#6aa5f7')}
      ${photo(318, 84, 70, 12, 'warm')}${badge(346, 46, 18, 'currentColor', I.eyeoff)}`;
  },

  /** A code you can't quite remember. */
  forgot: () => {
    const cells = [0, 1, 2, 3].map((i) => `<g transform="translate(${94 + i * 72} 150)"><rect x="-28" y="-28" width="56" height="64" rx="16" fill="${INK}" opacity=".08"/><rect x="-28" y="-36" width="56" height="64" rx="16" fill="#fff"/>${i < 3 ? `<circle cy="-4" r="8" fill="${INK}"/>` : ''}</g>`).join('');
    return `${cells}${badge(310, 146, 20, 'currentColor', I.question)}
      <g transform="translate(200 70)" fill="none" stroke="${INK}" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"><circle cx="-36" cy="0" r="15"/><path d="M-21 0h66M30 0v13M44 0v9"/></g>`;
  },

  /** An album behind a shield. */
  shield: () => `${photo(128, 150, 96, -10, 'warm')}${photo(272, 150, 96, 10, 'green')}
    <path d="M200 44l66 24v52c0 46-28 82-66 98-38-16-66-52-66-98V68z" fill="${INK}" opacity=".1" transform="translate(0 8)"/>
    <path d="M200 44l66 24v52c0 46-28 82-66 98-38-16-66-52-66-98V68z" fill="#fff"/>
    <path d="M200 60l51 19v41c0 37-22 66-51 80-29-14-51-43-51-80V79z" fill="currentColor"/>
    <path d="m176 130 17 17 32-34" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,

  /** A list of things to check. */
  checklist: () => {
    const row = (y: number, w: number, done: boolean) => `<g transform="translate(110 ${y})"><circle r="13" fill="${done ? 'currentColor' : '#fff'}" stroke="${done ? 'none' : INK}" stroke-opacity=".25" stroke-width="2.500"/>${done ? '<path d="m-6 0 4.500 4.500L6.500-5" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"/>' : ''}${line(26, -3.5, w, done ? 0.2 : 0.1)}</g>`;
    return `<rect x="72" y="36" width="256" height="216" rx="24" fill="${INK}" opacity=".1"/><rect x="72" y="28" width="256" height="216" rx="24" fill="#fff"/>
      ${row(72, 150, true)}${row(114, 118, true)}${row(156, 138, true)}${row(198, 96, false)}`;
  },

  /** The built-in album beside a vault. */
  versus: () => {
    const card = (x: number, fill: string, icon: string, tone: string) => `<g transform="translate(${x} 54)"><rect y="8" width="128" height="164" rx="22" fill="${INK}" opacity=".1"/><rect width="128" height="164" rx="22" fill="#fff"/><rect x="14" y="14" width="100" height="92" rx="14" fill="${fill}"/><g transform="translate(64 60) scale(2.300) translate(-12 -12)" fill="none" stroke="${tone}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icon}</g>${line(14, 122, 74)}${line(14, 140, 48, 0.1)}</g>`;
    return `${card(46, '#e9eef5', I.eyeoff, '#6b6886')}${card(226, '#e9e2ff', I.lock, '#5a3af0')}
      <circle cx="200" cy="140" r="27" fill="#fff"/><circle cx="200" cy="140" r="22" fill="${INK}"/><text x="200" y="146" text-anchor="middle" font-size="16" font-weight="800" fill="#fff" font-family="-apple-system,BlinkMacSystemFont,system-ui,sans-serif">vs</text>`;
  },

  /** What a photo carries with it. */
  scanner: () => `${photo(176, 140, 150, -4, 'blue')}
    <g fill="none" stroke="currentColor" stroke-width="5.500" stroke-linecap="round" stroke-linejoin="round"><path d="M84 84V58h26M268 58h26v26M294 196v26h-26M110 222H84v-26"/></g>
    ${badge(300, 106, 21, '#e11d48', I.pin)}
    <g transform="translate(300 166)"><rect x="-44" y="-15" width="88" height="30" rx="15" fill="#fff"/>${line(-30, -3.5, 60, 0.22)}</g>`,

  /** How long a guess takes. */
  timer: () => {
    const ticks = Array.from({ length: 12 }, (_, i) => `<path d="M0-78v${i % 3 === 0 ? 14 : 8}" transform="rotate(${i * 30})" stroke="${INK}" stroke-opacity="${i % 3 === 0 ? 0.5 : 0.22}" stroke-width="4" stroke-linecap="round"/>`).join('');
    return `<circle cx="200" cy="148" r="98" fill="${INK}" opacity=".1"/><circle cx="200" cy="140" r="98" fill="#fff"/>
      <g transform="translate(200 140)">${ticks}<path d="M0 0V-52" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M0 0l34 22" stroke="currentColor" stroke-width="7" stroke-linecap="round"/><circle r="9" fill="${INK}"/></g>
      ${badge(292, 66, 20, 'currentColor', I.key)}`;
  },

  /** The default: photos under lock. */
  lock: () => `${photo(138, 150, 104, -10, 'violet')}${photo(262, 150, 104, 10, 'blue')}${badge(200, 142, 34, 'currentColor', I.lock)}`,
};

export type ArtName = keyof typeof SCENES;
export const ART_NAMES = Object.keys(SCENES);

/** The art that suits an article's call-to-action angle, when its front matter names none. */
const BY_ANGLE: Record<string, string> = { hide: 'hide', calculator: 'calculator', decoy: 'decoy', breakins: 'breakins', documents: 'documents', encryption: 'encryption', switch: 'switch', none: 'lock' };

export function artFor(art: string | undefined, angle = 'hide'): string {
  return art && art in SCENES ? art : (BY_ANGLE[angle] ?? 'lock');
}

export function scene(name: string): string {
  return (SCENES[name] ?? SCENES.lock)().replace(/\s*\n\s*/g, '');
}

/** Tile colours, in the order pages cycle through them. */
export const HUES = ['lilac', 'sky', 'mint', 'butter', 'peach', 'rose'] as const;
