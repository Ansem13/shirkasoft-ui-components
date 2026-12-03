import { InjectionToken, Provider } from '@angular/core';

/** Built-in theme packs shipped with the library. */
export type ShkThemeName = 'default' | 'ocean' | 'violet' | 'sunset' | 'rose' | (string & {});

/** Color scheme selection. `system` follows `prefers-color-scheme`. */
export type ShkColorScheme = 'light' | 'dark' | 'system';

export interface ShkThemeConfig {
  /** Theme applied when nothing is stored yet. Defaults to `default`. */
  defaultTheme?: ShkThemeName;
  /** Scheme applied when nothing is stored yet. Defaults to `system`. */
  defaultScheme?: ShkColorScheme;
  /** Persist the selection in localStorage. Defaults to `true`. */
  persist?: boolean;
  /** localStorage keys. */
  storageKey?: string;
  schemeStorageKey?: string;
  /** Attribute written on <html>. Defaults to `data-shk-theme`. */
  attribute?: string;
  /** Class toggled on <html> for dark mode. Defaults to `dark`. */
  darkClass?: string;
}

export type ResolvedShkThemeConfig = Required<ShkThemeConfig>;

export const SHK_THEMES: readonly ShkThemeName[] = ['default', 'ocean', 'violet', 'sunset', 'rose'];

export const DEFAULT_SHK_THEME_CONFIG: ResolvedShkThemeConfig = {
  defaultTheme: 'default',
  defaultScheme: 'system',
  persist: true,
  storageKey: 'shk-theme',
  schemeStorageKey: 'shk-scheme',
  attribute: 'data-shk-theme',
  darkClass: 'dark',
};

export const SHK_THEME_CONFIG = new InjectionToken<ResolvedShkThemeConfig>('SHK_THEME_CONFIG', {
  providedIn: 'root',
  factory: () => DEFAULT_SHK_THEME_CONFIG,
});

/**
 * Configures the theme system.
 *
 * ```ts
 * bootstrapApplication(App, {
 *   providers: [provideShkTheme({ defaultTheme: 'ocean', defaultScheme: 'dark' })],
 * });
 * ```
 */
export function provideShkTheme(config: ShkThemeConfig = {}): Provider {
  return {
    provide: SHK_THEME_CONFIG,
    useValue: { ...DEFAULT_SHK_THEME_CONFIG, ...config },
  };
}
