export { ShkConfigService, SHK_CONFIG_FEATURES, SHK_CONFIG_PERSISTENCE } from './config.service';
export type { ShkConfigFeature, ShkConfigPersistence, ShkOptionSource } from './config.service';
export {
  provideShk,
  withDates,
  withNumbers,
  withTheme,
  withOptions,
  withPersistence,
  withSharedConfig,
  withLabels,
  SHK_THEME_PRESETS,
} from './config.providers';
export type {
  ShkFeature,
  ShkDatesConfig,
  ShkNumbersConfig,
  ShkThemeModuleConfig,
} from './config.providers';
export { ShkConfigSync, SHK_CONFIG_STORE, ShkConfigConflictError, configRevision } from './config.sync';
export type { ShkConfigSnapshot, ShkConfigStore, ShkConfigSyncStatus } from './config.sync';
export { ShkLabels, SHK_LABEL_OVERRIDES } from './labels';
export { SHK_DEFAULT_LABELS } from './default-labels';
export type {
  ShkConfigKey,
  ShkConfigLayer,
  ShkConfigSource,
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
export {
  BUILT_IN_PRESETS,
  DEFAULT_PRIMARY,
  PRIMARY_VARS,
  SURFACE_PALETTES,
  primaryScale,
  primaryScaleDark,
} from './theme-palette';
export type { ShkCustomTheme, ShkThemePreset } from './theme-palette';
