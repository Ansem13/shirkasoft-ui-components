/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 *
 * Builds the `--shk-primary-*` scale from a single color with CSS `color-mix()`,
 * so the browser derives every shade and no color math ships in JavaScript.
 *
 * A theme pack is plain data (`vars` + `darkVars`), not a CSS file: the
 * stylesheet is generated at runtime, so `theme.name` works in any build
 * without importing `themes/*.css`. The published CSS files are still shipped
 * for apps that prefer a static import.
 */

/** A theme pack: a primary color, an optional surface palette and overrides. */
export interface ShkCustomTheme {
  /** Main brand color (hex). It becomes `--shk-primary-600`, the shade buttons use. */
  primary: string;
  /** Name shown in settings screens. Defaults to the theme key. */
  label?: string;
  /** Translation key for `label`; `label` is the English fallback. */
  labelKey?: string;
  /** Neutral palette (`slate`, `gray`, `zinc`, `neutral`, `stone`). */
  surface?: string;
  /** Light-mode custom properties, e.g. `{ '--shk-surface-50': '#f8fafc' }`. */
  vars?: Readonly<Record<`--shk-${string}`, string>>;
  /** Dark-mode custom properties. Merged over the generated dark primary scale. */
  darkVars?: Readonly<Record<`--shk-${string}`, string>>;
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

/**
 * Dark-mode shades. A light scale cannot be reused in dark mode: `primary-100`
 * is a background there, so it must be a dark tint, while `primary-300`/`700`
 * are text and must be light. The 600 keeps the brand color so buttons stay
 * readable with white text.
 */
const DARK_SHADES: readonly [shade: number, base: number, mixWith: 'white' | 'black' | null][] = [
  [50, 14, 'black'],
  [100, 20, 'black'],
  [200, 30, 'black'],
  [300, 52, 'white'],
  [400, 70, 'white'],
  [500, 86, 'white'],
  [600, 100, null],
  [700, 86, 'white'],
  [800, 66, 'black'],
  [900, 52, 'black'],
  [950, 28, 'black'],
];

/** Custom properties a primary color controls (the scale + the decorative accent). */
export const PRIMARY_VARS: readonly string[] = [
  ...SHADES.map(([shade]) => `--shk-primary-${shade}`),
  '--shk-emerald-400',
  '--shk-emerald-600',
  '--shk-emerald-700',
  '--shk-primary-solid',
  '--shk-primary-solid-hover',
];

/** Primary color of the default theme (matches `tokens.css`). */
export const DEFAULT_PRIMARY = '#059669';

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
  // Fill behind white text: 700 keeps 4.5:1 (WCAG AA) where 600 often does not.
  vars['--shk-primary-solid'] = 'var(--shk-primary-700)';
  vars['--shk-primary-solid-hover'] = 'var(--shk-primary-800)';
  return vars;
}

/**
 * Dark-mode counterpart of {@link primaryScale}. Same variable names, shades
 * chosen for dark backgrounds: 50–200 are dark tints, 300–500 light accents,
 * 600 keeps the brand color and 700 is the light hover/text tone.
 */
export function primaryScaleDark(color: string): Record<string, string> {
  const vars: Record<string, string> = {};
  for (const [shade, base, mixWith] of DARK_SHADES) {
    vars[`--shk-primary-${shade}`] = mixWith
      ? `color-mix(in oklab, ${color} ${base}%, ${mixWith})`
      : color;
  }
  vars['--shk-emerald-400'] = vars['--shk-primary-400'];
  vars['--shk-emerald-600'] = vars['--shk-primary-600'];
  vars['--shk-emerald-700'] = vars['--shk-primary-700'];
  // Dark: 700 is a light text tone here, so solid fills use 800/900.
  vars['--shk-primary-solid'] = 'var(--shk-primary-800)';
  vars['--shk-primary-solid-hover'] = 'var(--shk-primary-900)';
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
  for (const [prop, value] of Object.entries({ ...normalized.vars, ...normalized.darkVars })) {
    // The values are written into a CSS rule: reject anything that could end it.
    if (!CSS_VAR_NAME.test(prop) || typeof value !== 'string' || /[;{}<>]/.test(value)) {
      throw new Error(
        `[shk-config] theme "${name}": invalid variable ${prop}: ${String(value)} (names are --shk-…; values cannot contain ; { } < >).`,
      );
    }
  }
  return normalized;
}

/** Neutral palettes for `theme.surface` (scales 50 … 900). */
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

/** `--shk-surface-*` of a palette; `dark` reverses the scale (50 ↔ 900). */
export function surfaceVars(palette: string, dark = false): Record<string, string> {
  const entry = SURFACE_PALETTES[palette];
  if (!entry) return {};
  const vars: Record<string, string> = {};
  for (let i = 0; i < SURFACE_STEPS.length; i++) {
    vars[`--shk-surface-${SURFACE_STEPS[i]}`] = entry.scale[dark ? 9 - i : i];
  }
  vars['--shk-scrollbar-thumb'] = entry.scale[dark ? 6 : 3];
  vars['--shk-scrollbar-thumb-hover'] = entry.scale[dark ? 5 : 4];
  return vars;
}

/**
 * CSS for every surface palette, activated with `<html data-shk-surface="slate">`.
 * Dark mode uses the reversed scale (50 ↔ 900), like the built-in themes. The
 * doubled attribute selector out-ranks the theme packs (`html.dark[data-shk-theme]`).
 */
export function surfaceCss(attribute = 'data-shk-surface'): string {
  return Object.entries(SURFACE_PALETTES)
    .map(([name]) => {
      const light = surfaceVars(name);
      const dark = surfaceVars(name, true);
      const sel = `html[${attribute}='${name}'][${attribute}]`;
      return (
        `${sel} { ${cssBody(light)} }\n` +
        `html.dark[${attribute}='${name}'][${attribute}] { ${cssBody(dark)} }`
      );
    })
    .join('\n');
}

/** `prop: value;` pairs on one line, for compact single-line rules. */
function cssBody(vars: Readonly<Record<string, string>>): string {
  return Object.entries(vars)
    .map(([prop, value]) => `${prop}: ${value};`)
    .join(' ');
}

/**
 * CSS of one theme pack: the light rule plus its `html.dark` counterpart.
 * The dark primary scale is always generated, so a pack only has to declare
 * its surfaces (which is what `themes/*.css` used to do by hand).
 */
export function customThemeCss(name: string, theme: ShkCustomTheme, attribute: string): string {
  const light: Record<string, string> = {
    ...primaryScale(theme.primary),
    ...(theme.surface ? surfaceVars(theme.surface) : {}),
    ...(theme.vars ?? {}),
  };
  const dark: Record<string, string> = {
    ...primaryScaleDark(theme.primary),
    ...(theme.surface ? surfaceVars(theme.surface, true) : {}),
    ...(theme.darkVars ?? {}),
  };
  return (
    `[${attribute}='${name}'] {\n${Object.entries(light)
      .map(([prop, value]) => `  ${prop}: ${value};`)
      .join('\n')}\n}\n` +
    `html.dark[${attribute}='${name}'] {\n${Object.entries(dark)
      .map(([prop, value]) => `  ${prop}: ${value};`)
      .join('\n')}\n}`
  );
}

/**
 * Base dark primary scale for the default theme (no `data-shk-theme`
 * attribute). Any theme pack overrides it by specificity and an explicit
 * `theme.primary` override out-ranks both.
 */
export function defaultDarkPrimaryCss(): string {
  return `html.dark {\n${Object.entries(primaryScaleDark(DEFAULT_PRIMARY))
    .map(([prop, value]) => `  ${prop}: ${value};`)
    .join('\n')}\n}`;
}

/**
 * CSS of a `theme.primary` override. It needs an attribute (not an inline
 * style) so the dark variant can exist; the doubled attribute out-ranks the
 * theme packs.
 */
export function primaryOverrideCss(color: string, attribute = 'data-shk-primary'): string {
  const light = cssBody(primaryScale(color));
  const dark = cssBody(primaryScaleDark(color));
  return (
    `html[${attribute}][${attribute}] { ${light} }\n` +
    `html.dark[${attribute}][${attribute}] { ${dark} }`
  );
}

/** A selectable combination shown as a preset: a theme pack and its colors. */
export interface ShkThemePreset extends ShkCustomTheme {
  /** Theme name (`theme.name`). */
  name: string;
  /** English label (fallback when there is no translation). */
  label: string;
  /** Translation key of the label. */
  labelKey: string;
  /** Its primary color (`--shk-primary-600`). */
  primary: string;
  /** Its surface palette (a `SURFACE_PALETTES` key), or '' when it has its own. */
  surface: string;
}

/** Built-in theme packs, as data. `default` is the `tokens.css` palette. */
export const BUILT_IN_PRESETS: readonly ShkThemePreset[] = [
  {
    name: 'default',
    label: 'Emerald',
    labelKey: 'theme.presets.default',
    primary: '#059669',
    surface: 'zinc',
  },
  {
    name: 'ocean',
    label: 'Ocean',
    labelKey: 'theme.presets.ocean',
    primary: '#0284c7',
    surface: 'slate',
    vars: {
      '--shk-primary-50': '#f0f9ff',
      '--shk-primary-100': '#e0f2fe',
      '--shk-primary-200': '#bae6fd',
      '--shk-primary-300': '#7dd3fc',
      '--shk-primary-400': '#38bdf8',
      '--shk-primary-500': '#0ea5e9',
      '--shk-primary-600': '#0284c7',
      '--shk-primary-700': '#0369a1',
      '--shk-primary-800': '#075985',
      '--shk-primary-900': '#0c4a6e',
      '--shk-primary-950': '#082f49',
      '--shk-surface-50': '#f8fafc',
      '--shk-surface-100': '#f1f5f9',
      '--shk-surface-200': '#e2e8f0',
      '--shk-surface-300': '#cbd5e1',
      '--shk-surface-400': '#94a3b8',
      '--shk-surface-500': '#64748b',
      '--shk-surface-600': '#475569',
      '--shk-surface-700': '#334155',
      '--shk-surface-800': '#1e293b',
      '--shk-surface-900': '#0f172a',
      '--shk-emerald-400': '#38bdf8',
      '--shk-emerald-600': '#0284c7',
      '--shk-emerald-700': '#0369a1',
      '--shk-scrollbar-thumb': '#cbd5e1',
      '--shk-scrollbar-thumb-hover': '#94a3b8',
    },
    darkVars: {
      '--shk-surface-50': '#0f172a',
      '--shk-surface-100': '#1e293b',
      '--shk-surface-200': '#334155',
      '--shk-surface-300': '#475569',
      '--shk-surface-400': '#64748b',
      '--shk-surface-500': '#94a3b8',
      '--shk-surface-600': '#cbd5e1',
      '--shk-surface-700': '#e2e8f0',
      '--shk-surface-800': '#f1f5f9',
      '--shk-surface-900': '#f8fafc',
      '--shk-scrollbar-thumb': '#475569',
      '--shk-scrollbar-thumb-hover': '#64748b',
    },
  },
  {
    name: 'violet',
    label: 'Violet',
    labelKey: 'theme.presets.violet',
    primary: '#7c3aed',
    surface: 'zinc',
    vars: {
      '--shk-primary-50': '#f5f3ff',
      '--shk-primary-100': '#ede9fe',
      '--shk-primary-200': '#ddd6fe',
      '--shk-primary-300': '#c4b5fd',
      '--shk-primary-400': '#a78bfa',
      '--shk-primary-500': '#8b5cf6',
      '--shk-primary-600': '#7c3aed',
      '--shk-primary-700': '#6d28d9',
      '--shk-primary-800': '#5b21b6',
      '--shk-primary-900': '#4c1d95',
      '--shk-primary-950': '#2e1065',
      '--shk-emerald-400': '#a78bfa',
      '--shk-emerald-600': '#7c3aed',
      '--shk-emerald-700': '#6d28d9',
    },
  },
  {
    name: 'sunset',
    label: 'Sunset',
    labelKey: 'theme.presets.sunset',
    primary: '#ea580c',
    surface: 'stone',
    vars: {
      '--shk-primary-50': '#fff7ed',
      '--shk-primary-100': '#ffedd5',
      '--shk-primary-200': '#fed7aa',
      '--shk-primary-300': '#fdba74',
      '--shk-primary-400': '#fb923c',
      '--shk-primary-500': '#f97316',
      '--shk-primary-600': '#ea580c',
      '--shk-primary-700': '#c2410c',
      '--shk-primary-800': '#9a3412',
      '--shk-primary-900': '#7c2d12',
      '--shk-primary-950': '#431407',
      '--shk-surface-50': '#fafaf9',
      '--shk-surface-100': '#f5f5f4',
      '--shk-surface-200': '#e7e5e4',
      '--shk-surface-300': '#d6d3d1',
      '--shk-surface-400': '#a8a29e',
      '--shk-surface-500': '#78716c',
      '--shk-surface-600': '#57534e',
      '--shk-surface-700': '#44403c',
      '--shk-surface-800': '#292524',
      '--shk-surface-900': '#1c1917',
      '--shk-emerald-400': '#fb923c',
      '--shk-emerald-600': '#ea580c',
      '--shk-emerald-700': '#c2410c',
      '--shk-scrollbar-thumb': '#d6d3d1',
      '--shk-scrollbar-thumb-hover': '#a8a29e',
    },
    darkVars: {
      '--shk-surface-50': '#1c1917',
      '--shk-surface-100': '#292524',
      '--shk-surface-200': '#44403c',
      '--shk-surface-300': '#57534e',
      '--shk-surface-400': '#78716c',
      '--shk-surface-500': '#a8a29e',
      '--shk-surface-600': '#d6d3d1',
      '--shk-surface-700': '#e7e5e4',
      '--shk-surface-800': '#f5f5f4',
      '--shk-surface-900': '#fafaf9',
      '--shk-scrollbar-thumb': '#57534e',
      '--shk-scrollbar-thumb-hover': '#78716c',
    },
  },
  {
    // Corporate navy, tuned by hand for both modes (the default Shirkasoft
    // palette). The shades are pinned instead of generated so light and dark
    // keep the contrast of the brand book.
    name: 'corporative',
    label: 'Corporative',
    labelKey: 'theme.presets.corporative',
    primary: '#2a3f8b',
    surface: 'slate',
    vars: {
      '--shk-primary-50': '#f2f5fe',
      '--shk-primary-100': '#e2eafc',
      '--shk-primary-200': '#cad9fe',
      '--shk-primary-300': '#a6beff',
      '--shk-primary-400': '#7c9dfc',
      '--shk-primary-500': '#5f82f3',
      '--shk-primary-600': '#2a3f8b',
      '--shk-primary-700': '#172455',
      '--shk-primary-800': '#121d44',
      '--shk-primary-900': '#0e1635',
      '--shk-primary-950': '#0b1129',
      '--shk-emerald-400': '#5f82f3',
      '--shk-emerald-600': '#2a3f8b',
      '--shk-emerald-700': '#172455',
    },
    darkVars: {
      '--shk-primary-50': '#141d3d',
      '--shk-primary-100': '#172455',
      '--shk-primary-200': '#2a3f8b',
      '--shk-primary-300': '#a6beff',
      '--shk-primary-400': '#7c9dfc',
      '--shk-primary-500': '#5f82f3',
      '--shk-primary-600': '#4a6ad4',
      '--shk-primary-700': '#5f82f3',
      '--shk-primary-800': '#334ba1',
      '--shk-primary-900': '#2a3f8b',
      '--shk-primary-950': '#172455',
      '--shk-emerald-400': '#7c9dfc',
      '--shk-emerald-600': '#4a6ad4',
      '--shk-emerald-700': '#5f82f3',
    },
  },
];
