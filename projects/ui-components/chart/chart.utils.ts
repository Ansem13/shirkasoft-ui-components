/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Default dataset colors used by the ChartComponent when no palette is provided. */
export const COLOR_PALETTE = [
  { bg: 'rgba(59, 130, 246, 0.2)', border: 'rgb(59, 130, 246)' },
  { bg: 'rgba(34, 197, 94, 0.2)', border: 'rgb(34, 197, 94)' },
  { bg: 'rgba(249, 115, 22, 0.2)', border: 'rgb(249, 115, 22)' },
  { bg: 'rgba(139, 92, 246, 0.2)', border: 'rgb(139, 92, 246)' },
  { bg: 'rgba(236, 72, 153, 0.2)', border: 'rgb(236, 72, 153)' },
  { bg: 'rgba(6, 182, 212, 0.2)', border: 'rgb(6, 182, 212)' },
];

/** Colors of the active `--shk-*` theme that charts use. */
export interface ShkChartThemeColors {
  /** Main text (titles). */
  text: string;
  /** Secondary text (ticks, legend). */
  muted: string;
  /** Grid lines and borders. */
  border: string;
  /** Primary color of the theme, used for the first series. */
  primary: string;
  /** Tooltip background and text. */
  tooltipBg: string;
  tooltipText: string;
}

/**
 * Reads the current `--shk-*` CSS variables from the document and returns
 * the colors used by charts to follow the active theme and dark mode.
 */
export function readThemeColors(): ShkChartThemeColors {
  const docStyle = getComputedStyle(document.documentElement);
  const read = (name: string, fallback: string) =>
    docStyle.getPropertyValue(name).trim() || fallback;
  // Normalized to rgb(): theme values may be `color-mix()` (custom primary).
  return {
    text: toChartColor(read('--shk-surface-900', '#27272a')),
    muted: toChartColor(read('--shk-surface-500', '#71717a')),
    border: toChartColor(read('--shk-surface-200', '#e4e4e7')),
    primary: toChartColor(read('--shk-primary-500', '#10b981')),
    tooltipBg: toChartColor(read('--shk-tooltip-bg', '#27272a')),
    tooltipText: toChartColor(read('--shk-tooltip-text', '#ffffff')),
  };
}

/**
 * Deep copy of plain objects and arrays that keeps functions (option
 * callbacks such as `ticks.callback`), class instances, canvases and other
 * non-plain values by reference.
 */
export function cloneChartConfig<T>(value: T): T {
  if (Array.isArray(value)) return value.map((item) => cloneChartConfig(item)) as T;
  if (isPlainObject(value)) {
    const out: Record<string, unknown> = {};
    for (const [key, item] of Object.entries(value)) out[key] = cloneChartConfig(item);
    return out as T;
  }
  return value;
}

/** Copy of `base` with `override` merged on top; `override` always wins. */
export function mergeChartOptions(base: any, override: any): any {
  if (!isPlainObject(base) || !isPlainObject(override)) {
    return override === undefined ? cloneChartConfig(base) : cloneChartConfig(override);
  }
  const out: Record<string, unknown> = cloneChartConfig(base);
  for (const [key, item] of Object.entries(override)) {
    out[key] = key in out ? mergeChartOptions(out[key], item) : cloneChartConfig(item);
  }
  return out;
}

/** Chart.js options that paint text, grid and tooltip with the theme colors. */
export function themeChartOptions(type: string, colors: ShkChartThemeColors): any {
  const axis = {
    ticks: { color: colors.muted },
    grid: { color: colors.border },
    border: { color: colors.border },
    title: { color: colors.muted },
  };
  const radial = type === 'polarArea';
  return {
    color: colors.muted,
    borderColor: colors.border,
    plugins: {
      legend: { labels: { color: colors.muted } },
      title: { color: colors.text },
      subtitle: { color: colors.muted },
      tooltip: {
        backgroundColor: colors.tooltipBg,
        titleColor: colors.tooltipText,
        bodyColor: colors.tooltipText,
        footerColor: colors.tooltipText,
      },
    },
    scales: radial
      ? {
          r: {
            ticks: { color: colors.muted, backdropColor: 'transparent' },
            grid: { color: colors.border },
            angleLines: { color: colors.border },
            pointLabels: { color: colors.muted },
          },
        }
      : type === 'line' || type === 'bar'
        ? { x: axis, y: axis }
        : {},
  };
}

/** 1×1 canvas reused to resolve colors. */
let probe: CanvasRenderingContext2D | null | undefined;

/**
 * `[r, g, b, a]` (a in 0…1) of any CSS color the browser understands (hex,
 * `rgb()`, `oklch()`, `color-mix()`…), read back from a canvas pixel; `null`
 * without a 2D context (SSR, tests).
 */
function toRgba(color: string): [number, number, number, number] | null {
  try {
    probe ??= document.createElement('canvas').getContext('2d', { willReadFrequently: true });
    if (!probe) return null;
    probe.clearRect(0, 0, 1, 1);
    probe.fillStyle = color;
    probe.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = probe.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  } catch {
    return null;
  }
}

/**
 * The color as plain `rgba()`, with `alpha` applied on top of its own.
 * Chart.js parses colors itself (hover shades) and does not understand
 * `color-mix()` or `oklab()`, which a custom primary color produces;
 * unchanged when it cannot be resolved.
 */
function toChartColor(color: string, alpha = 1): string {
  const rgba = toRgba(color);
  if (!rgba) return color;
  const [r, g, b, a] = rgba;
  const finalAlpha = Math.round(a * alpha * 1000) / 1000;
  return finalAlpha === 1 ? `rgb(${r}, ${g}, ${b})` : `rgba(${r}, ${g}, ${b}, ${finalAlpha})`;
}

/** Color with alpha, for a fill derived from a series color. */
function withAlpha(color: string, alpha: number): string {
  return toChartColor(color, alpha);
}

/**
 * Data with theme colors on the datasets that do not set their own: the
 * first series takes the primary color, the rest the default palette. Pie,
 * doughnut and polar area charts get one color per slice.
 */
export function themeChartData(type: string, data: any, colors: ShkChartThemeColors): any {
  const copy = cloneChartConfig(data ?? { datasets: [] });
  const borders = [colors.primary, ...COLOR_PALETTE.map((c) => c.border)];
  const perSlice = type === 'pie' || type === 'doughnut' || type === 'polarArea';
  (copy.datasets ?? []).forEach((dataset: any, index: number) => {
    if (perSlice) {
      const count = Array.isArray(dataset.data) ? dataset.data.length : 0;
      const slice = (i: number) => borders[i % borders.length];
      dataset.backgroundColor ??= Array.from({ length: count }, (_, i) =>
        type === 'polarArea' ? withAlpha(slice(i), 0.5) : slice(i),
      );
      dataset.borderColor ??= type === 'polarArea' ? Array.from({ length: count }, (_, i) => slice(i)) : colors.border;
      return;
    }
    const color = borders[index % borders.length];
    dataset.borderColor ??= color;
    dataset.backgroundColor ??= type === 'line' ? withAlpha(color, 0.2) : withAlpha(color, 0.6);
  });
  return copy;
}

function isPlainObject(value: unknown): value is Record<string, any> {
  if (value === null || typeof value !== 'object') return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}
