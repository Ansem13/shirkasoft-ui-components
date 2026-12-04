/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 *
 * Locale-aware formatting helpers used by the components and available to apps.
 * Pure functions on top of `Intl`: no Angular locale data needs registering.
 */

/** `Intl` formatters are expensive to build; reuse them per locale/options. */
const formatterCache = new Map<string, Intl.DateTimeFormat | Intl.NumberFormat>();

function dateFormatter(locale: string, options: Intl.DateTimeFormatOptions): Intl.DateTimeFormat {
  const key = `d|${locale}|${JSON.stringify(options)}`;
  let fmt = formatterCache.get(key) as Intl.DateTimeFormat | undefined;
  if (!fmt) {
    fmt = new Intl.DateTimeFormat(safeLocale(locale), options);
    formatterCache.set(key, fmt);
  }
  return fmt;
}

function numberFormatter(locale: string, options: Intl.NumberFormatOptions): Intl.NumberFormat {
  const key = `n|${locale}|${JSON.stringify(options)}`;
  let fmt = formatterCache.get(key) as Intl.NumberFormat | undefined;
  if (!fmt) {
    fmt = new Intl.NumberFormat(safeLocale(locale), options);
    formatterCache.set(key, fmt);
  }
  return fmt;
}

/** Falls back to the runtime default when the tag is not a valid BCP 47 locale. */
function safeLocale(locale: string): string | undefined {
  try {
    return Intl.getCanonicalLocales(locale)[0];
  } catch {
    return undefined;
  }
}

/** Default numeric pattern for a locale: `MM/dd/yyyy` for English, `dd/MM/yyyy` otherwise. */
export function resolveDateFormat(format: string | null | undefined, locale: string): string {
  if (format) return format;
  return locale.toLowerCase().startsWith('en') ? 'MM/dd/yyyy' : 'dd/MM/yyyy';
}

/** Converts a value to a `Date`. ISO date-only strings (`2026-12-31`) are read as local dates. */
export function toDate(value: Date | string | number | null | undefined): Date | null {
  if (value === null || value === undefined || value === '') return null;
  if (value instanceof Date) return isNaN(value.getTime()) ? null : value;
  if (typeof value === 'string') {
    const dateOnly = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(value.trim());
    if (dateOnly) {
      return new Date(Number(dateOnly[1]), Number(dateOnly[2]) - 1, Number(dateOnly[3]));
    }
  }
  const date = new Date(value);
  return isNaN(date.getTime()) ? null : date;
}

const pad = (n: number, width = 2) => String(n).padStart(width, '0');

/**
 * Pattern tokens, longest first. Text between single quotes is copied verbatim.
 * Compatible with the common Angular `DatePipe` tokens (`y` = full year).
 */
const DATE_TOKENS = /'[^']*'|yyyy|yy|y|MMMM|MMM|MM|M|dd|d|EEEE|EEE|HH|H|hh|h|mm|ss|a/g;

/**
 * Formats a date with a pattern (`dd/MM/yyyy`, `d MMM yyyy`, `yyyy-MM-dd HH:mm`…).
 *
 * Tokens: `yyyy y yy` year · `MMMM MMM MM M` month · `dd d` day · `EEEE EEE` weekday ·
 * `HH H` 0-23 · `hh h` 1-12 · `mm` minutes · `ss` seconds · `a` AM/PM ·
 * `'text'` literal. Month and weekday names follow `locale`, with its own casing
 * ("31 dic 2026" in Spanish, "Dec 31, 2026" in English).
 * Returns an empty string for empty or invalid values.
 */
export function formatDate(
  value: Date | string | number | null | undefined,
  pattern: string,
  locale: string,
): string {
  const date = toDate(value);
  if (!date) return '';
  const name = (options: Intl.DateTimeFormatOptions) =>
    dateFormatter(locale, options).format(date).replace('.', '');
  const h = date.getHours();

  return pattern.replace(DATE_TOKENS, (token) => {
    switch (token) {
      case 'yyyy':
      case 'y': return String(date.getFullYear());
      case 'yy': return pad(date.getFullYear() % 100);
      case 'MMMM': return name({ month: 'long' });
      case 'MMM': return name({ month: 'short' });
      case 'MM': return pad(date.getMonth() + 1);
      case 'M': return String(date.getMonth() + 1);
      case 'dd': return pad(date.getDate());
      case 'd': return String(date.getDate());
      case 'EEEE': return name({ weekday: 'long' });
      case 'EEE': return name({ weekday: 'short' });
      case 'HH': return pad(h);
      case 'H': return String(h);
      case 'hh': return pad(h % 12 || 12);
      case 'h': return String(h % 12 || 12);
      case 'mm': return pad(date.getMinutes());
      case 'ss': return pad(date.getSeconds());
      case 'a': return h < 12 ? 'AM' : 'PM';
      default: return token.slice(1, -1); // 'literal'
    }
  });
}

/** An `Intl` date (and optional time) style. */
export type ShkIntlStyle = 'full' | 'long' | 'medium' | 'short';

/**
 * Date formatted with an `Intl` style (`long`: "31 de diciembre de 2026"),
 * optionally followed by the time in `timeStyle`.
 */
export function formatDateStyle(
  value: Date | string | number | null | undefined,
  style: ShkIntlStyle,
  locale: string,
  timeStyle?: ShkIntlStyle,
): string {
  const date = toDate(value);
  if (!date) return '';
  const options: Intl.DateTimeFormatOptions = timeStyle
    ? { dateStyle: style, timeStyle }
    : { dateStyle: style };
  return dateFormatter(locale, options).format(date);
}

/** A pattern reduced to the parts a user types: field order and separator. */
export interface TypedDateLayout {
  /** Order of day/month/year in the pattern. */
  order: readonly ('d' | 'm' | 'y')[];
  /** Separator between the parts (`/`, `-` or `.`). */
  separator: string;
}

/**
 * Field order and separator of a pattern, for typing dates in an input.
 * Named months and weekdays are typed as numbers (`d MMM yyyy` → `dd/MM/yyyy`).
 */
export function typedDateLayout(pattern: string): TypedDateLayout {
  const order: ('d' | 'm' | 'y')[] = [];
  for (const token of pattern.replace(/'[^']*'/g, '').match(/y+|M+|d+/g) ?? []) {
    const field = token[0] === 'y' ? 'y' : token[0] === 'M' ? 'm' : 'd';
    if (!order.includes(field)) order.push(field);
  }
  for (const field of ['d', 'm', 'y'] as const) {
    if (!order.includes(field)) order.push(field);
  }
  const separator = /[\/\-.]/.exec(pattern)?.[0] ?? '/';
  return { order, separator };
}

/** Narrow currency symbol (`USD` → `$`, `EUR` → `€`). Unknown codes are returned as-is. */
export function currencySymbol(currency: string, locale: string): string {
  try {
    const parts = numberFormatter(locale, {
      style: 'currency',
      currency,
      currencyDisplay: 'narrowSymbol',
    }).formatToParts(0);
    return parts.find((p) => p.type === 'currency')?.value ?? currency;
  } catch {
    return currency;
  }
}

/**
 * Formats an amount as money (`$1,234.50`, `1.234,50 €`, `¥1,000`).
 * `decimals` `null`/omitted = the currency's own digits (2 for USD, 0 for JPY).
 */
export function formatCurrency(
  value: number | string | null | undefined,
  currency: string,
  locale: string,
  decimals: number | null = null,
): string {
  const n = typeof value === 'string' ? Number(value) : value;
  if (n === null || n === undefined || !isFinite(n)) return '';
  const digits =
    decimals === null ? {} : { minimumFractionDigits: decimals, maximumFractionDigits: decimals };
  try {
    return numberFormatter(locale, { style: 'currency', currency, ...digits }).format(n);
  } catch {
    // Unknown currency code: plain number followed by the code.
    const d = decimals ?? 2;
    return `${formatNumber(n, locale, d, d)} ${currency}`;
  }
}

/** Decimal digits a currency uses by default (USD → 2, JPY → 0, BHD → 3). Unknown codes → 2. */
export function currencyDecimals(currency: string): number {
  try {
    return numberFormatter('en-US', { style: 'currency', currency }).resolvedOptions()
      .maximumFractionDigits ?? 2;
  } catch {
    return 2;
  }
}

/** Formats a number with the locale's grouping and decimal separators. */
export function formatNumber(
  value: number,
  locale: string,
  maxDecimals = 2,
  minDecimals = 0,
): string {
  if (!isFinite(value)) return '';
  return numberFormatter(locale, {
    minimumFractionDigits: minDecimals,
    maximumFractionDigits: maxDecimals,
  }).format(value);
}

/** Decimal and grouping separators of a locale (`es-ES` → `,` and `.`). */
export function numberSeparators(locale: string): { decimal: string; group: string } {
  const parts = numberFormatter(locale, {}).formatToParts(12345.6);
  return {
    decimal: parts.find((p) => p.type === 'decimal')?.value ?? '.',
    group: parts.find((p) => p.type === 'group')?.value ?? ',',
  };
}
