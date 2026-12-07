/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { SHK_CONFIG_FEATURES, SHK_CONFIG_PERSISTENCE, ShkConfigService } from './config.service';
import type { ShkConfigFeature } from './config.service';
import type { ShkOptionDef } from './config.types';

const EXTRA_OPTIONS: readonly ShkOptionDef[] = [
  { key: 'app.mode', module: 'app', type: 'string', default: 'light', scope: 'shared' },
  { key: 'app.pageSize', module: 'app', type: 'number', default: 10 },
];

function create(feature?: ShkConfigFeature): ShkConfigService {
  TestBed.configureTestingModule({
    providers: [
      { provide: SHK_CONFIG_PERSISTENCE, useValue: { storageKey: 'shk-test-config' } },
      ...(feature ? [{ provide: SHK_CONFIG_FEATURES, multi: true, useValue: feature }] : []),
    ],
  });
  return TestBed.inject(ShkConfigService);
}

describe('ShkConfigService', () => {
  beforeEach(() => localStorage.clear());

  it('reads the default until the option is set', () => {
    const config = create();

    expect(config.value('dates.format')).toBe('');
    expect(config.options().find((option) => option.key === 'dates.format')?.source).toBe('default');
  });

  it('stores device values and persists them', () => {
    const config = create();
    config.set('dates.format', 'yyyy-MM-dd');

    expect(config.value('dates.format')).toBe('yyyy-MM-dd');
    expect(config.options().find((option) => option.key === 'dates.format')?.source).toBe('device');

    TestBed.tick();
    expect(localStorage.getItem('shk-test-config')).toContain('yyyy-MM-dd');
  });

  it('writes shared-scoped options to the shared layer', () => {
    const config = create({ options: EXTRA_OPTIONS });
    config.set('app.mode', 'dark');

    expect(config.value('app.mode')).toBe('dark');
    expect(config.shared()['app.mode']).toBe('dark');
    expect(config.device()['app.mode']).toBeUndefined();
  });

  it('prefers the device value over the shared one', () => {
    const config = create({ options: EXTRA_OPTIONS });
    config.setShared({ 'app.mode': 'dark' });
    expect(config.value('app.mode')).toBe('dark');

    config.set('app.mode', 'light', 'device');
    expect(config.value('app.mode')).toBe('light');
    expect(config.shared()['app.mode']).toBe('dark');
  });

  it('ignores shared values that are not valid for the option', () => {
    const config = create({ options: EXTRA_OPTIONS });
    config.setShared({ 'app.pageSize': 'not-a-number', 'unknown.key': 1 });

    expect(config.value('app.pageSize')).toBe(10);
    expect(config.shared()).toEqual({});
  });

  it('routes writes to the draft while previewing', () => {
    const config = create({ options: EXTRA_OPTIONS });
    config.setShared({ 'app.mode': 'dark' });

    config.beginDraft();
    config.set('app.mode', 'light');

    expect(config.value('app.mode')).toBe('light');
    expect(config.options().find((option) => option.key === 'app.mode')?.source).toBe('draft');
    expect(config.shared()['app.mode']).toBe('dark');
  });

  it('lets an explicit layer bypass the preview', () => {
    const config = create({ options: EXTRA_OPTIONS });
    config.beginDraft();

    // e.g. the header light/dark toggle while an admin screen is editing:
    // that choice is the user's, so it must not enter the draft.
    config.set('app.mode', 'dark', 'device');

    expect(config.value('app.mode')).toBe('dark');
    expect(config.options().find((option) => option.key === 'app.mode')?.source).toBe('device');
    expect(config.device()['app.mode']).toBe('dark');
    expect(config.draft()).toEqual({});

    config.discardDraft();
    expect(config.value('app.mode')).toBe('dark');
  });

  it('discards the draft without touching the shared layer', () => {
    const config = create({ options: EXTRA_OPTIONS });
    config.setShared({ 'app.mode': 'dark' });
    config.beginDraft();
    config.set('app.mode', 'light');
    config.discardDraft();

    expect(config.value('app.mode')).toBe('dark');
  });

  it('commits the draft to the shared layer', () => {
    const config = create({ options: EXTRA_OPTIONS });
    config.setShared({ 'app.mode': 'dark' });
    config.beginDraft();
    config.set('app.mode', 'light');
    config.commitDraft();

    expect(config.value('app.mode')).toBe('light');
    expect(config.shared()['app.mode']).toBe('light');
    expect(config.isPreviewing()).toBe(false);
  });

  it('resets one option to its default', () => {
    const config = create();
    config.set('dates.format', 'yyyy-MM-dd');
    config.reset('dates.format');

    expect(config.value('dates.format')).toBe('');
  });

  it('rejects invalid values without changing anything', () => {
    const config = create();

    expect(() => config.set('dates.hourFormat', '25')).toThrowError(/not one of the allowed choices/);
    expect(config.value('dates.hourFormat')).toBe('24');
  });

  it('applies the current value and follows later changes', () => {
    const config = create();
    const seen: unknown[] = [];

    config.apply('dates.format', (value) => seen.push(value));
    expect(seen).toEqual(['']);

    config.set('dates.format', 'dd/MM/yyyy');
    TestBed.tick();
    expect(seen).toEqual(['', 'dd/MM/yyyy']);
  });

  it('does not track the signals an applier reads', () => {
    const config = create();
    const applied = signal('light');
    const seen: unknown[] = [];

    // Mirrors `ShkThemeService.setScheme()`, which reads `scheme()` to bail out
    // when the value is the same. Those reads must not become dependencies, or
    // the effect would re-run and restore the previous value.
    config.apply('dates.format', (value) => {
      applied();
      seen.push(value);
    });
    // The registration itself schedules one run of the effect; flush it so the
    // assertions below only observe what the signal change does.
    TestBed.tick();
    seen.length = 0;

    applied.set('dark');
    TestBed.tick();
    expect(seen).toEqual([]);

    config.set('dates.format', 'dd/MM/yyyy');
    TestBed.tick();
    expect(seen).toEqual(['dd/MM/yyyy']);
  });
});
