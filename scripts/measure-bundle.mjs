#!/usr/bin/env node
/**
 * Measures the real output of the showcase build.
 *
 * Usage:
 *   pnpm build:showcase:stats   # writes dist/showcase/browser-stats.json
 *   pnpm measure                # prints raw / gzip / brotli sizes
 *
 * "Initial" means the files the browser must download before the app can
 * render: main, styles and (when present) polyfills. Lazy route chunks are
 * reported separately because they are not part of first load.
 *
 * Sizes are measured on the bytes on disk. Angular's build table estimates
 * transfer size with brotli, so the `br` column is the closest equivalent.
 */
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve(import.meta.dirname, '..');
const args = process.argv.slice(2);
const dirArg = args.find((arg) => !arg.startsWith('--'));
const dir = path.resolve(dirArg ?? path.join(root, 'dist/showcase/browser'));
const json = args.includes('--json');

const kb = (n) => `${(n / 1000).toFixed(2)} kB`;
const isBundle = (file) => /\.(js|css)$/.test(file) && !file.includes('worker');
const isInitial = (file) =>
  file.startsWith('main-') || file.startsWith('styles-') || file.startsWith('polyfills-');

let files;
try {
  files = readdirSync(dir).filter(isBundle);
} catch {
  console.error(`No build found in ${dir}. Run "pnpm build:showcase:stats" first.`);
  process.exit(1);
}

const rows = files.map((file) => {
  const bytes = readFileSync(path.join(dir, file));
  return {
    file,
    raw: bytes.length,
    gzip: zlib.gzipSync(bytes, { level: 9 }).length,
    brotli: zlib.brotliCompressSync(bytes).length,
  };
});

const initial = rows.filter((row) => isInitial(row.file));
const lazy = rows.filter((row) => !isInitial(row.file));
const total = (list, key) => list.reduce((sum, row) => sum + row[key], 0);

if (json) {
  console.log(
    JSON.stringify(
      {
        dir,
        initial: {
          files: initial,
          raw: total(initial, 'raw'),
          gzip: total(initial, 'gzip'),
          brotli: total(initial, 'brotli'),
        },
        lazy: {
          count: lazy.length,
          raw: total(lazy, 'raw'),
          gzip: total(lazy, 'gzip'),
          brotli: total(lazy, 'brotli'),
        },
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

console.log(`# Initial load (${path.relative(root, dir)})`);
console.log('');
console.log('| File | Raw | Gzip | Brotli |');
console.log('| ---- | ---: | ---: | -----: |');
for (const row of initial) {
  console.log(`| ${row.file} | ${kb(row.raw)} | ${kb(row.gzip)} | ${kb(row.brotli)} |`);
}
console.log(
  `| **Total** | **${kb(total(initial, 'raw'))}** | **${kb(total(initial, 'gzip'))}** | **${kb(total(initial, 'brotli'))}** |`,
);
console.log('');
console.log(`# Lazy chunks`);
console.log('');
console.log(`${lazy.length} chunks · ${kb(total(lazy, 'raw'))} raw · ${kb(total(lazy, 'gzip'))} gzip · ${kb(total(lazy, 'brotli'))} brotli`);
console.log('');
console.log('| Chunk | Raw | Brotli |');
console.log('| ----- | ---: | -----: |');
for (const row of lazy.sort((a, b) => b.raw - a.raw).slice(0, 10)) {
  console.log(`| ${row.file} | ${kb(row.raw)} | ${kb(row.brotli)} |`);
}
