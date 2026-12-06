/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { SHK_CONFIG_PERSISTENCE, ShkConfigService } from './config.service';
import {
  SHK_CONFIG_STORE,
  ShkConfigConflictError,
  ShkConfigStore,
  ShkConfigSync,
  configRevision,
} from './config.sync';

/** In-memory store with optimistic locking, like a backend would be. */
class FakeStore implements ShkConfigStore {
  values: Record<string, unknown> = {};
  revision = '';
  saves = 0;

  async load() {
    return { values: { ...this.values }, revision: this.revision };
  }

  async save(values: Readonly<Record<string, unknown>>, revision: string | null) {
    if (revision !== this.revision) {
      throw new ShkConfigConflictError(revision, this.revision);
    }
    this.saves += 1;
    this.values = { ...values };
    this.revision = await configRevision(values);
    return { values: { ...this.values }, revision: this.revision };
  }
}

function create(store?: ShkConfigStore) {
  TestBed.configureTestingModule({
    providers: [
      { provide: SHK_CONFIG_PERSISTENCE, useValue: { storageKey: 'shk-test-sync' } },
      ...(store ? [{ provide: SHK_CONFIG_STORE, useValue: store }] : []),
    ],
  });
  return {
    config: TestBed.inject(ShkConfigService),
    sync: TestBed.inject(ShkConfigSync),
  };
}

describe('configRevision', () => {
  it('is stable regardless of key order', async () => {
    const a = await configRevision({ 'a.x': 1, 'a.y': 'two' });
    const b = await configRevision({ 'a.y': 'two', 'a.x': 1 });

    expect(a).toBe(b);
    expect(a).toMatch(/^[0-9a-f]{16}$/);
  });

  it('changes when a value changes', async () => {
    expect(await configRevision({ 'a.x': 1 })).not.toBe(await configRevision({ 'a.x': 2 }));
  });
});

describe('ShkConfigSync', () => {
  beforeEach(() => localStorage.clear());

  it('is unavailable without a store', () => {
    const { sync } = create();

    expect(sync.available).toBe(false);
  });

  it('loads the shared layer from the store', async () => {
    const store = new FakeStore();
    store.values = { 'dates.format': 'yyyy-MM-dd' };
    store.revision = await configRevision(store.values);
    const { config, sync } = create(store);

    await sync.load();

    expect(sync.status()).toBe('idle');
    expect(sync.revision()).toBe(store.revision);
    expect(config.value('dates.format')).toBe('yyyy-MM-dd');
  });

  it('reports the draft as dirty and saves it', async () => {
    const store = new FakeStore();
    store.revision = await configRevision(store.values);
    const { config, sync } = create(store);
    await sync.load();

    sync.preview();
    expect(sync.isDirty()).toBe(false);

    config.set('dates.format', 'dd/MM/yyyy');
    expect(sync.isDirty()).toBe(true);

    await sync.save();

    expect(sync.isDirty()).toBe(false);
    expect(store.values['dates.format']).toBe('dd/MM/yyyy');
    expect(sync.revision()).toBe(store.revision);
  });

  it('keeps the draft and reports the conflict when the revision is stale', async () => {
    const store = new FakeStore();
    store.revision = await configRevision(store.values);
    const { config, sync } = create(store);
    await sync.load();

    sync.preview();
    config.set('dates.format', 'dd/MM/yyyy');

    // Another admin saved in the meantime.
    store.revision = await configRevision({ 'dates.format': 'MM/dd/yyyy' });

    await sync.save();

    expect(sync.status()).toBe('error');
    expect(sync.error()).toBeInstanceOf(ShkConfigConflictError);
    expect(sync.isDirty()).toBe(true);
    expect(store.values['dates.format']).toBeUndefined();
  });

  it('throws the draft away on discard', async () => {
    const store = new FakeStore();
    store.values = { 'dates.format': 'yyyy-MM-dd' };
    store.revision = await configRevision(store.values);
    const { config, sync } = create(store);
    await sync.load();

    sync.preview();
    config.set('dates.format', 'dd/MM/yyyy');
    sync.discard();

    expect(sync.isDirty()).toBe(false);
    expect(config.value('dates.format')).toBe('yyyy-MM-dd');
  });
});
