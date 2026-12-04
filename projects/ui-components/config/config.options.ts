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
    label: 'Idioma de las fechas',
    description: 'Nombres de meses y días del calendario.',
    choices: LOCALE_CHOICES,
    allowCustom: true,
  },
  {
    key: 'dates.format',
    module: 'dates',
    type: 'select',
    default: '',
    label: 'Formato de fecha',
    description: 'Cómo se escriben y muestran las fechas en campos y tablas.',
    allowCustom: true,
    choices: [
      { value: '', label: 'Automático según el idioma' },
      { value: 'dd/MM/yyyy', label: '31/12/2026' },
      { value: 'MM/dd/yyyy', label: '12/31/2026' },
      { value: 'yyyy-MM-dd', label: '2026-12-31' },
      { value: 'dd-MM-yyyy', label: '31-12-2026' },
      { value: 'dd.MM.yyyy', label: '31.12.2026' },
      { value: 'd MMM yyyy', label: '31 dic 2026' },
    ],
  },
  {
    key: 'dates.displayStyle',
    module: 'dates',
    type: 'select',
    default: 'long',
    label: 'Fecha seleccionada',
    description: 'Cómo muestra el selector de fecha el valor elegido.',
    choices: [
      { value: 'long', label: 'Larga (31 de diciembre de 2026)' },
      { value: 'medium', label: 'Media (31 dic 2026)' },
      { value: 'short', label: 'Corta (31/12/26)' },
      { value: 'format', label: 'Con el formato de fecha' },
    ],
  },
  {
    key: 'dates.hourFormat',
    module: 'dates',
    type: 'select',
    default: '24',
    label: 'Formato de hora',
    choices: [
      { value: '24', label: '24 horas (14:30)' },
      { value: '12', label: '12 horas (02:30 PM)' },
    ],
  },
  {
    key: 'dates.weekStart',
    module: 'dates',
    type: 'select',
    default: null,
    label: 'Primer día de la semana',
    choices: [
      { value: null, label: 'Según el idioma' },
      { value: 1, label: 'Lunes' },
      { value: 0, label: 'Domingo' },
      { value: 6, label: 'Sábado' },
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
    label: 'Formato de números',
    description: 'Separadores de miles y decimales (1,234.56 o 1.234,56).',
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
    label: 'Moneda',
    description: 'Moneda por defecto de importes y columnas de moneda.',
    allowCustom: true,
    choices: [
      { value: 'USD', label: 'Dólar estadounidense (USD)' },
      { value: 'EUR', label: 'Euro (EUR)' },
      { value: 'CUP', label: 'Peso cubano (CUP)' },
      { value: 'MXN', label: 'Peso mexicano (MXN)' },
      { value: 'GBP', label: 'Libra esterlina (GBP)' },
      { value: 'BRL', label: 'Real brasileño (BRL)' },
    ],
  },
  {
    key: 'numbers.currencySymbol',
    module: 'numbers',
    type: 'string',
    default: '',
    label: 'Símbolo de moneda',
    description: 'Vacío = el de la moneda ($, €…).',
  },
  {
    key: 'numbers.decimals',
    module: 'numbers',
    type: 'select',
    default: null,
    label: 'Decimales',
    description: 'Decimales de los importes.',
    choices: [
      { value: null, label: 'Según la moneda (USD 2, JPY 0)' },
      { value: 0, label: '0' },
      { value: 1, label: '1' },
      { value: 2, label: '2' },
      { value: 3, label: '3' },
      { value: 4, label: '4' },
    ],
  },
];
