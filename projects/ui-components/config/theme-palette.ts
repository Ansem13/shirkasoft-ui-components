/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 *
 * Builds the `--shk-primary-*` scale from a single color with CSS `color-mix()`,
 * so the browser derives every shade and no color math ships in JavaScript.
 */

/** A theme registered with `withTheme({ themes })`. */
export interface ShkCustomTheme {
  /** Main brand color (hex). It becomes `--shk-primary-600`, the shade buttons use. */
  primary: string;
  /** Name shown in settings screens. Defaults to the theme key. */
  label?: string;
  /** Extra CSS custom properties for the theme, e.g. `{ '--shk-surface-50': '#f8fafc' }`. */
  vars?: Readonly<Record<`--shk-${string}`, string>>;
}

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;
const THEME_NAME = /^[a-z][a-z0-9-]*$/i;
const CSS_VAR_NAME = /^--shk-[a-z0-9-]+$/i;

/** How much of the base color each shade keeps, mixed with white (light) or black (dark). */
const SHADES: readonly [shade: number, base: number, mixWith: 'white' | 'black' | null][] = [
  [50, 6, 'white'],
  [100, 12, 'white'],
  [200, 24, 'white'],
  [300, 42, 'white'],
  [400, 66, 'white'],
  [500, 85, 'white'],
  [600, 100, null],
  [700, 84, 'black'],
  [800, 68, 'black'],
  [900, 54, 'black'],
  [950, 36, 'black'],
];

/** Custom properties a primary color controls (the scale + the decorative accent). */
export const PRIMARY_VARS: readonly string[] = [
  ...SHADES.map(([shade]) => `--shk-primary-${shade}`),
  '--shk-emerald-400',
  '--shk-emerald-600',
  '--shk-emerald-700',
];

/** Throws when `color` is not a hex color. */
export function assertHexColor(color: string, where: string): void {
  if (!HEX.test(color)) {
    throw new Error(`[shk-config] ${where}: "${color}" is not a hex color such as #2563eb.`);
  }
}

/** `--shk-primary-50` … `--shk-primary-950` (and the accent vars) derived from one color. */
export function primaryScale(color: string): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [shade, base, mixWith] of SHADES) {
    vars[`--shk-primary-${shade}`] = mixWith
      ? `color-mix(in oklab, ${color} ${base}%, ${mixWith})`
      : color;
  }
  // Themes keep the decorative gradient in the accent color.
  vars['--shk-emerald-400'] = vars['--shk-primary-400'];
  vars['--shk-emerald-600'] = vars['--shk-primary-600'];
  vars['--shk-emerald-700'] = vars['--shk-primary-700'];
  return vars;
}

/** Normalizes `'#2563eb' | { primary }` and validates name and colors. */
export function normalizeCustomTheme(name: string, theme: string | ShkCustomTheme): ShkCustomTheme {
  if (!THEME_NAME.test(name)) {
    throw new Error(
      `[shk-config] Theme name "${name}" must start with a letter and contain only letters, digits and dashes.`,
    );
  }
  const normalized = typeof theme === 'string' ? { primary: theme } : theme;
  assertHexColor(normalized.primary, `theme "${name}"`);
  for (const [prop, value] of Object.entries(normalized.vars ?? {})) {
    // The values are written into a CSS rule: reject anything that could end it.
    if (!CSS_VAR_NAME.test(prop) || typeof value !== 'string' || /[;{}<>]/.test(value)) {
      throw new Error(
        `[shk-config] theme "${name}": invalid variable ${prop}: ${String(value)} (names are --shk-…; values cannot contain ; { } < >).`,
      );
    }
  }
  return normalized;
}

/** CSS rule that activates a custom theme through `<html data-shk-theme="name">`. */
export function customThemeCss(name: string, theme: ShkCustomTheme, attribute: string): string {
  const vars = { ...primaryScale(theme.primary), ...(theme.vars ?? {}) };
  const body = Object.entries(vars)
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join('\n');
  return `[${attribute}='${name}'] {\n${body}\n}`;
}

/** Neutral palettes for `theme.surface` (Tailwind scales, 50 … 900). */
export const SURFACE_PALETTES: Readonly<Record<string, { label: string; scale: readonly string[] }>> = {
  slate: {
    label: 'Slate',
    scale: ['#f8fafc', '#f1f5f9', '#e2e8f0', '#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155', '#1e293b', '#0f172a'],
  },
  gray: {
    label: 'Gray',
    scale: ['#f9fafb', '#f3f4f6', '#e5e7eb', '#d1d5db', '#9ca3af', '#6b7280', '#4b5563', '#374151', '#1f2937', '#111827'],
  },
  zinc: {
    label: 'Zinc',
    scale: ['#fafafa', '#f4f4f5', '#e4e4e7', '#d4d4d8', '#a1a1aa', '#71717a', '#52525b', '#3f3f46', '#27272a', '#18181b'],
  },
  neutral: {
    label: 'Neutral',
    scale: ['#fafafa', '#f5f5f5', '#e5e5e5', '#d4d4d4', '#a3a3a3', '#737373', '#525252', '#404040', '#262626', '#171717'],
  },
  stone: {
    label: 'Stone',
    scale: ['#fafaf9', '#f5f5f4', '#e7e5e4', '#d6d3d1', '#a8a29e', '#78716c', '#57534e', '#44403c', '#292524', '#1c1917'],
  },
};

const SURFACE_STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as const;

/**
 * CSS for every surface palette, activated with `<html data-shk-surface="slate">`.
 * Dark mode uses the reversed scale (50 ↔ 900), like the built-in themes. The
 * doubled attribute selector out-ranks the theme packs (`html.dark[data-shk-theme]`).
 */
export function surfaceCss(attribute = 'data-shk-surface'): string {
  return Object.entries(SURFACE_PALETTES)
    .map(([name, { scale }]) => {
      const sel = `html[${attribute}='${name}'][${attribute}]`;
      const light = SURFACE_STEPS.map((step, i) => `--shk-surface-${step}: ${scale[i]};`).join(' ');
      const dark = SURFACE_STEPS.map((step, i) => `--shk-surface-${step}: ${scale[9 - i]};`).join(' ');
      return (
        `${sel} { ${light} --shk-scrollbar-thumb: ${scale[3]}; --shk-scrollbar-thumb-hover: ${scale[4]}; }\n` +
        `html.dark[${attribute}='${name}'][${attribute}] { ${dark} --shk-scrollbar-thumb: ${scale[6]}; --shk-scrollbar-thumb-hover: ${scale[5]}; }`
      );
    })
    .join('\n');
}

/** A selectable combination shown as a preset: a theme pack and its colors. */
export interface ShkThemePreset {
  /** Theme name (`theme.name`). */
  name: string;
  label: string;
  /** Its primary color (`--shk-primary-600`). */
  primary: string;
  /** Its surface palette (a `SURFACE_PALETTES` key), or '' when it has its own. */
  surface: string;
}

/** The built-in theme packs as presets. */
export const BUILT_IN_PRESETS: readonly ShkThemePreset[] = [
  { name: 'default', label: 'Esmeralda', primary: '#059669', surface: 'zinc' },
  { name: 'ocean', label: 'Océano', primary: '#0284c7', surface: 'slate' },
  { name: 'violet', label: 'Violeta', primary: '#7c3aed', surface: 'zinc' },
  { name: 'sunset', label: 'Atardecer', primary: '#ea580c', surface: 'stone' },
];
