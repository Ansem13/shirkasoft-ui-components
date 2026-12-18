/**
 * Reporte exacto: clases de baseline.css usadas por cada componente y sus declaraciones CSS.
 * Uso: node scripts/report-baseline-usage.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import postcss from 'postcss';

const libRoot = 'projects/ui-components';
const baselineCss = fs.readFileSync(path.join(libRoot, 'src/baseline.css'), 'utf8');
const ast = postcss.parse(baselineCss);

// Índice clase → reglas dentro de @layer shk-utilities
const layer = ast.nodes.find(n => n.type === 'atrule' && n.name === 'layer' && n.params === 'shk-utilities');
const classRules = new Map();
for (const r of layer.nodes) {
  const rules = r.type === 'rule' ? [r] : [];
  if (r.type === 'atrule') r.walkRules(x => rules.push(x));
  for (const rule of rules) {
    for (const m of rule.selector.matchAll(/\.((?:\\.|[A-Za-z0-9_-])+)/g)) {
      const cls = m[1].replace(/\\(.)/g, '$1');
      if (['dark', 'group', 'peer'].includes(cls)) continue;
      if (!classRules.has(cls)) classRules.set(cls, []);
      classRules.get(cls).push(rule);
    }
  }
}

// Escanear fuentes de componentes
const files = [];
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(html|ts)$/.test(e.name) && !e.name.endsWith('.spec.ts')) files.push(p);
  }
})(libRoot);

function stripComments(s, isTs) {
  if (!isTs) return s.replace(/<!--[\s\S]*?-->/g, '');
  return s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/(^|[^:])\/\/.*$/gm, '$1');
}

const componentClasses = new Map(); // cls → Set<file>
function add(cls, file) {
  if (!classRules.has(cls)) return;
  if (!componentClasses.has(cls)) componentClasses.set(cls, new Set());
  componentClasses.get(cls).add(file);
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
function addClassList(a, file) { for (const t of splitClassList(a)) { if (t.includes('{{') || t.includes('}}')) continue; add(t, file); } }
function addExprStrings(expr, file) {
  for (const m of expr.matchAll(/(['"`])((?:\\.|(?!\1)[^\\])*?)\1/g)) {
    addClassList(m[2].replace(/\$\{[^}]*\}/g, ' '), file);
  }
}

for (const file of files) {
  const s = stripComments(fs.readFileSync(file, 'utf8'), file.endsWith('.ts'));
  for (const m of s.matchAll(/(?<![\w:-])class="([^"]*)"/g)) addClassList(m[1], file);
  for (const m of s.matchAll(/\[class\.([A-Za-z0-9_\\:\[\]\/.-]+)\]/g)) add(m[1], file);
  for (const m of s.matchAll(/\[ngClass\]="([^"]*)"/g)) addExprStrings(m[1], file);
  for (const m of s.matchAll(/\[class\]="([^"]*)"/g)) addExprStrings(m[1], file);
}
const falsePos = new Set(['table', 'resize']);
const classLike = t => /^[-A-Za-z0-9_@:/\\.\[\]()#%,!]+$/.test(t);
for (const file of files.filter(f => f.endsWith('.ts'))) {
  const s = stripComments(fs.readFileSync(file, 'utf8'), true);
  for (const m of s.matchAll(/(['"`])([^'"`\n]{1,300})\1/g)) {
    const content = m[2];
    const toks = content.replace(/\$\{[^}]*\}/g, ' ').split(/\s+/).filter(Boolean);
    const hits = toks.filter(t => classRules.has(t) && !falsePos.has(t));
    if (!hits.length) continue;
    const cl = toks.filter(classLike).length;
    if (!toks.every(classLike) && (hits.length < 2 || cl / toks.length < 0.8)) continue;
    for (const h of hits) add(h, file);
  }
}

// Declaraciones por clase (unique prop:value + important flag)
function declsFor(cls) {
  const pairs = new Map();
  for (const rule of classRules.get(cls)) {
    const walk = (node) => {
      if (node.type === 'decl') {
        pairs.set(node.prop, { value: node.value, important: !!node.important });
      }
    };
    if (rule.nodes) rule.nodes.forEach(n => {
      if (n.type === 'decl') walk(n);
      else if (n.type === 'atrule' && n.nodes) n.nodes.forEach(walk);
    });
  }
  return pairs;
}

// Reporte por componente
const perComponent = new Map(); // file → Map<cls, decls>
for (const [cls, files] of componentClasses) {
  for (const f of files) {
    if (!perComponent.has(f)) perComponent.set(f, new Map());
    perComponent.get(f).set(cls, declsFor(cls));
  }
}

let totalUsed = componentClasses.size;
let totalDecls = 0;
for (const [, map] of perComponent) {
  for (const pairs of map.values()) totalDecls += pairs.size;
}

console.log(`=== REPORTE BASELINE CSS (2.3.0 deprecación) ===`);
console.log(`Clases utilidad en baseline: ${classRules.size}`);
console.log(`Clases usadas por la librería: ${totalUsed}`);
console.log(`Pares propiedad:valor únicos usados: ${totalDecls}`);
console.log(`Clases sin usar: ${classRules.size - totalUsed}`);
console.log('');

for (const [file, map] of [...perComponent.entries()].sort((a, b) => b[1].size - a[1].size)) {
  console.log(`\n### ${file} — ${map.size} clases del baseline`);
  for (const [cls, pairs] of map) {
    const declStr = [...pairs.entries()].map(([p, v]) => `  ${p}: ${v.value}${v.important ? ' !important' : ''};`).join('\n');
    console.log(`${cls} {`);
    console.log(declStr);
    console.log(`}`);
  }
}
