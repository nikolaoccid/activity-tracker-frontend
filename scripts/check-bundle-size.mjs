#!/usr/bin/env node
// Fails when the production bundle outgrows bundle-budget.json. Run after `npm run build`.
//   entryGzipKB    gzip size of the script index.html loads first (what a first visit always downloads)
//   totalJsGzipKB  gzip size of every JS chunk together
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { gzipSync } from 'node:zlib';

const dist = new URL('../dist/', import.meta.url).pathname;
const budget = JSON.parse(readFileSync(new URL('../bundle-budget.json', import.meta.url), 'utf8'));

const kb = (bytes) => bytes / 1024;
const gzipKB = (file) => kb(gzipSync(readFileSync(file)).length);

const html = readFileSync(join(dist, 'index.html'), 'utf8');
const entry = html.match(/<script[^>]+src="\/(assets\/[^"]+\.js)"/)?.[1];
if (!entry) {
  console.error('size: no entry script found in dist/index.html. Did you run `npm run build`?');
  process.exit(2);
}

const chunks = readdirSync(join(dist, 'assets')).filter((name) => name.endsWith('.js'));
const entryKB = gzipKB(join(dist, entry));
const totalKB = chunks.reduce((sum, name) => sum + gzipKB(join(dist, 'assets', name)), 0);

const rows = [
  ['entry chunk', entryKB, budget.entryGzipKB],
  ['all JS chunks', totalKB, budget.totalJsGzipKB],
];
let failed = false;
for (const [name, size, limit] of rows) {
  const ok = size <= limit;
  failed ||= !ok;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${size.toFixed(1)} kB gzip (budget ${limit} kB)`);
}
process.exit(failed ? 1 : 0);
