#!/usr/bin/env node
/**
 * Generates `projects/ui-components/icons/icon-data.ts` from the Lucide icon
 * definitions bundled with `@lucide/angular`.
 *
 * Why: importing Lucide *components* pulls one Angular component + template per
 * icon into the bundle (~450 kB raw in the showcase). The icons are static SVG
 * data, so we extract the `node` array once and render it with a tiny directive.
 *
 * Only icons actually referenced by `projects/**` are emitted, so the data stays
 * a few kilobytes. `@lucide/angular` is a devDependency used only by this script;
 * consumers never install it. Re-run after adding `LucideX` imports:
 *
 *   node scripts/generate-icons.mjs
 */
import { readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const source = path.join(root, 'node_modules/@lucide/angular/fesm2022/lucide-angular.mjs');
const output = path.join(root, 'projects/ui-components/icons/icon-data.ts');

/** Recursively lists `.ts` / `.html` files under `dir`. */
function walk(dir, acc = []) {
  for (const entry of readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) {
      if (entry === 'node_modules' || entry === 'dist' || entry === '.angular') continue;
      walk(full, acc);
    } else if (/\.(ts|html)$/.test(entry)) {
      acc.push(full);
    }
  }
  return acc;
}

// Skip the generated file itself so icons that are no longer imported anywhere
// are dropped on the next run instead of keeping themselves alive.
const files = walk(path.join(root, 'projects')).filter((file) => file !== output);

/** Component names (`LucidePlus`) referenced by the app/library. */
const used = new Set();
for (const file of files) {
  const text = readFileSync(file, 'utf8');
  for (const match of text.matchAll(/\b(Lucide[A-Z][A-Za-z0-9]*)\b/g)) used.add(match[1]);
}
used.delete('LucideDynamicIcon');
used.delete('LucideIconBase');
used.delete('LucideIconData');

const bundle = readFileSync(source, 'utf8');

/** Extracts the `static icon = {...}` literal of every Lucide class. */
function extractIcons(text) {
  const icons = new Map();
  const classRe = /var (Lucide[A-Za-z0-9]+) = class \1 extends LucideIconBase \{/g;
  for (const match of text.matchAll(classRe)) {
    const start = match.index + match[0].length;
    const iconAt = text.indexOf('static icon = ', start);
    if (iconAt === -1) continue;
    const literalStart = text.indexOf('{', iconAt);
    let depth = 0;
    let end = -1;
    for (let i = literalStart; i < text.length; i += 1) {
      const char = text[i];
      if (char === '{') depth += 1;
      else if (char === '}') {
        depth -= 1;
        if (depth === 0) {
          end = i + 1;
          break;
        }
      }
    }
    if (end === -1) continue;
    const literal = text.slice(literalStart, end);
    // The literal is plain data (strings, numbers, arrays); safe to evaluate.
    const data = new Function(`return (${literal});`)();
    icons.set(match[1], data);
  }
  return icons;
}

const icons = extractIcons(bundle);

// Lucide also ships backwards-compatible aliases (`const LucideTrash2 = LucideTrash`).
for (const match of bundle.matchAll(/const (Lucide[A-Za-z0-9]+) = (Lucide[A-Za-z0-9]+);/g)) {
  const [, alias, target] = match;
  if (icons.has(alias)) continue;
  if (icons.has(target)) icons.set(alias, icons.get(target));
}

const missing = [...used].filter((name) => !icons.has(name)).sort();
if (missing.length) {
  console.error(`Missing icon definitions: ${missing.join(', ')}`);
  process.exit(1);
}

/** Strips the tracking `key` entries, which are not needed to render. */
function compact(node) {
  return node.map(([tag, attrs]) => {
    const clean = {};
    for (const [key, value] of Object.entries(attrs)) {
      if (key === 'key') continue;
      clean[key] = value;
    }
    return Object.keys(clean).length ? [tag, clean] : [tag];
  });
}

const names = [...used].sort();
const entries = names.map((name) => {
  const data = icons.get(name);
  const node = compact(data.node);
  return `  /** ${data.name} */\n  ${name}: ${JSON.stringify(node)},`;
});

const header = `/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 *
 * Run \`node scripts/generate-icons.mjs\` after adding new \`LucideX\` imports.
 *
 * Lucide icons as plain SVG data instead of Angular components: same visual
 * output, a fraction of the bundle. The exported \`LucideX\` names are kept so
 * existing imports keep working.
 */
import type { IconNode } from './icon.directive';

`;

const byName = [...new Set(names.map((name) => icons.get(name).name))]
  .sort()
  .map((iconName) => {
    const componentName = names.find((name) => icons.get(name).name === iconName);
    return `  '${iconName}': ${componentName},`;
  });

const body = `/** Icon node data keyed by Lucide component name. */
export const ICON_NODES = {
${entries.join('\n')}
} as const satisfies Record<string, IconNode>;

${names.map((name) => `/** \`${icons.get(name).name}\` icon data. */\nexport const ${name}: IconNode = ICON_NODES.${name};`).join('\n')}

/** Icon node data keyed by Lucide kebab-case name (\`getIcon('chevron-down')\`). */
export const ICON_BY_NAME: Record<string, IconNode> = {
${byName.join('\n')}
};
`;

writeFileSync(output, header + body);
console.log(`Wrote ${names.length} icons to ${path.relative(root, output)} (${(header.length + body.length) / 1024 | 0} kB)`);
