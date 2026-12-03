/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { DOCUMENT } from '@angular/common';
import { Injectable, computed, inject, signal } from '@angular/core';

import {
  SHK_THEMES,
  SHK_THEME_CONFIG,
  ShkColorScheme,
  ShkThemeName,
} from './theme.config';

const DARK_QUERY = '(prefers-color-scheme: dark)';

/** Theme packs removed in previous releases; a stored value falls back to the default. */
const RETIRED_THEMES: readonly string[] = ['rose'];

/**
 * Applies and persists the color theme.
 *
 * Themes are plain CSS custom properties, so switching a theme is just an
 * attribute change on `<html>` — no component re-render involved.
 */
@Injectable({ providedIn: 'root' })
export class ShkThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly config = inject(SHK_THEME_CONFIG);
  private readonly win = this.doc.defaultView;

  /** Every theme name the service knows about. */
  readonly availableThemes = SHK_THEMES;

  /** Currently active theme. */
  readonly theme = signal<ShkThemeName>(this.config.defaultTheme);

  /** Currently selected scheme (`light`, `dark` or `system`). */
  readonly scheme = signal<ShkColorScheme>(this.config.defaultScheme);

  /** `true` when dark colors are being applied. */
  readonly isDark = signal(false);

  /** Convenience flag for templates. */
  readonly isSystem = computed(() => this.scheme() === 'system');

  private mediaQuery?: MediaQueryList;

  constructor() {
    this.restore();
    this.applyTheme(this.theme());
    this.applyScheme(this.scheme());
    this.watchSystem();
  }

  /** Switches the active theme pack. */
  setTheme(theme: ShkThemeName): void {
    this.theme.set(theme);
    this.applyTheme(theme);
    this.persist(this.config.storageKey, theme);
  }

  /** Selects light, dark or system scheme. */
  setScheme(scheme: ShkColorScheme): void {
    this.scheme.set(scheme);
    this.applyScheme(scheme);
    this.persist(this.config.schemeStorageKey, scheme);
  }

  /** Flips between light and dark (leaves `system` on the opposite value). */
  toggleDark(): void {
    this.setScheme(this.isDark() ? 'light' : 'dark');
  }

  /** Applies a theme without persisting it (useful for previews). */
  previewTheme(theme: ShkThemeName): void {
    this.applyTheme(theme);
  }

  private restore(): void {
    if (!this.config.persist) return;

    const storedTheme = this.read(this.config.storageKey);
    if (storedTheme && !RETIRED_THEMES.includes(storedTheme)) this.theme.set(storedTheme);

    const storedScheme = this.read(this.config.schemeStorageKey) as ShkColorScheme | null;
    if (storedScheme === 'light' || storedScheme === 'dark' || storedScheme === 'system') {
      this.scheme.set(storedScheme);
    }
  }

  private applyTheme(theme: ShkThemeName): void {
    const root = this.doc?.documentElement;
    if (!root) return;

    if (theme === 'default') {
      root.removeAttribute(this.config.attribute);
    } else {
      root.setAttribute(this.config.attribute, theme);
    }
  }

  private applyScheme(scheme: ShkColorScheme): void {
    const root = this.doc?.documentElement;
    if (!root) return;

    const dark = scheme === 'dark' || (scheme === 'system' && this.prefersDark());
    root.classList.toggle(this.config.darkClass, dark);
    root.style.colorScheme = dark ? 'dark' : 'light';
    this.isDark.set(dark);
  }

  private watchSystem(): void {
    if (!this.win?.matchMedia) return;

    this.mediaQuery ??= this.win.matchMedia(DARK_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (this.scheme() !== 'system') return;
      this.applyScheme(event.matches ? 'dark' : 'light');
    };

    // Safari < 14 only supports addListener.
    if (this.mediaQuery.addEventListener) {
      this.mediaQuery.addEventListener('change', onChange);
    } else {
      this.mediaQuery.addListener(onChange);
    }
  }

  private prefersDark(): boolean {
    return this.win?.matchMedia?.(DARK_QUERY).matches ?? false;
  }

  private read(key: string): string | null {
    try {
      return this.win?.localStorage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  private persist(key: string, value: string): void {
    if (!this.config.persist) return;

    try {
      this.win?.localStorage?.setItem(key, value);
    } catch {
      // Storage can be blocked (private mode, iframe, quota). Theme still applies.
    }
  }
}
