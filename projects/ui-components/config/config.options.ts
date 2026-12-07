/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import type { ShkOptionDef } from './config.types';

/** Locales offered by the built-in `select` options (any BCP 47 tag is still accepted via `set`). */
const LOCALE_CHOICES = [
  { value: 'es', label: 'Español' },
  { value: 'es-ES', label: 'Español (España)' },
  { value: 'es-MX', label: 'Español (México)' },
  { value: 'en-US', label: 'English (US)' },
  { value: 'en-GB', label: 'English (UK)' },
  { value: 'pt-BR', label: 'Português (Brasil)' },
  { value: 'fr-FR', label: 'Français' },
] as const;

/** Date options (`dates.*`), always registered. */
export const DATE_OPTIONS: readonly ShkOptionDef[] = [
  {
    key: 'dates.locale',
    module: 'dates',
    type: 'select',
    default: 'es',
    label: 'Date language',
    labelKey: 'config.options.dates.locale',
    description: 'Month and day names in the calendar.',
    descriptionKey: 'config.options.dates.localeDescription',
    choices: LOCALE_CHOICES,
    allowCustom: true,
  },
  {
    key: 'dates.format',
    module: 'dates',
    type: 'select',
    default: '',
    label: 'Date format',
    labelKey: 'config.options.dates.format',
    description: 'How dates are written and shown in fields and tables.',
    descriptionKey: 'config.options.dates.formatDescription',
    allowCustom: true,
    choices: [
      {
        value: '',
        label: 'Automatic (by language)',
        labelKey: 'config.options.dates.formatAuto',
      },
      { value: 'dd/MM/yyyy', label: '31/12/2026' },
      { value: 'MM/dd/yyyy', label: '12/31/2026' },
      { value: 'yyyy-MM-dd', label: '2026-12-31' },
      { value: 'dd-MM-yyyy', label: '31-12-2026' },
      { value: 'dd.MM.yyyy', label: '31.12.2026' },
      { value: 'd MMM yyyy', label: '31 Dec 2026' },
    ],
  },
  {
    key: 'dates.displayStyle',
    module: 'dates',
    type: 'select',
    default: 'long',
    label: 'Selected date',
    labelKey: 'config.options.dates.displayStyle',
    description: 'How the date picker shows the selected value.',
    descriptionKey: 'config.options.dates.displayStyleDescription',
    choices: [
      {
        value: 'long',
        label: 'Long (31 December 2026)',
        labelKey: 'config.options.dates.displayStyleLong',
      },
      {
        value: 'medium',
        label: 'Medium (31 Dec 2026)',
        labelKey: 'config.options.dates.displayStyleMedium',
      },
      {
        value: 'short',
        label: 'Short (31/12/26)',
        labelKey: 'config.options.dates.displayStyleShort',
      },
      {
        value: 'format',
        label: 'With the date format',
        labelKey: 'config.options.dates.displayStyleFormat',
      },
    ],
  },
  {
    key: 'dates.hourFormat',
    module: 'dates',
    type: 'select',
    default: '24',
    label: 'Time format',
    labelKey: 'config.options.dates.hourFormat',
    choices: [
      {
        value: '24',
        label: '24 hours (14:30)',
        labelKey: 'config.options.dates.hourFormat24',
      },
      {
        value: '12',
        label: '12 hours (02:30 PM)',
        labelKey: 'config.options.dates.hourFormat12',
      },
    ],
  },
  {
    key: 'dates.weekStart',
    module: 'dates',
    type: 'select',
    default: null,
    label: 'First day of the week',
    labelKey: 'config.options.dates.weekStart',
    choices: [
      {
        value: null,
        label: 'By language',
        labelKey: 'config.options.dates.weekStartAuto',
      },
      { value: 1, label: 'Monday', labelKey: 'config.options.dates.weekStartMonday' },
      { value: 0, label: 'Sunday', labelKey: 'config.options.dates.weekStartSunday' },
      { value: 6, label: 'Saturday', labelKey: 'config.options.dates.weekStartSaturday' },
    ],
  },
];

/** Number and currency options (`numbers.*`), always registered. */
export const NUMBER_OPTIONS: readonly ShkOptionDef[] = [
  {
    key: 'numbers.locale',
    module: 'numbers',
    type: 'select',
    default: 'en-US',
    label: 'Number format',
    labelKey: 'config.options.numbers.locale',
    description: 'Thousands and decimal separators (1,234.56 or 1.234,56).',
    descriptionKey: 'config.options.numbers.localeDescription',
    allowCustom: true,
    choices: [
      { value: 'en-US', label: '1,234.56' },
      { value: 'es-ES', label: '1.234,56' },
      { value: 'fr-FR', label: '1 234,56' },
      { value: 'de-CH', label: "1'234.56" },
    ],
  },
  {
    key: 'numbers.currency',
    module: 'numbers',
    type: 'select',
    default: 'USD',
    label: 'Currency',
    labelKey: 'config.options.numbers.currency',
    description: 'Default currency for amounts and currency columns.',
    descriptionKey: 'config.options.numbers.currencyDescription',
    allowCustom: true,
    choices: [
      {
        value: 'USD',
        label: 'US dollar (USD)',
        labelKey: 'config.options.numbers.currencyUsd',
      },
      { value: 'EUR', label: 'Euro (EUR)', labelKey: 'config.options.numbers.currencyEur' },
      {
        value: 'CUP',
        label: 'Cuban peso (CUP)',
        labelKey: 'config.options.numbers.currencyCup',
      },
      {
        value: 'MXN',
        label: 'Mexican peso (MXN)',
        labelKey: 'config.options.numbers.currencyMxn',
      },
      {
        value: 'GBP',
        label: 'Pound sterling (GBP)',
        labelKey: 'config.options.numbers.currencyGbp',
      },
      {
        value: 'BRL',
        label: 'Brazilian real (BRL)',
        labelKey: 'config.options.numbers.currencyBrl',
      },
    ],
  },
  {
    key: 'numbers.currencySymbol',
    module: 'numbers',
    type: 'string',
    default: '',
    label: 'Currency symbol',
    labelKey: 'config.options.numbers.currencySymbol',
    description: 'Empty = the currency’s own ($, €…).',
    descriptionKey: 'config.options.numbers.currencySymbolDescription',
  },
  {
    key: 'numbers.decimals',
    module: 'numbers',
    type: 'select',
    default: null,
    label: 'Decimals',
    labelKey: 'config.options.numbers.decimals',
    description: 'Decimal places for amounts.',
    descriptionKey: 'config.options.numbers.decimalsDescription',
    choices: [
      {
        value: null,
        label: 'By currency (USD 2, JPY 0)',
        labelKey: 'config.options.numbers.decimalsAuto',
      },
      { value: 0, label: '0' },
      { value: 1, label: '1' },
      { value: 2, label: '2' },
      { value: 3, label: '3' },
      { value: 4, label: '4' },
    ],
  },
];
