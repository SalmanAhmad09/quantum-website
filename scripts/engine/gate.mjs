#!/usr/bin/env node
/**
 * The checkpoint between "the engine edited files" and "a pull request exists". Deterministic: it decides
 * from git, never from what the engine says it did.
 *
 *   node scripts/engine/gate.mjs           draft job, after the engine ran: checks the working tree and
 *                                          writes .engine/engine.patch + .engine/changed-files.txt
 *   node scripts/engine/gate.mjs --staged  publish job, after `git apply --index`: checks the staged patch
 *
 * Fails (exit 1) when the engine touched anything outside the files it may change, deleted or renamed a
 * file, set `reviewedBy` (only a person may), or changed an article without writing a PR title and body.
 * A title that is too long or runs over one line is trimmed, not failed.
 * Sets `changed=true|false` for later workflow steps: false when no article changed (a skip day).
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { ROOT, setOutput, summary } from './lib.mjs';

const ENGINE_MAY_CHANGE = [
  /^src\/content\/(guides|learn|compare)\/[a-z0-9]+(?:-[a-z0-9]+)*\.mdx$/,
  /^docs\/engine\/[A-Za-z0-9_-]+\.(md|txt)$/,
  /^docs\/VERIFIED-FACTS\.md$/,
];
const ARTICLE = ENGINE_MAY_CHANGE[0];
const TITLE_MAX = 120;
const staged = process.argv.includes('--staged');
const git = (...args) => execFileSync('git', args, { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
const problems = [];

// Every change, including untracked files, as "XY path" (porcelain v1, NUL-separated so odd names can't confuse us).
const entries = git('status', '--porcelain=v1', '-z', '--untracked-files=all').split('\0').filter(Boolean);
const changes = [];
for (let i = 0; i < entries.length; i++) {
  const code = entries[i].slice(0, 2), file = entries[i].slice(3);
  if (code[0] === 'R' || code[0] === 'C') { problems.push(`renamed or copied: ${file} (from ${entries[++i]})`); continue; }
  // .engine/ is the draft job's git-ignored scratch output. In the publish job nothing there may be staged.
  if (file.startsWith('.engine/') && !staged) continue;
  changes.push({ code, file });
}

for (const { code, file } of changes) {
  if (code.includes('D')) problems.push(`deleted: ${file} (the engine never deletes files)`);
  else if (!ENGINE_MAY_CHANGE.some((re) => re.test(file))) problems.push(`outside what the engine may change: ${file}`);
  if (staged && code[1] !== ' ') problems.push(`not part of the applied patch: ${file}`);
  const abs = path.join(ROOT, file);
  if (fs.existsSync(abs) && fs.lstatSync(abs).isSymbolicLink()) problems.push(`symlink: ${file}`);
}

const articles = changes.filter((c) => ARTICLE.test(c.file) && !c.code.includes('D')).map((c) => c.file);

if (!problems.length && changes.length) {
  // Stage exactly the allowed files and inspect the real diff.
  if (!staged) git('add', '--', ...changes.map((c) => c.file));
  const diff = git('diff', '--cached', '--no-color', '--unified=0');
  for (const m of diff.matchAll(/^\+\s*["']?reviewedBy["']?\s*:/gm)) problems.push(`sets reviewedBy (only a person who reviewed the page may): ${diff.slice(0, m.index).match(/^\+\+\+ b\/(.*)$/gm)?.pop()?.slice(6) ?? '?'}`);
  if (/^\+\s*["']?assisted["']?\s*:\s*["']?(false|no|off)\b/im.test(diff)) problems.push('sets assisted: false (engine-written pages are AI-assisted)');
  if (/^\+\s*["']?draft["']?\s*:\s*["']?(true|yes|on)\b/im.test(diff)) problems.push('marks a page as a draft (open no pull request for drafts)');
}

if (articles.length && !staged) {
  // The title is tidied here, not judged: a title a few characters long used to fail the whole run and
  // throw away a finished draft. First non-empty line, single spaces, cut at a word.
  const titleFile = path.join(ROOT, '.engine/pr-title.txt');
  const written = fs.existsSync(titleFile) ? fs.readFileSync(titleFile, 'utf8') : '';
  let title = (written.split(/\r?\n/).find((l) => l.trim()) ?? '').replace(/[\u0000-\u001f\u007f]/g, ' ').replace(/\s+/g, ' ').trim();
  // Measured in bytes, because the publish job's `cut -c1-120` counts bytes and must never split a character.
  const bytes = (t) => Buffer.byteLength(t);
  if (bytes(title) > TITLE_MAX) {
    let words = title.split(' ');
    while (words.length > 1 && bytes(words.join(' ') + '…') > TITLE_MAX) words.pop();
    title = words.join(' ').replace(/[\s,;:(\-]+$/, '');
    while (bytes(title + '…') > TITLE_MAX) title = [...title].slice(0, -1).join('');
    title += '…';
  }
  if (title && title !== written.trim()) {
    fs.writeFileSync(titleFile, title + '\n');
    console.log('Tidied .engine/pr-title.txt to one line that fits.');
  }
  const body = fs.existsSync(path.join(ROOT, '.engine/pr-body.md')) ? fs.readFileSync(path.join(ROOT, '.engine/pr-body.md'), 'utf8').trim() : '';
  if (!title) problems.push('.engine/pr-title.txt is missing or empty');
  if (body.length < 200) problems.push('.engine/pr-body.md is missing or too short for a reviewer to work from');
}

if (problems.length) {
  console.error('Engine gate failed:\n' + problems.map((p) => `  - ${p}`).join('\n'));
  summary('### Engine gate failed\n\n' + problems.map((p) => `- ${p}`).join('\n'));
  setOutput('changed', 'false');
  process.exit(1);
}

if (!articles.length) {
  const why = fs.existsSync(path.join(ROOT, '.engine/skip.md')) ? fs.readFileSync(path.join(ROOT, '.engine/skip.md'), 'utf8').trim() : 'The engine changed no article and left no reason.';
  console.log('No article changed: nothing to publish.\n' + why);
  summary(`### No article today\n\n${why}`);
  setOutput('changed', 'false');
  process.exit(0);
}

if (!staged) {
  fs.mkdirSync(path.join(ROOT, '.engine'), { recursive: true });
  fs.writeFileSync(path.join(ROOT, '.engine/engine.patch'), git('diff', '--cached', '--binary', '--no-color'));
  fs.writeFileSync(path.join(ROOT, '.engine/changed-files.txt'), changes.map((c) => c.file).join('\n') + '\n');
}
console.log(`Engine gate passed: ${changes.length} file(s), ${articles.length} article(s):\n` + changes.map((c) => `  ${c.code} ${c.file}`).join('\n'));
summary(`### Engine gate passed\n\n${changes.map((c) => `- \`${c.code.trim() || 'M'}\` ${c.file}`).join('\n')}`);
setOutput('changed', 'true');
