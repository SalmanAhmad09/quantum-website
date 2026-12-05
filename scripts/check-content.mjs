#!/usr/bin/env node
/**
 * Static safety and shape check for the MDX articles in src/content/. `npm run verify` runs it before
 * `astro build`, because MDX can run JavaScript at build time: an `import`, an `export` or a `{…}`
 * expression is code. Articles never need code. Their components come from the layout
 * (src/components/content/mdx.ts), so the only expressions allowed are literal props such as
 * `eager={false}` or `columns={["Quantum", "Hidden album"]}`.
 *
 * This guard matters most for the daily content engine, which writes articles after reading arbitrary
 * web pages. It reads files and never executes them. No dependencies: a small scanner that fails closed
 * on anything it doesn't understand.
 *
 *   node scripts/check-content.mjs                 every article
 *   node scripts/check-content.mjs path/a.mdx ...  only these files
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'src/content');
const COLLECTIONS = ['guides', 'learn', 'compare'];
const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*\.mdx$/;

// Components the layout provides, read from mdx.ts so this list never drifts.
const mdxTs = fs.readFileSync(path.join(ROOT, 'src/components/content/mdx.ts'), 'utf8');
const COMPONENTS = new Set((mdxTs.match(/mdxComponents\s*=\s*\{([^}]*)\}/)?.[1] ?? '').split(',').map((s) => s.trim()).filter(Boolean));
if (!COMPONENTS.size) fail('src/components/content/mdx.ts', 0, 'could not read the mdxComponents list');

// Plain HTML that's harmless in an article. Anything else (script, style, iframe, form, img, svg…) is refused.
const HTML_TAGS = new Set([
  'a', 'abbr', 'b', 'blockquote', 'br', 'caption', 'dd', 'del', 'details', 'div', 'dl', 'dt', 'em', 'figcaption',
  'figure', 'hr', 'i', 'kbd', 'li', 'mark', 'ol', 'p', 's', 'small', 'span', 'strong', 'sub', 'summary', 'sup',
  'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'tr', 'u', 'ul',
]);
const URL_ATTRS = new Set(['href', 'src', 'cite', 'action', 'formaction', 'poster']);
const SAFE_URL = /^(https?:\/\/|mailto:|\/(?!\/)|#|\.{0,2}\/)/i;
const BAD_SCHEME = /^\s*(javascript|vbscript|data|file|blob):/i;

const problems = [];
function fail(file, line, msg) { problems.push(`${path.relative(ROOT, file) || file}:${line}: ${msg}`); }

const files = process.argv.slice(2).length
  ? process.argv.slice(2).map((f) => path.resolve(f))
  : COLLECTIONS.flatMap((c) => fs.readdirSync(path.join(CONTENT, c)).map((f) => path.join(CONTENT, c, f)));

for (const file of files) checkFile(file);

if (problems.length) {
  console.error(`Content check failed (${problems.length}):\n` + problems.map((p) => `  - ${p}`).join('\n'));
  console.error('\nArticles may use Markdown, the components in src/components/content/mdx.ts and literal props only. See docs/CONTENT-STYLE.md §9.');
  process.exit(1);
}
console.log(`Content check passed: ${files.length} article${files.length === 1 ? '' : 's'}.`);

function checkFile(file) {
  const rel = path.relative(CONTENT, file);
  const [collection, name, ...rest] = rel.split(path.sep);
  if (rel.startsWith('..') || !COLLECTIONS.includes(collection) || rest.length) return fail(file, 0, `articles live directly in src/content/{${COLLECTIONS.join(',')}}/`);
  if (!SLUG.test(name)) return fail(file, 0, 'file name must be a lowercase-hyphenated slug ending in .mdx');
  const lst = fs.lstatSync(file);
  if (!lst.isFile()) return fail(file, 0, 'must be a regular file (no symlinks)');

  const src = fs.readFileSync(file, 'utf8');
  if (src.includes('\u0000')) return fail(file, 0, 'contains a NUL byte');
  const fm = src.match(/^---\r?\n[\s\S]*?\r?\n---\r?\n/);
  if (!fm) return fail(file, 1, 'must start with YAML front matter between --- lines');
  const fmLines = fm[0].split('\n').length - 1;
  const body = maskCode(src.slice(fm[0].length));

  // ES modules: MDX runs these.
  body.split('\n').forEach((l, i) => {
    if (/^\s*(import|export)\b/.test(l)) fail(file, fmLines + i + 1, `"${l.trim().slice(0, 40)}…" is code; articles can't import or export`);
  });

  // Markdown links and images with a dangerous scheme.
  for (const m of body.matchAll(/\]\(\s*<?([^)\s>]*)/g)) if (BAD_SCHEME.test(m[1])) fail(file, lineAt(body, m.index, fmLines), `link to a ${m[1].split(':')[0]}: URL`);
  for (const m of body.matchAll(/^\s*\[[^\]]+\]:\s*<?(\S+)/gm)) if (BAD_SCHEME.test(m[1])) fail(file, lineAt(body, m.index, fmLines), `link definition with a ${m[1].split(':')[0]}: URL`);

  scanJsx(file, body, fmLines);
}

/** Replace fenced code and inline code spans with spaces (keeping newlines), so their contents aren't scanned. */
function maskCode(text) {
  const lines = text.split('\n');
  let fence = null;
  return lines.map((line) => {
    const open = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (open && open[1][0] === fence[0] && open[1].length >= fence.length && !line.trim().slice(open[1].length).trim()) fence = null;
      return ' '.repeat(line.length);
    }
    if (open) { fence = open[1]; return ' '.repeat(line.length); }
    return line.replace(/(`+)([\s\S]*?)\1/g, (s) => ' '.repeat(s.length));
  }).join('\n');
}

function lineAt(text, index, offset) { return offset + text.slice(0, index).split('\n').length; }

/** Walk the body: every `{` must be a comment-only expression or a literal prop; every tag must be allowed. */
function scanJsx(file, body, offset) {
  let i = 0;
  while (i < body.length) {
    const c = body[i];
    if (c === '\\') { i += 2; continue; }
    if (c === '{') {
      const end = matchBrace(body, i);
      if (end < 0) { fail(file, lineAt(body, i, offset), 'unclosed {'); return; }
      const inner = body.slice(i + 1, end).trim();
      if (!/^\/\*[\s\S]*?\*\/$/.test(inner)) fail(file, lineAt(body, i, offset), `{${inner.slice(0, 30)}…} is a JavaScript expression; write \\{ for a literal brace`);
      i = end + 1;
      continue;
    }
    if (c === '<') {
      if (body.startsWith('<!--', i)) { fail(file, lineAt(body, i, offset), 'HTML comments are not valid MDX; use {/* … */}'); i += 4; continue; }
      if (/[A-Za-z/]/.test(body[i + 1] ?? '')) { i = scanTag(file, body, i, offset); continue; }
    }
    i++;
  }
}

/** Parse one JSX tag starting at `<`; returns the index after it. */
function scanTag(file, body, start, offset) {
  const line = lineAt(body, start, offset);
  let i = start + 1;
  const closing = body[i] === '/';
  if (closing) i++;
  const nm = body.slice(i).match(/^[A-Za-z][\w.:-]*/);
  if (!nm) { fail(file, line, 'malformed tag'); return start + 1; }
  const name = nm[0];
  i += name.length;
  const isComponent = /^[A-Z]/.test(name);
  if (isComponent ? !COMPONENTS.has(name) : !HTML_TAGS.has(name)) fail(file, line, `<${name}> isn't allowed in articles (components: ${[...COMPONENTS].join(', ')})`);
  if (closing) {
    const gt = body.indexOf('>', i);
    if (gt < 0 || body.slice(i, gt).trim()) fail(file, line, `malformed closing tag </${name}>`);
    return gt < 0 ? body.length : gt + 1;
  }
  // Attributes.
  for (;;) {
    while (/\s/.test(body[i] ?? '')) i++;
    if (i >= body.length) { fail(file, line, `<${name}> is never closed`); return i; }
    if (body[i] === '>') return i + 1;
    if (body.startsWith('/>', i)) return i + 2;
    if (body[i] === '{') { fail(file, line, `spread attributes aren't allowed on <${name}>`); const e = matchBrace(body, i); return e < 0 ? body.length : e + 1; }
    const an = body.slice(i).match(/^[A-Za-z_:][\w:.-]*/);
    if (!an) { fail(file, line, `unexpected "${body[i]}" in <${name}>`); return i + 1; }
    const attr = an[0];
    i += attr.length;
    if (/^on/i.test(attr) || /^(dangerouslySetInnerHTML|set:html|set:text|is:inline|is:raw|style|srcdoc)$/i.test(attr)) fail(file, line, `attribute ${attr} isn't allowed`);
    while (/\s/.test(body[i] ?? '')) i++;
    if (body[i] !== '=') continue; // bare boolean attribute
    i++;
    while (/\s/.test(body[i] ?? '')) i++;
    const q = body[i];
    if (q === '"' || q === "'") {
      const close = body.indexOf(q, i + 1);
      if (close < 0) { fail(file, line, `unclosed ${attr} value`); return body.length; }
      const value = body.slice(i + 1, close);
      if (URL_ATTRS.has(attr.toLowerCase()) && (BAD_SCHEME.test(value) || !SAFE_URL.test(value.trim()))) fail(file, line, `${attr}="${value.slice(0, 40)}" must be an https, mailto or site-relative URL`);
      i = close + 1;
    } else if (q === '{') {
      const end = matchBrace(body, i);
      if (end < 0) { fail(file, line, `unclosed {…} in ${attr}`); return body.length; }
      const expr = body.slice(i + 1, end);
      const err = literalError(expr);
      if (err) fail(file, line, `${attr}={…} must be a plain value (string, number, true/false, array or object of those): ${err}`);
      if (URL_ATTRS.has(attr.toLowerCase())) fail(file, line, `${attr} must be a quoted URL, not an expression`);
      i = end + 1;
    } else {
      fail(file, line, `attribute ${attr} needs a quoted value`);
      return i + 1;
    }
  }
}

/** Index of the `}` matching the `{` at `start`, skipping strings and comments; -1 if none. */
function matchBrace(s, start) {
  let depth = 0;
  for (let i = start; i < s.length; i++) {
    const c = s[i];
    if (c === '"' || c === "'" || c === '`') {
      for (i++; i < s.length && s[i] !== c; i++) if (s[i] === '\\') i++;
      continue;
    }
    if (c === '/' && s[i + 1] === '*') { const e = s.indexOf('*/', i + 2); if (e < 0) return -1; i = e + 1; continue; }
    if (c === '/' && s[i + 1] === '/') { const e = s.indexOf('\n', i); if (e < 0) return -1; i = e; continue; }
    if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i;
  }
  return -1;
}

/**
 * Accepts only JSON-like literals: strings in single or double quotes, numbers, true, false, null,
 * arrays and objects (keys as identifiers or strings). Returns an error message, or null if the text is a
 * plain value. No identifiers, calls, operators or template strings, so nothing can run.
 */
function literalError(text) {
  let i = 0;
  const ws = () => { while (/\s/.test(text[i] ?? '')) i++; };
  const value = () => {
    ws();
    const c = text[i];
    if (c === '"' || c === "'") {
      for (i++; i < text.length && text[i] !== c; i++) { if (text[i] === '\\') i++; if (text[i] === '\n') throw new Error('line break inside a string'); }
      if (text[i] !== c) throw new Error('unclosed string');
      i++;
      return;
    }
    if (c === '[') {
      i++; ws();
      if (text[i] === ']') { i++; return; }
      for (;;) { value(); ws(); if (text[i] === ',') { i++; ws(); if (text[i] === ']') { i++; return; } continue; } if (text[i] === ']') { i++; return; } throw new Error(`expected , or ] at "${text.slice(i, i + 12)}"`); }
    }
    if (c === '{') {
      i++; ws();
      if (text[i] === '}') { i++; return; }
      for (;;) {
        ws();
        if (text[i] === '"' || text[i] === "'") value();
        else { const k = text.slice(i).match(/^[A-Za-z_$][\w$]*/); if (!k) throw new Error(`bad key at "${text.slice(i, i + 12)}"`); if (/^(__proto__|constructor|prototype)$/.test(k[0])) throw new Error(`key ${k[0]} isn't allowed`); i += k[0].length; }
        ws(); if (text[i] !== ':') throw new Error('expected : after a key (no shorthand properties)'); i++;
        value(); ws();
        if (text[i] === ',') { i++; ws(); if (text[i] === '}') { i++; return; } continue; }
        if (text[i] === '}') { i++; return; }
        throw new Error(`expected , or } at "${text.slice(i, i + 12)}"`);
      }
    }
    const lit = text.slice(i).match(/^(?:-?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?|true|false|null)(?![\w$])/);
    if (lit) { i += lit[0].length; return; }
    throw new Error(`"${text.slice(i, i + 20).trim()}" is not a plain value`);
  };
  try {
    value(); ws();
    if (i !== text.length) throw new Error(`unexpected "${text.slice(i, i + 20)}"`);
    return null;
  } catch (e) {
    return e.message;
  }
}
