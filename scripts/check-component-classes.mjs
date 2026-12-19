/**
 * Auditoría de clases CSS utilizadas por los componentes de la librería.
 *
 * Extrae todas las clases que aparecen en:
 *   - `class="..."` en templates HTML e inline TS
 *   - `[class.x]`, `[class]`, `[ngClass]`
 *   - `host: { class: ... }`
 *   - strings de listas de clases escritas a mano en TypeScript
 *
 * Y verifica que cada una esté definida en el CSS publicado:
 *   - projects/ui-components/src/tokens.css        (variables y utilidades shk-*)
 *   - projects/ui-components/src/theme.css         (importa tokens)
 *   - projects/ui-components/src/themes/*.css      (paletas por tema)
 *   - styles encapsulados de cada componente (styles: / styleUrls)
 *
 * Si falta alguna clase definida, el proceso termina con error (exit 1).
 *
 * Uso: node scripts/check-component-classes.mjs [--write-missing]
 */
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

const libRoot = 'projects/ui-components';
const cssDir = path.join(libRoot, 'src');

const publicCssFiles = [
  'tokens.css',
  'theme.css',
  ...fs.readdirSync(path.join(cssDir, 'themes')).filter(f => f.endsWith('.css')).map(f => `themes/${f}`),
];

// Índice de clases definidas en el CSS público (solo .nombre, no custom properties --*)
const definedClasses = new Map(); // cls → { files: Set, rules: string[] }
function registerRule(file, selector) {
  for (const m of selector.matchAll(/\.((?:\\.|[A-Za-z0-9_-])+)/g)) {
    const cls = m[1].replace(/\\(.)/g, '$1');
    // Skip pseudo-element/pseudo-class suffixes captured as part of selector
    if (!cls) continue;
    if (!definedClasses.has(cls)) definedClasses.set(cls, { files: new Set(), rules: [] });
    definedClasses.get(cls).files.add(file);
  }
}

for (const file of publicCssFiles) {
  const css = fs.readFileSync(path.join(cssDir, file), 'utf8');
  const ast = postcss.parse(css);
  ast.walkRules(rule => {
    if (rule.selector) registerRule(file, rule.selector);
  });
}

// Índice de clases definidas dentro de componentes (styles: / styleUrls)
const componentFiles = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|css)$/.test(e.name) && !e.name.endsWith('.spec.ts')) componentFiles.push(p);
  }
})(libRoot);

const componentDefined = new Map(); // cls → file
function stripComments(s, isTs) {
  if (!isTs) return s.replace(/<!--[\s\S]*?-->/g, '');
  return s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}
function extractStylesCss(s) {
  const out = [];
  const re = /styles:\s*\[/g;
  let m;
  while ((m = re.exec(s))) {
    let i = m.index + m[0].length;
    let depth = 1;
    let quote = null;
    let start = i;
    while (i < s.length && depth > 0) {
      const ch = s[i];
      if (quote) {
        if (ch === '\\') i++;
        else if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'" || ch === '`') {
        quote = ch;
      } else if (ch === '[') depth++;
      else if (ch === ']') depth--;
      i++;
    }
    out.push(s.slice(start, i - 1));
    re.lastIndex = i;
  }
  return out.join('\n');
}
for (const file of componentFiles) {
  const isTs = file.endsWith('.ts');
  const raw = fs.readFileSync(file, 'utf8');
  const s = stripComments(raw, isTs);
  let css = extractStylesCss(s);
  // Shared style constants (`const FIELD_STYLES = \`…\``) used in styles: [].
  for (const m of s.matchAll(/const\s+[A-Z0-9_]*STYLES\s*=\s*`([\s\S]*?)`/g)) css += '\n' + m[1];
  if (!css.trim() && file.endsWith('.css')) css = s;
  if (!css.trim()) continue;
  for (const m of css.matchAll(/([^{]+)\s*\{/g)) {
    const selector = m[1];
    for (const cm of selector.matchAll(/\.((?:\\.|[A-Za-z0-9_-])+)/g)) {
      const cls = cm[1].replace(/\\(.)/g, '$1');
      if (!componentDefined.has(cls)) componentDefined.set(cls, file);
    }
  }
}

// Patrón de nombre de clase CSS válido.
// Permite: nombres planos, variantes (dark:, hover:, lg:, ...), valores arbitrarios ([...]),
// valores con opacidad (bg-black/40), !important-shorthand (!w-32).
// Excluye custom properties (--shk-*), tokens sueltos (_ / -) y ruido de strings.
const CLASS_TOKEN = /^(?:[A-Za-z_!]|-(?=[A-Za-z0-9]))[\w\[\]:/.\-!%]*$/;
const isClassToken = t =>
  CLASS_TOKEN.test(t) &&
  t.length > 1 &&
  !t.includes('--') &&
  !t.startsWith('--') &&
  t !== '_' &&
  t !== '-';

// Extracción de clases usadas
const usedClasses = new Map(); // cls → { files: Set, sources: Set }
function addUsed(cls, file, source) {
  if (!isClassToken(cls)) return;
  if (!usedClasses.has(cls)) usedClasses.set(cls, { files: new Set(), sources: new Set() });
  usedClasses.get(cls).files.add(file);
  usedClasses.get(cls).sources.add(source);
}
function splitClassList(a) {
  let d = 0, cur = '', out = [];
  for (const ch of a) {
    if ('[('.includes(ch)) d++;
    if ('])'.includes(ch)) d--;
    if (/\s/.test(ch) && d === 0) { if (cur) { out.push(cur); cur = ''; } }
    else cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}
function addClassList(a, file, source) {
  for (const t of splitClassList(a)) {
    if (t.includes('{{') || t.includes('}}')) continue;
    addUsed(t, file, source);
  }
}
function addExprStrings(expr, file, source) {
  for (const m of expr.matchAll(/(['"`])((?:\\.|(?!\1)[^\\])*?)\1/g)) {
    addClassList(m[2].replace(/\$\{[^}]*\}/g, ' '), file, source);
  }
}

for (const file of componentFiles) {
  const isTs = file.endsWith('.ts');
  const s = stripComments(fs.readFileSync(file, 'utf8'), isTs);
  for (const m of s.matchAll(/(?<![\w:-])class="([^"]*)"/g)) addClassList(m[1], file, 'template');
  for (const m of s.matchAll(/\[class\.([A-Za-z0-9_\\:\[\]\/.-]+)\]/g)) addUsed(m[1], file, 'class.binding');
  for (const m of s.matchAll(/\[ngClass\]="([^"]*)"/g)) addExprStrings(m[1], file, 'ngClass');
  for (const m of s.matchAll(/\[class\]="([^"]*)"/g)) addExprStrings(m[1], file, 'class.expr');
  const hostMatch = s.match(/host\s*:\s*\{[\s\S]*?\}/);
  if (hostMatch) {
    const hostBody = hostMatch[0];
    for (const m of hostBody.matchAll(/"class"\s*:\s*(['"`])((?:\\.|(?!\1)[^\\])*?)\1/g)) {
      addClassList(m[2], file, 'host.class');
    }
  }
}

// Strings de listas de clases escritas a mano en TS.
// Solo se cuentan como clases usadas los tokens que realmente existen en CSS
// (público o dentro de componentes), para no tragar texto de UI.
const falsePos = new Set(['resize']);
for (const file of componentFiles.filter(f => f.endsWith('.ts'))) {
  const s = stripComments(fs.readFileSync(file, 'utf8'), true);
  for (const m of s.matchAll(/(['"`])([^'"`\n]{1,300})\1/g)) {
    const content = m[2];
    const toks = content.replace(/\$\{[^}]*\}/g, ' ').split(/\s+/).filter(Boolean);
    const hits = toks.filter(t =>
      isClassToken(t) && !falsePos.has(t) &&
      (definedClasses.has(t) || componentDefined.has(t)) &&
      // Un string de TS de un solo token solo se considera clase si parece
      // nombre de utilidad (lleva -, :, [, /, _ o !), no una palabra suelta
      // como 'grid' (valor de aria-haspopup) o 'hidden' (valor de style).
      (toks.length > 1 || /[-:\[\]/_!]/.test(t))
    );
    if (!hits.length) continue;
    for (const h of hits) addUsed(h, file, 'ts.string');
  }
}

// También se consideran "definidas" las clases que aparecen como claves de objetos de estilo dinámico
// (ya cubiertas por componentDefined / definedClasses). No se auditan como usadas si solo están en estilos.

const missing = [];
for (const [cls, info] of usedClasses) {
  const defined = definedClasses.has(cls) || componentDefined.has(cls);
  if (!defined) missing.push({ cls, files: [...info.files], sources: [...info.sources] });
}

missing.sort((a, b) => a.cls.localeCompare(b.cls));

console.log(`Clases usadas en componentes: ${usedClasses.size}`);
console.log(`Clases definidas en CSS público: ${definedClasses.size}`);
console.log(`Clases definidas dentro de componentes (styles): ${componentDefined.size}`);
console.log(`Clases USADAS PERO NO DEFINIDAS en CSS publicado: ${missing.length}`);

if (missing.length) {
  console.log('\nCLASES FALTANTES (definirlas en CSS de componente o eliminar su uso):');
  for (const m of missing) {
    console.log(`  ${m.cls}`);
    for (const f of m.files) console.log(`      ${f} (${m.sources.join(', ')})`);
  }
  if (process.argv.includes('--write-missing')) {
    fs.writeFileSync('scripts/class-audit-missing.json', JSON.stringify(missing, null, 2));
    console.log('\nEscrito scripts/class-audit-missing.json');
  }
  process.exit(1);
}

console.log('\n✓ Todas las clases usadas están definidas en el CSS publicado.');
