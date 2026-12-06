/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Kind of value an option holds; drives validation and the editor a settings UI shows. */
export type ShkOptionType = 'string' | 'number' | 'boolean' | 'select' | 'color';

/**
 * Layer an option is written to by `ShkConfigService.set()`.
 *
 * - `device`: the user's own preference (localStorage, `withPersistence()`).
 * - `shared`: the system-wide value (a `ShkConfigStore`, usually the backend).
 */
export type ShkConfigLayer = 'device' | 'shared';

/** Layer the current value of an option comes from. */
export type ShkConfigSource = ShkConfigLayer | 'draft' | 'default';

/** One allowed value of a `select` option. */
export interface ShkOptionChoice<T = unknown> {
  value: T;
  /** English label (fallback when there is no translation). */
  label: string;
  /** Translation key of the label. */
  labelKey?: string;
}

/**
 * Definition of a configurable option (an entry of the options registry).
 *
 * The library registers its own (`dates.*`, `numbers.*`, `theme.*`); apps add
 * theirs with `withOptions([...])` or `ShkConfigService.register()`.
 */
export interface ShkOptionDef<T = unknown> {
  /** Unique key, conventionally `module.name` (e.g. `dates.format`). */
  key: string;
  /** Group the option belongs to (e.g. `dates`); used to list options by module. */
  module: string;
  type: ShkOptionType;
  /** Value used until the option is set (or after `reset`). */
  default: T;
  /** Human-readable name for a settings screen (English fallback). */
  label?: string;
  /** Translation key of `label`. */
  labelKey?: string;
  /** Longer help text for a settings screen (English fallback). */
  description?: string;
  /** Translation key of `description`. */
  descriptionKey?: string;
  /** Allowed values for `select` options. */
  choices?: readonly ShkOptionChoice<T>[];
  /**
   * `select` options only: also accept values outside `choices` (the choices
   * are then suggestions, e.g. any BCP 47 locale or ISO currency code).
   */
  allowCustom?: boolean;
  /** Lower bound for `number` options. */
  min?: number;
  /** Upper bound for `number` options. */
  max?: number;
  /**
   * Layer `set()` writes to. Defaults to `device`. While a preview is active
   * (`ShkConfigSync.preview()`) every write goes to the draft instead.
   */
  scope?: ShkConfigLayer;
  /**
   * Whether `withPersistence()` stores this option. Defaults to `true`.
   */
  persist?: boolean;
}

/** An option as listed by `ShkConfigService.options()`: its definition plus its current value. */
export interface ShkOptionEntry<T = unknown> extends ShkOptionDef<T> {
  value: T;
  /** True when the current value equals the default. */
  isDefault: boolean;
  /** Layer the current value comes from. */
  source: ShkConfigSource;
}

/** How the date picker shows the selected date when the field is not being edited. */
export type ShkDateDisplayStyle = 'long' | 'medium' | 'short' | 'format';

/** Values of the options the library registers, by key (gives typed `get`/`set`). */
export interface ShkConfigValues {
  /** BCP 47 locale for month/day names (e.g. `es`, `en-US`). */
  'dates.locale': string;
  /**
   * Date pattern (`dd/MM/yyyy`, `yyyy-MM-dd`, `d MMM yyyy`…). Empty = automatic:
   * `MM/dd/yyyy` for English locales, `dd/MM/yyyy` otherwise.
   */
  'dates.format': string;
  'dates.displayStyle': ShkDateDisplayStyle;
  'dates.hourFormat': '12' | '24';
  /** First day of the week (0 = Sunday … 6 = Saturday); `null` = from the locale. */
  'dates.weekStart': number | null;
  /** BCP 47 locale for number grouping/decimal separators. */
  'numbers.locale': string;
  /** ISO 4217 currency code (e.g. `USD`, `EUR`, `CUP`). */
  'numbers.currency': string;
  /** Symbol shown by money inputs. Empty = derived from the currency (`$`, `€`…). */
  'numbers.currencySymbol': string;
  /** Decimal places for money amounts; `null` = the currency's own (2 for USD, 0 for JPY). */
  'numbers.decimals': number | null;
  /** Active theme pack (built-in or registered with `withTheme({ themes })`). */
  'theme.name': string;
  'theme.scheme': 'light' | 'dark' | 'system';
  /** Primary color override applied on top of the theme. Empty = the theme's own. */
  'theme.primary': string;
  /** Neutral palette override (`slate`, `gray`, `zinc`, `neutral`, `stone`). Empty = the theme's own. */
  'theme.surface': string;
}

export type ShkConfigKey = keyof ShkConfigValues;
