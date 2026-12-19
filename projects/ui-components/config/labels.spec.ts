/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { computed } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  TRANSLOCO_LOADER,
  Translation,
  TranslocoLoader,
  TranslocoService,
  provideTransloco,
} from '@jsverse/transloco';
import { Observable, Subject } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { SHK_LABEL_OVERRIDES, ShkLabels } from './labels';

/** Loader whose translation arrives after the service subscribed (real apps load late). */
class LateLoader implements TranslocoLoader {
  private readonly pending = new Map<string, Subject<Translation>>();

  getTranslation(lang: string): Observable<Translation> {
    const subject = this.pending.get(lang) ?? new Subject<Translation>();
    this.pending.set(lang, subject);
    return subject.asObservable();
  }

  push(lang: string, translation: Translation): void {
    this.pending.get(lang)?.next(translation);
  }
}

function setup(overrides?: Record<string, string>): {
  labels: ShkLabels;
  transloco: TranslocoService;
  loader: LateLoader;
} {
  TestBed.configureTestingModule({
    providers: [
      provideTransloco({
        config: { availableLangs: ['en', 'es'], defaultLang: 'en', fallbackLang: 'en' },
        loader: LateLoader,
      }),
      ...(overrides ? [{ provide: SHK_LABEL_OVERRIDES, useValue: overrides }] : []),
    ],
  });

  return {
    labels: TestBed.inject(ShkLabels),
    transloco: TestBed.inject(TranslocoService),
    loader: TestBed.inject(TRANSLOCO_LOADER) as LateLoader,
  };
}

/** An app that does not configure Transloco: only overrides and fallbacks apply. */
function setupWithoutTransloco(overrides?: Record<string, string>): ShkLabels {
  TestBed.configureTestingModule({
    providers: overrides ? [{ provide: SHK_LABEL_OVERRIDES, useValue: overrides }] : [],
  });

  return TestBed.inject(ShkLabels);
}

describe('ShkLabels', () => {
  beforeEach(() => localStorage.clear());

  it('uses the English fallback while the translation is still loading', () => {
    const { labels } = setup();
    const label = computed(() => labels.get('theme.presets.ocean', 'Ocean'));

    expect(label()).toBe('Ocean');
  });

  it('recomputes labels when the initial translation arrives (regression)', () => {
    const { labels, loader } = setup();
    const label = computed(() => labels.get('theme.presets.ocean', 'Ocean'));

    expect(label()).toBe('Ocean');

    loader.push('en', { theme: { presets: { ocean: 'Ocean pack' } } });

    expect(label()).toBe('Ocean pack');
  });

  it('recomputes labels when the language changes', () => {
    const { labels, transloco, loader } = setup();
    const label = computed(() => labels.get('theme.presets.ocean', 'Ocean'));

    loader.push('en', { theme: { presets: { ocean: 'Ocean pack' } } });
    expect(label()).toBe('Ocean pack');

    transloco.setActiveLang('es');
    loader.push('es', { theme: { presets: { ocean: 'Paquete océano' } } });

    expect(label()).toBe('Paquete océano');
  });

  it('t() uses the built-in English text and never resolves inherited keys', () => {
    const { labels } = setup();

    expect(labels.t('table.pageReport', { from: 1, to: 10, total: 12 })).toBe(
      'Showing 1 to 10 of 12 records',
    );
    expect(labels.t('toString')).toBe('toString');
    expect(labels.t('constructor')).toBe('constructor');
  });

  it('prefers explicit overrides over Transloco and the fallback', () => {
    const { labels, loader } = setup({ 'theme.presets.ocean': 'Override' });
    const label = computed(() => labels.get('theme.presets.ocean', 'Ocean'));

    expect(label()).toBe('Override');

    loader.push('en', { theme: { presets: { ocean: 'Ocean pack' } } });

    expect(label()).toBe('Override');
  });

  it('falls back when the translation is missing or equals the key', () => {
    const { labels, loader } = setup();
    const label = computed(() => labels.get('theme.presets.ocean', 'Ocean'));

    loader.push('en', {});

    expect(label()).toBe('Ocean');
  });

  it('interpolates params in the translation', () => {
    const { labels, loader } = setup();
    const label = computed(() => labels.get('wizard.emptyStep', 'No content for {{step}}', { step: 'Summary' }));

    loader.push('en', { wizard: { emptyStep: 'Nothing rendered for {{step}}' } });

    expect(label()).toBe('Nothing rendered for Summary');
  });

  it('interpolates params in the English fallback without Transloco', () => {
    const labels = setupWithoutTransloco();

    expect(labels.get('timeline.items', '{{count}} items', { count: 3 })).toBe('3 items');
  });

  it('interpolates params in an explicit override', () => {
    const { labels } = setup({ 'wizard.emptyStep': 'Sin contenido para {{step}}' });

    expect(labels.get('wizard.emptyStep', 'No content for {{step}}', { step: 'Resumen' })).toBe(
      'Sin contenido para Resumen',
    );
  });

  it('leaves unknown placeholders untouched', () => {
    const labels = setupWithoutTransloco();

    expect(labels.get('x.y', 'Hello {{name}}', { other: 1 })).toBe('Hello {{name}}');
  });
});
