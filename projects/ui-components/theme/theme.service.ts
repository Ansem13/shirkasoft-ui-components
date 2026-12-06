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

/**
 * Applies the color theme.
 *
 * Themes are plain CSS custom properties, so switching a theme is just an
 * attribute change on `<html>` — no component re-render involved.
 *
 * The service only *applies*: `theme.name` and `theme.scheme` are options of
 * `ShkConfigService`, which owns the value and its persistence (device layer,
 * shared layer or an admin preview). `withTheme()` connects both.
 */
@Injectable({ providedIn: 'root' })
export class ShkThemeService {
  private readonly doc = inject(DOCUMENT);
  private readonly config = inject(SHK_THEME_CONFIG);
  private readonly win = this.doc.defaultView;

  /** Every theme name the service knows about. */
  readonly availableThemes = SHK_THEMES;

  /** Currently applied theme. */
  readonly theme = signal<ShkThemeName>(this.config.defaultTheme);

  /** Currently applied scheme (`light`, `dark` or `system`). */
  readonly scheme = signal<ShkColorScheme>(this.config.defaultScheme);

  /** `true` when dark colors are being applied. */
  readonly isDark = signal(false);

  /** Convenience flag for templates. */
  readonly isSystem = computed(() => this.scheme() === 'system');

  private mediaQuery?: MediaQueryList;

  constructor() {
    this.applyTheme(this.theme());
    this.applyScheme(this.scheme());
    this.watchSystem();
  }

  /** Switches the active theme pack. */
  setTheme(theme: ShkThemeName): void {
    if (this.theme() === theme) return;
    this.theme.set(theme);
    this.applyTheme(theme);
  }

  /** Selects light, dark or system scheme. */
  setScheme(scheme: ShkColorScheme): void {
    if (this.scheme() === scheme) return;
    this.scheme.set(scheme);
    this.applyScheme(scheme);
  }

  /** Flips between light and dark (leaves `system` on the opposite value). */
  toggleDark(): void {
    this.setScheme(this.isDark() ? 'light' : 'dark');
  }

  /** Applies a theme without changing the stored value (useful for previews). */
  previewTheme(theme: ShkThemeName): void {
    this.applyTheme(theme);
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
}
