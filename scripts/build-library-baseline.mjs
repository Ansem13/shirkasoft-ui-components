/**
 * Builds `projects/ui-components/src/baseline.css`.
 *
 * The library templates still describe layout with utility class names. To make
 * the published package work without Tailwind, the exact utilities used by
 * those templates are compiled once at development time and committed as plain
 * CSS. The library itself has no Tailwind dependency and consumers never run
 * Tailwind.
 *
 * Run it after changing a template:
 *   pnpm build:baseline
 */
import { rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import postcss from 'postcss';
import tailwindcss from '@tailwindcss/postcss';

const root = path.resolve(import.meta.dirname, '..');
const inputFile = path.join(root, '.baseline.input.css');
const outputFile = path.join(root, 'projects/ui-components/src/baseline.css');
const libraryDir = path.join(root, 'projects/ui-components');

const input = `/* Generated input — see scripts/build-library-baseline.mjs */
@import 'tailwindcss/theme.css' layer(theme);
@import 'tailwindcss/utilities.css' layer(shk-utilities);
@custom-variant dark (&:where(.dark, .dark *));

/* Keep the primary scale bound to the library tokens. */
@theme inline {
  --color-primary-50: var(--shk-primary-50);
  --color-primary-100: var(--shk-primary-100);
  --color-primary-200: var(--shk-primary-200);
  --color-primary-300: var(--shk-primary-300);
  --color-primary-400: var(--shk-primary-400);
  --color-primary-500: var(--shk-primary-500);
  --color-primary-600: var(--shk-primary-600);
  --color-primary-700: var(--shk-primary-700);
  --color-primary-800: var(--shk-primary-800);
  --color-primary-900: var(--shk-primary-900);
  --color-primary-950: var(--shk-primary-950);
}

@source '${libraryDir.replaceAll('\\', '/')}/**/*.{html,ts}';
`;

await writeFile(inputFile, input, 'utf8');

try {
  const result = await postcss([tailwindcss()]).process(input, {
    from: outputFile,
    map: false,
  });

  // Keep only the theme variables that the generated utilities actually use,
  // so importing the baseline never overrides unrelated consumer palettes.
  const ast = postcss.parse(result.css);
  const used = new Set();
  const themeDecls = [];

  ast.walkDecls((decl) => {
    const inTheme = decl.parent?.parent?.type === 'atrule' && decl.parent.parent.params === 'theme';
    if (inTheme) {
      themeDecls.push(decl);
      return;
    }
    for (const match of decl.value.matchAll(/var\((--[\w-]+)/g)) used.add(match[1]);
  });

  let changed = true;
  while (changed) {
    changed = false;
    for (const decl of themeDecls) {
      if (!used.has(decl.prop)) continue;
      for (const match of decl.value.matchAll(/var\((--[\w-]+)/g)) {
        if (!used.has(match[1])) {
          used.add(match[1]);
          changed = true;
        }
      }
    }
  }

  for (const decl of themeDecls) {
    if (!used.has(decl.prop)) decl.remove();
  }

  ast.walkAtRules('layer', (layer) => {
    if (layer.params !== 'theme') return;
    layer.walkRules((rule) => {
      if (rule.nodes.length === 0) rule.remove();
    });
  });

  const css = ast.toString();

  const header = `/* ============================================================
   Shirkasoft UI Components — CSS baseline (generated)
   ------------------------------------------------------------
   Plain CSS snapshot of the utilities used by the library
   templates. Consumers do not need Tailwind.

   Source:   scripts/build-library-baseline.mjs
   Regenerate with: pnpm build:baseline
   Do not edit by hand.
   ============================================================ */

`;

  await writeFile(outputFile, header + css, 'utf8');
  console.log(`baseline.css written: ${((header.length + css.length) / 1024).toFixed(1)} kB`);
} finally {
  await rm(inputFile, { force: true });
}
