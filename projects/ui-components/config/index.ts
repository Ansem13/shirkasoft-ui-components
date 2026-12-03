export { ShkConfigService, SHK_CONFIG_FEATURES, SHK_CONFIG_PERSISTENCE } from './config.service';
export type { ShkConfigFeature, ShkConfigPersistence, ShkOptionSource } from './config.service';
export {
  provideShk,
  withDates,
  withNumbers,
  withTheme,
  withOptions,
  withPersistence,
  SHK_THEME_PRESETS,
} from './config.providers';
export type {
  ShkFeature,
  ShkDatesConfig,
  ShkNumbersConfig,
  ShkThemeModuleConfig,
} from './config.providers';
export type {
  ShkConfigKey,
  ShkConfigValues,
  ShkDateDisplayStyle,
  ShkOptionChoice,
  ShkOptionDef,
  ShkOptionEntry,
  ShkOptionType,
} from './config.types';
export { DATE_OPTIONS, NUMBER_OPTIONS } from './config.options';
export {
  currencyDecimals,
  currencySymbol,
  formatCurrency,
  formatDate,
  formatDateStyle,
  formatNumber,
  numberSeparators,
  resolveDateFormat,
  toDate,
  typedDateLayout,
} from './formatting';
export type { ShkIntlStyle, TypedDateLayout } from './formatting';
export { primaryScale, SURFACE_PALETTES, BUILT_IN_PRESETS } from './theme-palette';
export type { ShkCustomTheme, ShkThemePreset } from './theme-palette';
