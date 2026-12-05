/**
 * Photo Privacy Scanner: reads a photo's metadata and makes a clean copy, entirely in the browser.
 *
 * - Reading uses ExifReader (MPL-2.0), loaded only when a photo is chosen.
 * - Cleaning JPEG, PNG and WebP is lossless: metadata blocks are cut out and the image data is copied byte for
 *   byte. JPEG keeps its colour profile (ICC), JFIF header and Adobe colour marker, plus a 34-byte EXIF block
 *   holding only the orientation so the photo isn't shown sideways. Anything after the end of the main image
 *   (iPhone HDR maps, other embedded pictures) is dropped.
 * - Other formats (HEIC, AVIF, TIFF, GIF, BMP) are redrawn on a canvas and saved as a new file, which carries no
 *   metadata at all.
 *
 * Nothing here touches the network.
 */

export type Level = 'high' | 'medium' | 'low';
export type FindingId = 'location' | 'place' | 'people' | 'serial' | 'taken' | 'device' | 'uid' | 'text' | 'preview' | 'history' | 'camera' | 'maker';

export interface Finding {
  id: FindingId;
  level: Level;
  label: string;
  value: string;
  detail?: string;
}

export interface Location {
  lat: number;
  lon: number;
  alt?: number;
  accuracy?: number;
  heading?: number;
}

export type Format = 'jpeg' | 'png' | 'webp' | 'heic' | 'avif' | 'tiff' | 'gif' | 'bmp' | 'other';

export interface Report {
  format: Format;
  findings: Finding[];
  location?: Location;
  /** Every readable metadata field, grouped, for the "all fields" table. */
  groups: { name: string; rows: [string, string][] }[];
  fieldCount: number;
  orientation: number;
  /** Highest level among findings, or 'none'. */
  worst: Level | 'none';
}

export interface CleanResult {
  blob: Blob;
  name: string;
  lossless: boolean;
  /** Human-readable names of the blocks that were removed (lossless path only). */
  removed: string[];
  note?: string;
}

/* ------------------------------------------------------------------ format sniffing */

export function sniff(bytes: Uint8Array): Format {
  const b = bytes;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'jpeg';
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return 'png';
  if (ascii(b, 0, 4) === 'RIFF' && ascii(b, 8, 4) === 'WEBP') return 'webp';
  if (ascii(b, 0, 3) === 'GIF') return 'gif';
  if (b[0] === 0x42 && b[1] === 0x4d) return 'bmp';
  if ((b[0] === 0x49 && b[1] === 0x49 && b[2] === 0x2a) || (b[0] === 0x4d && b[1] === 0x4d && b[3] === 0x2a)) return 'tiff';
  if (ascii(b, 4, 4) === 'ftyp') {
    const brand = ascii(b, 8, 4);
    if (/^(avif|avis)$/.test(brand)) return 'avif';
    if (/^(heic|heix|hevc|hevx|heim|heis|mif1|msf1)$/.test(brand)) return 'heic';
  }
  return 'other';
}

function ascii(b: Uint8Array, start: number, len: number): string {
  let s = '';
  for (let i = start; i < start + len && i < b.length; i++) s += String.fromCharCode(b[i]);
  return s;
}

/* ------------------------------------------------------------------ reading */

type Tag = { description?: unknown; value?: unknown };
type Group = Record<string, Tag | undefined>;
type Expanded = Record<string, unknown> & {
  exif?: Group;
  gps?: { Latitude?: number; Longitude?: number; Altitude?: number };
  xmp?: Group;
  iptc?: Group;
  pngText?: Group;
  riff?: Group;
  photoshop?: Group;
  makerNotes?: Group;
  gif?: Group;
  thumbnail?: unknown;
  Thumbnail?: unknown;
};

let readerPromise: Promise<typeof import('exifreader')> | null = null;
const loadReader = () => (readerPromise ??= import('exifreader'));

/** Groups shown in the "all fields" table, with friendly names. Structural groups (file, jfif, icc, mpf) are left out. */
const GROUPS: [key: keyof Expanded, name: string][] = [
  ['exif', 'EXIF'],
  ['xmp', 'XMP'],
  ['iptc', 'IPTC'],
  ['pngText', 'PNG text'],
  ['photoshop', 'Photoshop'],
  ['makerNotes', 'Maker notes'],
];

const SKIP_FIELDS = new Set(['_raw', 'MakerNote', 'thumbnail', 'Thumbnail', 'PrintIM']);

/** Image-structure fields ExifReader lists alongside PNG text chunks. They describe pixels, not people. */
const PNG_STRUCT = new Set(['Image Width', 'Image Height', 'Bit Depth', 'Color Type', 'Compression', 'Filter', 'Interlace', 'Pixels Per Unit X', 'Pixels Per Unit Y', 'Pixel Units', 'Gamma', 'sRGB Rendering Intent', 'Software', 'Creation Time', 'Modify Date']);
const isXmpKey = (k: string) => /^XML:com\.adobe\.xmp/i.test(k);

export async function analyze(buf: ArrayBuffer): Promise<Report> {
  const bytes = new Uint8Array(buf);
  const format = sniff(bytes);
  let tags: Expanded = {};
  try {
    const mod = (await loadReader()) as unknown as { load?: typeof import("exifreader").load; default?: { load: typeof import("exifreader").load } };
    const load = mod.load ?? mod.default!.load;
    tags = (await load(buf, { expanded: true, async: true })) as unknown as Expanded;
  } catch {
    // A file with no metadata, or one ExifReader can't parse, simply has nothing to report.
    tags = {};
  }

  const exif = tags.exif ?? {};
  const xmp = tags.xmp ?? {};
  const iptc = tags.iptc ?? {};
  const findings: Finding[] = [];
  const add = (f: Finding) => findings.push(f);

  // Location
  let location: Location | undefined;
  const lat = tags.gps?.Latitude, lon = tags.gps?.Longitude;
  if (isNum(lat) && isNum(lon) && !(lat === 0 && lon === 0)) {
    location = { lat, lon };
    if (isNum(tags.gps?.Altitude)) location.alt = tags.gps!.Altitude;
    const acc = num(exif.GPSHPositioningError);
    if (acc !== undefined) location.accuracy = acc;
    const heading = num(exif.GPSImgDirection);
    if (heading !== undefined) location.heading = heading;
    const bits: string[] = [];
    if (location.accuracy !== undefined) bits.push(`accurate to about ${Math.max(1, Math.round(location.accuracy))} m`);
    if (location.alt !== undefined) bits.push(`${Math.round(location.alt)} m above sea level`);
    if (location.heading !== undefined) bits.push(`camera facing ${compass(location.heading)}`);
    add({ id: 'location', level: 'high', label: 'Where it was taken', value: formatCoords(lat, lon), detail: bits.join(' · ') || undefined });
  } else {
    const xLat = text(xmp.GPSLatitude), xLon = text(xmp.GPSLongitude);
    if (xLat && xLon) add({ id: 'location', level: 'high', label: 'Where it was taken', value: `${xLat}, ${xLon}` });
  }

  // Place names written into XMP or IPTC
  const place = uniq([
    text(xmp.Location), text(xmp.City), text(xmp.State), text(xmp.Country),
    text(iptc['Sub-location']), text(iptc.City), text(iptc['Province/State']), text(iptc['Country/Primary Location Name']),
  ]);
  if (place.length) add({ id: 'place', level: 'high', label: 'Place names', value: place.join(', ') });

  // People and owners
  const people = uniq([
    text(exif.Artist), text(exif.CameraOwnerName), text(exif.XPAuthor), text(exif.Copyright),
    text(xmp.creator), text(xmp.Creator), text(xmp.PersonInImage), text(xmp.Rights), text(xmp.rights), text(xmp.Owner),
    text(iptc['By-line']), text(iptc['Copyright Notice']), text(iptc.Contact), text(iptc.Credit),
  ]);
  const regionNames = regionPeople(xmp);
  if (regionNames.length) people.push(...regionNames.filter((n) => !people.includes(n)));
  if (people.length) add({ id: 'people', level: 'high', label: 'Names', value: people.join(', ') });

  // Serial numbers
  const serials = uniq([
    text(exif.BodySerialNumber), text(exif.LensSerialNumber), text(exif.CameraSerialNumber), text(exif.SerialNumber),
    text(xmp.SerialNumber), text(xmp.LensSerialNumber), text(xmp.InternalSerialNumber),
  ]);
  if (serials.length) add({ id: 'serial', level: 'high', label: 'Serial numbers', value: serials.join(', '), detail: 'Ties every photo from this camera together' });

  // When
  const taken = text(exif.DateTimeOriginal) || text(exif.DateTimeDigitized) || text(xmp.DateCreated) || text(exif.DateTime);
  if (taken) {
    const offset = text(exif.OffsetTimeOriginal) || text(exif.OffsetTime);
    add({ id: 'taken', level: 'medium', label: 'When it was taken', value: formatWhen(taken), detail: offset ? `Time zone UTC${offset}` : undefined });
  }

  // Device
  const make = text(exif.Make), model = text(exif.Model) || text(exif.HostComputer);
  const software = text(exif.Software);
  const device = uniq([make && model && model.toLowerCase().startsWith(make.toLowerCase()) ? '' : make, model]).join(' ');
  if (device || software) {
    add({ id: 'device', level: 'medium', label: 'Phone or camera', value: device || software, detail: device && software ? `Software ${software}` : undefined });
  }

  // Unique IDs
  const uid = uniq([text(exif.ImageUniqueID), text(xmp.DocumentID), text(xmp.OriginalDocumentID)]);
  if (uid.length) add({ id: 'uid', level: 'medium', label: 'Unique photo ID', value: short(uid[0], 40), detail: 'Can link copies of this photo to each other' });

  // Free text
  const notes = uniq([
    text(exif.ImageDescription), text(exif.UserComment), text(exif.XPComment), text(exif.XPTitle), text(exif.XPSubject), text(exif.XPKeywords),
    text(xmp.description), text(xmp.title), text(xmp.subject), text(xmp.Headline),
    text(iptc['Caption/Abstract']), text(iptc['Object Name']), text(iptc.Keywords), text(iptc.Headline),
    ...Object.entries(tags.pngText ?? {}).map(([k, v]) => (PNG_STRUCT.has(k) || isXmpKey(k) ? '' : `${k}: ${text(v)}`)),
  ]).filter((s) => !/^(ASCII|UNICODE)?\s*$/i.test(s));
  if (notes.length) add({ id: 'text', level: 'medium', label: 'Captions, comments or keywords', value: short(notes.join(' · '), 160) });

  // An XMP packet the reader couldn't unpack (common in PNG files)
  if (!tags.xmp && Object.keys(tags.pngText ?? {}).some(isXmpKey)) add({ id: 'text', level: 'medium', label: 'XMP metadata', value: 'A block that can hold names, places and edit history' });

  // Embedded preview
  if (tags.thumbnail || tags.Thumbnail) add({ id: 'preview', level: 'medium', label: 'Hidden preview image', value: 'A small copy of the photo is stored inside the file', detail: 'Some editors leave it unchanged after a crop' });

  // Editing history
  const history = uniq([text(xmp.CreatorTool), text(xmp.History) ? 'edit history' : '', text(xmp.HistorySoftwareAgent)]);
  if (history.length) add({ id: 'history', level: 'low', label: 'Editing software', value: short(history.join(', '), 100) });

  // Camera settings
  const settings = uniq([text(exif.LensModel), text(exif.FNumber), text(exif.ExposureTime) && `${text(exif.ExposureTime)} s`, text(exif.ISOSpeedRatings) && `ISO ${text(exif.ISOSpeedRatings)}`, text(exif.FocalLength)]);
  if (settings.length) add({ id: 'camera', level: 'low', label: 'Camera settings', value: short(settings.join(' · '), 140) });

  // Maker notes
  if (exif.MakerNote) add({ id: 'maker', level: 'low', label: 'Manufacturer data', value: 'A block of data only the maker’s own software reads' });

  // All fields
  const groups: Report['groups'] = [];
  let fieldCount = 0;
  for (const [key, name] of GROUPS) {
    const g = tags[key] as Group | undefined;
    if (!g || typeof g !== 'object') continue;
    const rows: [string, string][] = [];
    for (const [k, v] of Object.entries(g)) {
      if (SKIP_FIELDS.has(k) || !v) continue;
      if (key === 'pngText' && PNG_STRUCT.has(k)) continue;
      const d = key === 'pngText' && isXmpKey(k) ? `(XMP packet, ${text(v).length} characters)` : text(v);
      if (d === '') continue;
      rows.push([k, short(d, 140)]);
    }
    if (key === 'exif' && exif.MakerNote) rows.push(['MakerNote', `(${byteLength(exif.MakerNote)} bytes of manufacturer data)`]);
    if (rows.length) { groups.push({ name, rows }); fieldCount += rows.length; }
  }
  if (tags.thumbnail || tags.Thumbnail) { groups.push({ name: 'Preview image', rows: [['Thumbnail', 'Embedded JPEG preview']] }); fieldCount++; }

  const orientation = num(exif.Orientation) ?? 1;
  const worst: Report['worst'] = findings.some((f) => f.level === 'high') ? 'high' : findings.some((f) => f.level === 'medium') ? 'medium' : findings.length ? 'low' : 'none';
  return { format, findings, location, groups, fieldCount, orientation, worst };
}

/* ------------------------------------------------------------------ cleaning */

export async function clean(file: File, buf: ArrayBuffer, report: Report): Promise<CleanResult> {
  const bytes = new Uint8Array(buf);
  const base = file.name.replace(/\.[^.]+$/, '') || 'photo';
  try {
    if (report.format === 'jpeg') {
      const { out, removed } = stripJpeg(bytes, report.orientation);
      return { blob: new Blob([out as Uint8Array<ArrayBuffer>], { type: 'image/jpeg' }), name: `${base}-clean.jpg`, lossless: true, removed };
    }
    if (report.format === 'png') {
      const { out, removed } = stripPng(bytes);
      return { blob: new Blob([out as Uint8Array<ArrayBuffer>], { type: 'image/png' }), name: `${base}-clean.png`, lossless: true, removed };
    }
    if (report.format === 'webp') {
      const { out, removed } = stripWebp(bytes);
      return { blob: new Blob([out as Uint8Array<ArrayBuffer>], { type: 'image/webp' }), name: `${base}-clean.webp`, lossless: true, removed };
    }
  } catch {
    // A damaged or unusual file: fall back to redrawing it.
  }
  return redraw(file, base, report.format);
}

/** Redraws the image on a canvas. The new file has no metadata at all. */
async function redraw(file: File, base: string, format: Format): Promise<CleanResult> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  } catch {
    throw new CleanError(format === 'heic'
      ? 'This browser can’t open HEIC photos, so it can’t make a clean copy. Safari on iPhone, iPad and Mac can, or you can save the photo as a JPEG first.'
      : 'This browser can’t open this image, so it can’t make a clean copy. Try saving it as a JPEG or PNG first.');
  }
  // Mobile Safari refuses canvases above about 16.7 million pixels, so very large photos are scaled to fit.
  const MAX = 16_000_000;
  const scale = Math.min(1, Math.sqrt(MAX / (bitmap.width * bitmap.height)));
  const w = Math.max(1, Math.round(bitmap.width * scale)), h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w; canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new CleanError('This browser couldn’t draw the image.');
  const png = format === 'gif' || format === 'bmp';
  if (!png) { ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); }
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close?.();
  const type = png ? 'image/png' : 'image/jpeg';
  const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, type, 0.92));
  canvas.width = canvas.height = 0;
  if (!blob) throw new CleanError('This browser couldn’t save the clean copy.');
  const notes = [`Saved as a new ${png ? 'PNG' : 'JPEG'}, because ${formatName(format)} files can’t be cleaned in place.`];
  if (scale < 1) notes.push(`Scaled to ${w} × ${h} to fit this browser’s limits.`);
  if (format === 'gif') notes.push('Only the first frame of an animation is kept.');
  return { blob, name: `${base}-clean.${png ? 'png' : 'jpg'}`, lossless: false, removed: [], note: notes.join(' ') };
}

export class CleanError extends Error {}

/* JPEG ---------------------------------------------------------------- */

/** Cuts every metadata segment out of a JPEG without touching the compressed image data. */
export function stripJpeg(src: Uint8Array, orientation = 1): { out: Uint8Array; removed: string[] } {
  if (src[0] !== 0xff || src[1] !== 0xd8) throw new Error('not a JPEG');
  const parts: Uint8Array[] = [src.subarray(0, 2)];
  const removed = new Set<string>();
  const orient = orientation >= 2 && orientation <= 8 ? orientationExif(orientation) : null;
  let orientDone = !orient;
  let i = 2;
  while (i < src.length) {
    if (src[i] !== 0xff) throw new Error('bad marker');
    const m = src[i + 1];
    if (m === 0xff) { i++; continue; } // fill byte
    if (m === 0xd9) { // end of image: stop, dropping anything appended after it
      if (!orientDone) parts.push(orient!);
      parts.push(src.subarray(i, i + 2));
      if (i + 2 < src.length) removed.add('Extra data after the image');
      return { out: concat(parts), removed: [...removed] };
    }
    if ((m >= 0xd0 && m <= 0xd7) || m === 0x01) { parts.push(src.subarray(i, i + 2)); i += 2; continue; }
    if (i + 3 >= src.length) throw new Error('truncated');
    const end = i + 2 + ((src[i + 2] << 8) | src[i + 3]);
    if (end > src.length) throw new Error('truncated');
    const seg = src.subarray(i, end);
    const label = jpegSegmentLabel(m, seg);
    const keep = label === null;
    if (!keep) removed.add(label);
    // The orientation block goes after JFIF (if kept) and before everything else.
    if (!orientDone && !(m === 0xe0 && keep)) { parts.push(orient!); orientDone = true; }
    if (keep) parts.push(seg);
    i = end;
    if (m === 0xda) { // start of scan: copy the entropy-coded data up to the next real marker
      let j = i;
      while (j < src.length - 1) {
        if (src[j] === 0xff) {
          const n = src[j + 1];
          if (n === 0x00 || (n >= 0xd0 && n <= 0xd7)) { j += 2; continue; }
          if (n === 0xff) { j += 1; continue; }
          break;
        }
        j++;
      }
      parts.push(src.subarray(i, j));
      i = j;
    }
  }
  throw new Error('no end of image');
}

/** null = keep. Otherwise a name for the removed block. */
function jpegSegmentLabel(m: number, seg: Uint8Array): string | null {
  const id = ascii(seg, 4, 14);
  if (m === 0xfe) return 'Comment';
  if (m === 0xe0) return id.startsWith('JFIF\0') ? null : id.startsWith('JFXX') ? 'Preview image (JFXX)' : 'Application data (APP0)';
  if (m === 0xe1) return id.startsWith('Exif') ? 'EXIF (location, date, device…)' : id.startsWith('http://ns.adobe.com/xap') || id.startsWith('http://ns.adob') ? 'XMP' : 'Application data (APP1)';
  if (m === 0xe2) return id.startsWith('ICC_PROFILE') ? null : id.startsWith('MPF') ? 'Multi-picture index (MPF)' : 'Application data (APP2)';
  if (m === 0xed) return 'Photoshop / IPTC';
  if (m === 0xeb) return 'Content Credentials (C2PA)';
  if (m === 0xee) return id.startsWith('Adobe') ? null : 'Application data (APP14)';
  if (m >= 0xe3 && m <= 0xef) return `Application data (APP${m - 0xe0})`;
  return null;
}

/** A 36-byte APP1 segment: an EXIF block holding only the Orientation tag. */
function orientationExif(o: number): Uint8Array {
  return new Uint8Array([
    0xff, 0xe1, 0x00, 0x22, // APP1, length 34
    0x45, 0x78, 0x69, 0x66, 0x00, 0x00, // "Exif\0\0"
    0x4d, 0x4d, 0x00, 0x2a, 0x00, 0x00, 0x00, 0x08, // big-endian TIFF header, IFD0 at 8
    0x00, 0x01, // one entry
    0x01, 0x12, 0x00, 0x03, 0x00, 0x00, 0x00, 0x01, 0x00, o, 0x00, 0x00, // Orientation, SHORT, 1, value
    0x00, 0x00, 0x00, 0x00, // no next IFD
  ]);
}

/* PNG ------------------------------------------------------------------ */

const PNG_DROP: Record<string, string> = {
  tEXt: 'Text', zTXt: 'Text (compressed)', iTXt: 'Text (international)', eXIf: 'EXIF', tIME: 'Last-modified time', caBX: 'Content Credentials (C2PA)',
};

export function stripPng(src: Uint8Array): { out: Uint8Array; removed: string[] } {
  if (src[0] !== 0x89 || ascii(src, 1, 3) !== 'PNG') throw new Error('not a PNG');
  const dv = new DataView(src.buffer, src.byteOffset, src.byteLength);
  const parts: Uint8Array[] = [src.subarray(0, 8)];
  const removed = new Set<string>();
  let i = 8;
  while (i + 12 <= src.length) {
    const len = dv.getUint32(i);
    const type = ascii(src, i + 4, 4);
    const end = i + 12 + len;
    if (end > src.length) throw new Error('truncated');
    if (PNG_DROP[type]) removed.add(PNG_DROP[type]);
    else parts.push(src.subarray(i, end));
    i = end;
    if (type === 'IEND') break;
  }
  return { out: concat(parts), removed: [...removed] };
}

/* WebP ----------------------------------------------------------------- */

export function stripWebp(src: Uint8Array): { out: Uint8Array; removed: string[] } {
  if (ascii(src, 0, 4) !== 'RIFF' || ascii(src, 8, 4) !== 'WEBP') throw new Error('not a WebP');
  const parts: Uint8Array[] = [];
  const removed = new Set<string>();
  const dv = new DataView(src.buffer, src.byteOffset, src.byteLength);
  let i = 12;
  while (i + 8 <= src.length) {
    const type = ascii(src, i, 4);
    const size = dv.getUint32(i + 4, true);
    const end = Math.min(src.length, i + 8 + size + (size & 1));
    if (type === 'EXIF') removed.add('EXIF');
    else if (type === 'XMP ') removed.add('XMP');
    else if (type === 'C2PA') removed.add('Content Credentials (C2PA)');
    else if (type === 'VP8X') {
      const chunk = src.slice(i, end);
      chunk[8] &= ~(0x08 | 0x04); // clear the EXIF and XMP flags
      parts.push(chunk);
    } else parts.push(src.subarray(i, end));
    i = end;
  }
  const body = concat(parts);
  const out = new Uint8Array(12 + body.length);
  out.set(src.subarray(0, 12));
  new DataView(out.buffer).setUint32(4, 4 + body.length, true);
  out.set(body, 12);
  return { out, removed: [...removed] };
}

/* ------------------------------------------------------------------ helpers */

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

const isNum = (n: unknown): n is number => typeof n === 'number' && Number.isFinite(n);

function text(t: unknown): string {
  if (t === undefined || t === null) return '';
  if (typeof t === 'string') return t.trim();
  if (typeof t === 'number') return String(t);
  if (Array.isArray(t)) return t.map(text).filter(Boolean).join(', ');
  if (typeof t === 'object') {
    const o = t as Tag;
    if (o.description !== undefined && o.description !== null && typeof o.description !== 'object') return String(o.description).replace(/\0/g, '').trim();
    if (typeof o.value === 'string' || typeof o.value === 'number') return String(o.value).trim();
    if (Array.isArray(o.value)) return o.value.map(text).filter(Boolean).join(', ');
  }
  return '';
}

function num(t: unknown): number | undefined {
  if (t === undefined || t === null) return undefined;
  const o = t as { value?: unknown; description?: unknown };
  const v = o.value;
  if (isNum(v)) return v;
  if (Array.isArray(v) && v.length === 2 && isNum(v[0]) && isNum(v[1]) && v[1] !== 0) return v[0] / v[1];
  if (Array.isArray(v) && isNum(v[0])) return v[0];
  const d = parseFloat(String(o.description ?? ''));
  return Number.isFinite(d) ? d : undefined;
}

function byteLength(t: unknown): number {
  const v = (t as { value?: unknown })?.value;
  if (Array.isArray(v)) return v.length;
  if (v instanceof ArrayBuffer) return v.byteLength;
  if (ArrayBuffer.isView(v)) return v.byteLength;
  return 0;
}

function uniq(list: string[]): string[] {
  const out: string[] = [];
  for (const s of list) if (s && !out.some((o) => o.toLowerCase() === s.toLowerCase())) out.push(s);
  return out;
}

function short(s: string, n: number): string {
  return s.length > n ? `${s.slice(0, n - 1)}…` : s;
}

/** Names from XMP face regions (mwg-rs:RegionInfo), when an app wrote them. */
function regionPeople(xmp: Group): string[] {
  const names: string[] = [];
  const visit = (v: unknown, depth: number) => {
    if (!v || depth > 6) return;
    if (Array.isArray(v)) { v.forEach((x) => visit(x, depth + 1)); return; }
    if (typeof v === 'object') {
      for (const [k, x] of Object.entries(v as Record<string, unknown>)) {
        if (k === 'Name' || k === 'name') { const n = text(x); if (n) names.push(n); }
        else visit(x, depth + 1);
      }
    }
  };
  visit(xmp.RegionInfo ?? xmp.Regions, 0);
  return uniq(names).slice(0, 8);
}

export function formatCoords(lat: number, lon: number): string {
  const f = (n: number) => Math.abs(n).toFixed(5);
  return `${f(lat)}° ${lat >= 0 ? 'N' : 'S'}, ${f(lon)}° ${lon >= 0 ? 'E' : 'W'}`;
}

function compass(deg: number): string {
  const dirs = ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'];
  return dirs[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
}

/** "2026:11:21 14:03:22" → "Nov 21, 2026, 2:03 PM" (the camera's own local time, not converted). */
function formatWhen(raw: string): string {
  const m = raw.match(/^(\d{4})[:-](\d{2})[:-](\d{2})[ T](\d{2}):(\d{2})/);
  if (!m) return raw;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]));
  if (Number.isNaN(d.getTime())) return raw;
  const s = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }).format(d);
  return s;
}

function formatName(f: Format): string {
  return ({ heic: 'HEIC', avif: 'AVIF', tiff: 'TIFF', gif: 'GIF', bmp: 'BMP', other: 'these' } as Record<string, string>)[f] ?? f.toUpperCase();
}

export function formatBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(n < 10 * 1024 * 1024 ? 1 : 0)} MB`;
}

/** Apple Maps link, used only when the visitor chooses to open it. */
export function appleMapsUrl(l: Location): string {
  return `https://maps.apple.com/?ll=${l.lat.toFixed(6)},${l.lon.toFixed(6)}&q=${encodeURIComponent('Photo location')}`;
}
