/**
 * Tests for the free tools' pure logic (src/lib/tools/*.ts). Run with `npm run test:tools`.
 * Node strips the TypeScript types itself, so the modules are imported as they are.
 */
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { dirname, join } from 'node:path';

const dir = join(dirname(fileURLToPath(import.meta.url)), 'tools-tests');
let failed = 0;
let passed = 0;

globalThis.test = async (name, fn) => {
  try {
    await fn(assert);
    passed++;
  } catch (e) {
    failed++;
    console.error(`✗ ${name}\n  ${e.message.split('\n').join('\n  ')}`);
  }
};

for (const file of readdirSync(dir).filter((f) => f.endsWith('.test.mjs')).sort()) {
  await import(pathToFileURL(join(dir, file)).href);
}

console.log(`${passed} passed, ${failed} failed`);
if (failed) process.exit(1);
