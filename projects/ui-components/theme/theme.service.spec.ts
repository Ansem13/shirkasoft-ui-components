/**
 * 1.x compatibility of `ShkThemeService`: with `withTheme()` the registry owns
 * the selection; with the legacy `provideShkTheme()` it still persists.
 */
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideShk, withTheme, ShkConfigService } from 'shirkasoft-ui-components/config';
import { provideShkTheme } from 'shirkasoft-ui-components/theme';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { ShkThemeService } from './theme.service';

describe('ShkThemeService (1.x compatibility)', () => {
  beforeEach(() => {
    localStorage.clear();
    document.documentElement.removeAttribute('data-shk-theme');
    document.documentElement.classList.remove('dark');
  });

  afterEach(() => {
    TestBed.resetTestingModule();
    localStorage.clear();
  });

  it('writes selections to the configuration registry with withTheme()', () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideShk(withTheme())],
    });

    const config = TestBed.inject(ShkConfigService);
    const theme = TestBed.inject(ShkThemeService);

    theme.setTheme('violet');
    expect(config.value('theme.name')).toBe('violet');
    expect(theme.theme()).toBe('violet');
    expect(document.documentElement.getAttribute('data-shk-theme')).toBe('violet');

    theme.setScheme('dark');
    expect(config.value('theme.scheme')).toBe('dark');
    expect(theme.isDark()).toBe(true);
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('keeps restoring and persisting with the legacy provideShkTheme()', () => {
    localStorage.setItem('shk-theme', 'ocean');
    localStorage.setItem('shk-scheme', 'dark');
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideShkTheme()],
    });

    const theme = TestBed.inject(ShkThemeService);

    expect(theme.theme()).toBe('ocean');
    expect(theme.isDark()).toBe(true);

    theme.setTheme('sunset');
    expect(localStorage.getItem('shk-theme')).toBe('sunset');
  });
});
