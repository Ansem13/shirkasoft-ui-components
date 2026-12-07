import { InjectionToken } from '@angular/core';

/** Built-in theme packs shipped with the library. */
export type ShkThemeName = 'default' | 'ocean' | 'violet' | 'sunset' | (string & {});

/** Color scheme selection. `system` follows `prefers-color-scheme`. */
export type ShkColorScheme = 'light' | 'dark' | 'system';

export interface ShkThemeConfig {
  /** Theme applied when nothing is stored yet. Defaults to `default`. */
  defaultTheme?: ShkThemeName;
  /** Scheme applied when nothing is stored yet. Defaults to `system`. */
  defaultScheme?: ShkColorScheme;
  /**
   * @deprecated The selection is stored by `ShkConfigService`
   * (`provideShk(withTheme())`). Kept so `provideShkTheme()` keeps compiling.
   */
  persist?: boolean;
  /**
   * @deprecated Only read once to migrate a pre-2.1 selection into the
   * registry (`shk-config`).
   */
  storageKey?: string;
  /** @deprecated Only read once, like {@link storageKey}. */
  schemeStorageKey?: string;
  /** Attribute written on <html>. Defaults to `data-shk-theme`. */
  attribute?: string;
  /** Class toggled on <html> for dark mode. Defaults to `dark`. */
  darkClass?: string;
}

export type ResolvedShkThemeConfig = Required<ShkThemeConfig>;

export const SHK_THEMES: readonly ShkThemeName[] = [
  'default',
  'ocean',
  'violet',
  'sunset',
  'corporative',
];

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
 * Writer installed by `withTheme()` so the 1.x `ShkThemeService.setTheme()`
 * and `setScheme()` keep updating the stored value (`theme.name`/`theme.scheme`)
 * instead of only painting the DOM.
 */
export interface ShkThemeWriter {
  /** Theme stored in the registry (`theme.name`). */
  readonly theme: string;
  /** Scheme stored in the registry (`theme.scheme`). */
  readonly scheme: string;
  setTheme(theme: string): void;
  setScheme(scheme: string): void;
}

/** Registry-backed writer; only present when the app uses `withTheme()`. */
export const SHK_THEME_WRITER = new InjectionToken<ShkThemeWriter>('SHK_THEME_WRITER');
