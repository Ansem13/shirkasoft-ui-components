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
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import {
  DEFAULT_SHK_THEME_CONFIG,
  SHK_THEME_CONFIG,
  SHK_THEME_WRITER,
  ShkColorScheme,
  ShkThemeConfig,
  ShkThemeService,
  ShkThemeWriter,
} from 'shirkasoft-ui-components/theme';

import {
  SHK_CONFIG_FEATURES,
  SHK_CONFIG_PERSISTENCE,
  ShkConfigFeature,
  ShkConfigService,
} from './config.service';
import { SHK_CONFIG_STORE, ShkConfigStore } from './config.sync';
import { SHK_LABEL_OVERRIDES } from './labels';
import type { ShkConfigLayer, ShkConfigValues, ShkOptionDef } from './config.types';
import {
  BUILT_IN_PRESETS,
  SURFACE_PALETTES,
  ShkCustomTheme,
  ShkThemePreset,
  assertHexColor,
  customThemeCss,
  defaultDarkPrimaryCss,
  normalizeCustomTheme,
  primaryOverrideCss,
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

/** Attribute on `<html>` that activates a `theme.primary` override. */
const PRIMARY_ATTRIBUTE = 'data-shk-primary';

/** Theme packs removed in previous releases; a stored value falls back to the default. */
const RETIRED_THEMES: readonly string[] = ['rose'];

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
 *
 * Options persist in localStorage by default; add `withPersistence()` to use a
 * different key.
 */
export function provideShk(...features: ShkFeature[]): EnvironmentProviders {
  const provided = features.flatMap((f) => f.ɵproviders);
  // Options (theme included) persist by default. Prepended so an explicit
  // `withPersistence({ storageKey })` still wins.
  const hasPersistence = provided.some(
    (provider) =>
      (provider as { provide?: unknown }).provide === SHK_CONFIG_PERSISTENCE,
  );
  const defaults: Provider[] = hasPersistence
    ? []
    : [{ provide: SHK_CONFIG_PERSISTENCE, useValue: { storageKey: 'shk-config' } }];
  return makeEnvironmentProviders([...defaults, ...provided]);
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
  /**
   * Layer `theme.*` writes to outside a preview. Defaults to `device`: the
   * picker is the user's own preference and the admin screen edits a draft.
   */
  scope?: ShkConfigLayer;
}

/**
 * Theme module: built-in and custom themes, light/dark/system scheme and a
 * runtime primary color. Replaces `provideShkTheme()` (do not use both).
 *
 * Theme packs are data (`vars` + `darkVars`), so `theme.name` works without
 * importing `themes/*.css` and every pack has a dark variant.
 */
export function withTheme(config: ShkThemeModuleConfig = {}): ShkFeature {
  const { themes = {}, primary = '', surface = '', scope = 'device', ...themeConfig } = config;
  const resolved = { ...DEFAULT_SHK_THEME_CONFIG, ...themeConfig };
  const custom = Object.entries(themes).map(
    ([name, theme]) => [name, normalizeCustomTheme(name, theme)] as const,
  );
  if (primary) assertHexColor(primary, 'withTheme({ primary })');

  const customPresets: ShkThemePreset[] = custom.map(([name, theme]) => ({
    ...theme,
    name,
    label: theme.label ?? name,
    labelKey: theme.labelKey ?? `theme.presets.${name}`,
    primary: theme.primary,
    surface: theme.surface ?? '',
  }));
  const presets: ShkThemePreset[] = [...BUILT_IN_PRESETS, ...customPresets];
  // `default` is `tokens.css` (no attribute), so it needs no rule of its own.
  const generated = [...BUILT_IN_PRESETS, ...customPresets].filter(
    (preset) => preset.name !== 'default',
  );

  const options: ShkOptionDef[] = [
    {
      key: 'theme.name',
      module: 'theme',
      type: 'select',
      default: resolved.defaultTheme,
      label: 'Theme',
      labelKey: 'theme.options.name',
      description: 'Color palette of the interface.',
      descriptionKey: 'theme.options.nameDescription',
      choices: presets.map((preset) => ({
        value: preset.name,
        label: preset.label,
        labelKey: preset.labelKey,
      })),
      scope,
    },
    {
      key: 'theme.scheme',
      module: 'theme',
      type: 'select',
      default: resolved.defaultScheme,
      label: 'Mode',
      labelKey: 'theme.options.scheme',
      choices: [
        { value: 'system', label: 'System', labelKey: 'theme.schemes.system' },
        { value: 'light', label: 'Light', labelKey: 'theme.schemes.light' },
        { value: 'dark', label: 'Dark', labelKey: 'theme.schemes.dark' },
      ],
      // Light/dark is the user's own preference, never a system-wide setting.
      scope: 'device',
    },
    {
      key: 'theme.primary',
      module: 'theme',
      type: 'color',
      default: primary,
      label: 'Primary color',
      labelKey: 'theme.options.primary',
      description: "Overrides the theme's primary color. Empty = the theme's own.",
      descriptionKey: 'theme.options.primaryDescription',
      scope,
    },
    {
      key: 'theme.surface',
      module: 'theme',
      type: 'select',
      default: surface,
      label: 'Surface',
      labelKey: 'theme.options.surface',
      description: "Greys for backgrounds, borders and text. Empty = the theme's own.",
      descriptionKey: 'theme.options.surfaceDescription',
      choices: [
        { value: '', label: "The theme's own", labelKey: 'theme.surfaces.theme' },
        ...Object.entries(SURFACE_PALETTES).map(([value, { label }]) => ({
          value,
          label,
          labelKey: `theme.surfaces.${value}`,
        })),
      ],
      scope,
    },
  ];

  return feature({ options }, [
    { provide: SHK_THEME_CONFIG, useValue: resolved },
    { provide: SHK_THEME_PRESETS, useValue: presets },
    {
      // 1.x compatibility: `ShkThemeService.setTheme()/setScheme()` keep working
      // by writing to the registry instead of persisting on their own.
      provide: SHK_THEME_WRITER,
      useFactory: (): ShkThemeWriter => {
        const config = inject(ShkConfigService);
        return {
          get theme() {
            return config.value('theme.name') as string;
          },
          get scheme() {
            return config.value('theme.scheme') as string;
          },
          setTheme: (theme) => config.set('theme.name', theme),
          setScheme: (scheme) => config.set('theme.scheme', scheme),
        };
      },
    },
    provideAppInitializer(() => {
      const doc = inject(DOCUMENT);
      const themeService = inject(ShkThemeService);
      const configService = inject(ShkConfigService);
      const nonce = inject(CSP_NONCE, { optional: true });

      // Theme packs + surface palettes, as one stylesheet. Generated at runtime
      // so `theme.name` does not depend on importing `themes/*.css`.
      const css = [
        defaultDarkPrimaryCss(),
        surfaceCss(SURFACE_ATTRIBUTE),
        ...generated.map((preset) => customThemeCss(preset.name, preset, resolved.attribute)),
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

      // Stylesheet of the primary override (an inline style cannot have a dark
      // variant, so it is a rule with an attribute selector).
      let primaryStyle = doc.head?.querySelector<HTMLStyleElement>('style[data-shk-primary-css]');
      if (!primaryStyle && doc.head) {
        primaryStyle = doc.createElement('style');
        primaryStyle.setAttribute('data-shk-primary-css', '');
        if (nonce) primaryStyle.setAttribute('nonce', nonce);
        doc.head.appendChild(primaryStyle);
      }

      migrateLegacyTheme(doc, configService, resolved);

      // The registry owns the value; the service only applies it.
      configService.apply('theme.name', (name) =>
        themeService.setTheme(name as string),
      );
      configService.apply('theme.scheme', (scheme) =>
        themeService.setScheme(scheme as ShkColorScheme),
      );

      const root = doc.documentElement;
      configService.apply('theme.primary', (color) => {
        if (primaryStyle) primaryStyle.textContent = color ? primaryOverrideCss(color as string, PRIMARY_ATTRIBUTE) : '';
        if (color) root.setAttribute(PRIMARY_ATTRIBUTE, '');
        else root.removeAttribute(PRIMARY_ATTRIBUTE);
      });

      // Runtime surface palette: an attribute selector, so light and dark both apply.
      configService.apply('theme.surface', (palette) => {
        if (palette) root.setAttribute(SURFACE_ATTRIBUTE, palette as string);
        else root.removeAttribute(SURFACE_ATTRIBUTE);
      });
    }),
  ]);
}

/**
 * Reads the pre-2.1 `shk-theme`/`shk-scheme` keys once and moves them into the
 * registry, so existing users keep their theme after upgrading.
 */
function migrateLegacyTheme(
  doc: Document,
  configService: ShkConfigService,
  resolved: typeof DEFAULT_SHK_THEME_CONFIG,
): void {
  const storage = doc.defaultView?.localStorage;
  if (!storage) return;

  const legacyTheme = readItem(storage, resolved.storageKey);
  const legacyScheme = readItem(storage, resolved.schemeStorageKey);

  if (
    legacyTheme &&
    !RETIRED_THEMES.includes(legacyTheme) &&
    configService.value('theme.name') === resolved.defaultTheme
  ) {
    try {
      configService.set('theme.name', legacyTheme);
    } catch {
      // A theme that no longer exists: keep the default.
    }
  }

  if (
    (legacyScheme === 'light' || legacyScheme === 'dark' || legacyScheme === 'system') &&
    configService.value('theme.scheme') === resolved.defaultScheme
  ) {
    configService.set('theme.scheme', legacyScheme);
  }

  removeItem(storage, resolved.storageKey);
  removeItem(storage, resolved.schemeStorageKey);
}

function readItem(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function removeItem(storage: Storage, key: string): void {
  try {
    storage.removeItem(key);
  } catch {
    // Storage can be blocked; the migration is simply skipped next time.
  }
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
