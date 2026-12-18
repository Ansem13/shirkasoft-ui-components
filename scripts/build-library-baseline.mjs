/**
 * Builds `projects/ui-components/src/baseline.css`.
 *
 * DEPRECATED from v2.3.0.
 *
 * The baseline is now frozen: no Tailwind 4 regeneration happens here.
 * The file stays committed only for backwards compatibility with consumers
 * that import `theme.css`. It will be removed entirely in v3.0.0,
 * together with this script.
 *
 * Components no longer depend on global utilities: their layout lives
 * in their own component styles (`styles:` / `styleUrls`).
 *
 * Run `pnpm build:baseline` has no effect.
 */
import { writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const outputFile = path.join(root, 'projects/ui-components/src/baseline.css');

const css = fsRead(outputFile);
if (!css.includes('DEPRECATED')) {
  console.error('[deprecated] build-library-baseline.mjs no longer regenerates baseline.css.');
  console.error('[deprecated] baseline.css is frozen since v2.3.0 and will be removed in v3.0.0.');
  console.error('[deprecated] Components use their own component styles instead of global utilities.');
} else {
  console.log('[deprecated] build-library-baseline.mjs is a no-op since v2.3.0.');
  console.log('[deprecated] baseline.css is frozen and will be removed in v3.0.0.');
}
process.exit(0);

function fsRead(file) {
  try {
    return require('node:fs').readFileSync(file, 'utf8');
  } catch {
    return '';
  }
}
