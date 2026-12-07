/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { DOCUMENT } from '@angular/common';
import {
  CSP_NONCE,
  EnvironmentProviders,
  InjectionToken,
  Provider,
  effect,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import {
  DEFAULT_SHK_THEME_CONFIG,
  SHK_THEME_CONFIG,
  ShkThemeConfig,
  ShkThemeService,
} from 'shirkasoft-ui-components/theme';

import {
  SHK_CONFIG_FEATURES,
  SHK_CONFIG_PERSISTENCE,
  ShkConfigFeature,
  ShkConfigService,
} from './config.service';
import { SHK_CONFIG_STORE, ShkConfigStore } from './config.sync';
import { SHK_LABEL_OVERRIDES } from './labels';
import type { ShkConfigValues, ShkOptionDef } from './config.types';
import {
  BUILT_IN_PRESETS,
  PRIMARY_VARS,
  SURFACE_PALETTES,
  ShkCustomTheme,
  ShkThemePreset,
  assertHexColor,
  customThemeCss,
  normalizeCustomTheme,
  primaryScale,
  surfaceCss,
} from './theme-palette';

/**
 * Theme packs offered as presets (built-in + `withTheme({ themes })`), with the
 * primary color and surface each one uses. Read by `shk-theme-picker`.
 */
export const SHK_THEME_PRESETS = new InjectionToken<readonly ShkThemePreset[]>('SHK_THEME_PRESETS', {
  providedIn: 'root',
  factory: () => BUILT_IN_PRESETS,
});

/** Attribute on `<html>` that activates a `theme.surface` palette. */
const SURFACE_ATTRIBUTE = 'data-shk-surface';

/** A configuration module passed to `provideShk()`. */
export interface ShkFeature {
  /** @internal */
  readonly ɵproviders: (Provider | EnvironmentProviders)[];
}

function feature(value: ShkConfigFeature, extra: (Provider | EnvironmentProviders)[] = []): ShkFeature {
  return {
    ɵproviders: [{ provide: SHK_CONFIG_FEATURES, multi: true, useValue: value }, ...extra],
  };
}

/** Drops `undefined` entries and prefixes the keys with the module name. */
function defaultsOf(module: string, values: object): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const [name, value] of Object.entries(values)) {
    if (value !== undefined) out[`${module}.${name}`] = value;
  }
  return out;
}

/**
 * Configures the library. Every module is optional; component inputs still
 * override the configured values.
 *
 * ```ts
 * bootstrapApplication(App, {
 *   providers: [
 *     provideShk(
 *       withDates({ locale: 'es', format: 'dd/MM/yyyy' }),
 *       withNumbers({ currency: 'EUR', locale: 'es-ES' }),
 *       withTheme({ defaultTheme: 'marca', themes: { marca: '#2563eb' } }),
 *       withPersistence(),
 *     ),
 *   ],
 * });
 * ```
 */
export function provideShk(...features: ShkFeature[]): EnvironmentProviders {
  return makeEnvironmentProviders(features.flatMap((f) => f.ɵproviders));
}

/** App defaults for the date options (`dates.*`). */
export interface ShkDatesConfig {
  locale?: ShkConfigValues['dates.locale'];
  format?: ShkConfigValues['dates.format'];
  displayStyle?: ShkConfigValues['dates.displayStyle'];
  hourFormat?: ShkConfigValues['dates.hourFormat'];
  weekStart?: ShkConfigValues['dates.weekStart'];
}

/** Date module: locale, pattern, display style, 12/24 h and first day of the week. */
export function withDates(config: ShkDatesConfig): ShkFeature {
  return feature({ defaults: defaultsOf('dates', config) });
}

/** App defaults for the number and currency options (`numbers.*`). */
export interface ShkNumbersConfig {
  locale?: ShkConfigValues['numbers.locale'];
  currency?: ShkConfigValues['numbers.currency'];
  currencySymbol?: ShkConfigValues['numbers.currencySymbol'];
  decimals?: ShkConfigValues['numbers.decimals'];
}

/** Number module: separators locale, currency, currency symbol and decimals. */
export function withNumbers(config: ShkNumbersConfig): ShkFeature {
  return feature({ defaults: defaultsOf('numbers', config) });
}

/** Theme module settings. */
export interface ShkThemeModuleConfig extends ShkThemeConfig {
  /**
   * Extra themes generated from one color: `{ marca: '#2563eb' }` or
   * `{ marca: { primary: '#2563eb', label: 'Marca', vars: { … } } }`.
   */
  themes?: Readonly<Record<string, string | ShkCustomTheme>>;
  /** Primary color applied on top of any theme (`theme.primary`). Empty = none. */
  primary?: string;
  /** Neutral palette applied on top of any theme (`theme.surface`). Empty = none. */
  surface?: string;
}

/**
 * Theme module: built-in and custom themes, light/dark/system scheme and a
 * runtime primary color. Replaces `provideShkTheme()` (do not use both).
 *
 * `theme.name` and `theme.scheme` are shared with `ShkThemeService` (which
 * persists them); `theme.primary` is stored by `withPersistence()`.
 */
export function withTheme(config: ShkThemeModuleConfig = {}): ShkFeature {
  const { themes = {}, primary = '', surface = '', ...themeConfig } = config;
  const resolved = { ...DEFAULT_SHK_THEME_CONFIG, ...themeConfig };
  const custom = Object.entries(themes).map(
    ([name, theme]) => [name, normalizeCustomTheme(name, theme)] as const,
  );
  if (primary) assertHexColor(primary, 'withTheme({ primary })');
  const presets: ShkThemePreset[] = [
    ...BUILT_IN_PRESETS,
    ...custom.map(([name, theme]) => ({
      name,
      label: theme.label ?? name,
      primary: theme.primary,
      surface: '',
    })),
  ];

  const options: ShkOptionDef[] = [
    {
      key: 'theme.name',
      module: 'theme',
      type: 'select',
      default: resolved.defaultTheme,
      label: 'Tema',
      description: 'Paleta de colores de la interfaz.',
      choices: presets.map((preset) => ({ value: preset.name, label: preset.label })),
      persist: false,
    },
    {
      key: 'theme.scheme',
      module: 'theme',
      type: 'select',
      default: resolved.defaultScheme,
      label: 'Modo',
      choices: [
        { value: 'system', label: 'Según el sistema' },
        { value: 'light', label: 'Claro' },
        { value: 'dark', label: 'Oscuro' },
      ],
      persist: false,
    },
    {
      key: 'theme.primary',
      module: 'theme',
      type: 'color',
      default: primary,
      label: 'Color principal',
      description: 'Sustituye el color principal del tema. Vacío = el del tema.',
    },
    {
      key: 'theme.surface',
      module: 'theme',
      type: 'select',
      default: surface,
      label: 'Superficie',
      description: 'Gama de grises de fondos, bordes y textos. Vacío = la del tema.',
      choices: [
        { value: '', label: 'La del tema' },
        ...Object.entries(SURFACE_PALETTES).map(([value, { label }]) => ({ value, label })),
      ],
    },
  ];

  return feature({ options }, [
    { provide: SHK_THEME_CONFIG, useValue: resolved },
    { provide: SHK_THEME_PRESETS, useValue: presets },
    provideAppInitializer(() => {
      const doc = inject(DOCUMENT);
      const themeService = inject(ShkThemeService);
      const configService = inject(ShkConfigService);
      const nonce = inject(CSP_NONCE, { optional: true });

      // Custom themes + surface palettes, as one stylesheet.
      const css = [
        surfaceCss(SURFACE_ATTRIBUTE),
        ...custom.map(([name, theme]) => customThemeCss(name, theme, resolved.attribute)),
      ].join('\n');
      let style = doc.head?.querySelector<HTMLStyleElement>('style[data-shk-themes]');
      if (!style && doc.head) {
        style = doc.createElement('style');
        style.setAttribute('data-shk-themes', '');
        // Lets the rules through a strict Content-Security-Policy (style-src 'nonce-…').
        if (nonce) style.setAttribute('nonce', nonce);
        doc.head.appendChild(style);
      }
      if (style) style.textContent = css;

      configService.bind('theme.name', {
        value: themeService.theme,
        set: (name: string) => themeService.setTheme(name),
      });
      configService.bind('theme.scheme', {
        value: themeService.scheme,
        set: (scheme: ShkConfigValues['theme.scheme']) => themeService.setScheme(scheme),
      });

      // Runtime primary color: inline custom properties on <html> win over any theme.
      const root = doc.documentElement;
      effect(() => {
        const color = configService.get('theme.primary')();
        if (color) {
          for (const [prop, value] of Object.entries(primaryScale(color))) {
            root.style.setProperty(prop, value);
          }
        } else {
          for (const prop of PRIMARY_VARS) root.style.removeProperty(prop);
        }
      });

      // Runtime surface palette: an attribute selector, so light and dark both apply.
      effect(() => {
        const palette = configService.get('theme.surface')();
        if (palette) root.setAttribute(SURFACE_ATTRIBUTE, palette);
        else root.removeAttribute(SURFACE_ATTRIBUTE);
      });
    }),
  ]);
}

/** Registers app-defined options in the same registry (`app.pageSize`, …). */
export function withOptions(options: readonly ShkOptionDef[]): ShkFeature {
  return feature({ options });
}

/**
 * Persists changed options in localStorage so they survive reloads.
 * Options with `persist: false` are skipped.
 */
export function withPersistence(config: { storageKey?: string } = {}): ShkFeature {
  return {
    ɵproviders: [
      {
        provide: SHK_CONFIG_PERSISTENCE,
        useValue: { storageKey: config.storageKey ?? 'shk-config' },
      },
    ],
  };
}

/**
 * Enables the shared layer: the system-wide values an admin screen edits.
 *
 * ```ts
 * provideShk(withSharedConfig({ provide: SHK_CONFIG_STORE, useClass: ApiConfigStore }))
 * ```
 */
export function withSharedConfig(store: ShkConfigStore | Provider): ShkFeature {
  const provider: Provider =
    typeof store === 'object' && store !== null && 'provide' in store
      ? (store as Provider)
      : { provide: SHK_CONFIG_STORE, useValue: store as ShkConfigStore };
  return { ɵproviders: [provider] };
}

/**
 * Explicit label translations for the library's own texts (theme names, option
 * labels…). Transloco is used automatically when it is configured; this is for
 * apps that use another i18n system. Untranslated labels fall back to English.
 *
 * ```ts
 * withLabels({ 'theme.presets.ocean': 'Océano', 'theme.options.name': 'Tema' })
 * ```
 */
export function withLabels(labels: Readonly<Record<string, string>>): ShkFeature {
  return { ɵproviders: [{ provide: SHK_LABEL_OVERRIDES, useValue: labels }] };
}
