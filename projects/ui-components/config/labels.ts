/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Injectable, InjectionToken, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';

import { SHK_DEFAULT_LABELS } from './default-labels';

/**
 * Labels the library shows for its own options and theme packs.
 *
 * Every definition carries an English fallback, so a translated label is
 * optional: when there is no translation the English one is used.
 */
@Injectable({ providedIn: 'root' })
export class ShkLabels {
  /** Explicit translations registered with `withLabels()`. */
  private readonly overrides = inject(SHK_LABEL_OVERRIDES);
  /** Transloco is optional: without it only the overrides and fallbacks apply. */
  private readonly transloco = this.injectTransloco();
  /** Bumped on every language change so signals reading `get()` recompute. */
  private readonly revision = signal(0);

  constructor() {
    if (!this.transloco) return;

    // The active language changes before its translation file is loaded, so
    // both events bump the revision: the first paints the English fallback,
    // the second the real translation.
    this.transloco.langChanges$.pipe(takeUntilDestroyed()).subscribe(() => this.bump());

    this.transloco.selectTranslation().pipe(takeUntilDestroyed()).subscribe({
      next: () => this.bump(),
      error: () => this.bump(),
    });
  }

  /**
   * Translation of `key`, or `fallback` when there is none. Reads the language
   * signal, so it can be used inside `computed`.
   *
   * `params` interpolates `{{name}}` placeholders in the translation, in the
   * explicit override and in the fallback, so a count or a step name works
   * with or without Transloco.
   */
  get(key: string | undefined, fallback: string, params?: Record<string, unknown>): string {
    this.revision();
    if (!key) return this.interpolate(fallback, params);

    // Own keys only: `toString`, `constructor`… must not resolve to methods.
    const override = Object.hasOwn(this.overrides, key) ? this.overrides[key] : undefined;
    if (override) return this.interpolate(override, params);

    const transloco = this.transloco;
    if (!transloco) return this.interpolate(fallback, params);

    try {
      const value = transloco.translate(key, params);
      // Transloco returns the key (or an empty string) when it is missing, and
      // may return an inherited method for keys such as `toString`.
      return typeof value === 'string' && value && value !== key
        ? value
        : this.interpolate(fallback, params);
    } catch {
      return this.interpolate(fallback, params);
    }
  }

  /**
   * Translation of one of the library's own keys (see `SHK_DEFAULT_LABELS`),
   * with its built-in English text as the fallback. An unknown key falls back
   * to itself, so a literal message passed where a key is expected still shows.
   */
  t(key: string, params?: Record<string, unknown>): string {
    // Own keys only: `toString`, `constructor`… must not resolve to methods.
    const fallback = Object.hasOwn(SHK_DEFAULT_LABELS, key) ? SHK_DEFAULT_LABELS[key] : key;
    return this.get(key, fallback, params);
  }

  /** Fills `{{name}}` placeholders left in an override or an English fallback. */
  private interpolate(template: string, params?: Record<string, unknown>): string {
    if (!params) return template;
    return template.replace(/\{\{\s*(\w+)\s*\}\}/g, (match, name: string) =>
      name in params ? String(params[name]) : match,
    );
  }

  /** Forces every signal that read `get()` to recompute. */
  private bump(): void {
    this.revision.update((value) => value + 1);
  }

  /** Transloco is an optional peer: a missing provider must not break the app. */
  private injectTransloco(): TranslocoService | null {
    try {
      return inject(TranslocoService, { optional: true }) ?? null;
    } catch {
      return null;
    }
  }
}

/** Explicit label translations (`withLabels()`), keyed by translation key. */
export const SHK_LABEL_OVERRIDES = new InjectionToken<Readonly<Record<string, string>>>(
  'SHK_LABEL_OVERRIDES',
  { providedIn: 'root', factory: () => ({}) },
);
