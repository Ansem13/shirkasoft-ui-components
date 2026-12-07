/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Injectable, InjectionToken, computed, inject, signal } from '@angular/core';

import { ShkConfigService } from './config.service';

/** Values and revision returned by a {@link ShkConfigStore}. */
export interface ShkConfigSnapshot {
  /** Stored values, by option key. Keys equal to the default may be omitted. */
  values: Readonly<Record<string, unknown>>;
  /** Opaque revision of `values`; sent back on `save` to detect lost updates. */
  revision: string;
}

/**
 * Persistence of the shared layer (usually the backend).
 *
 * The library never talks to the network: the app implements this and passes
 * it to `withSharedConfig()`. `save` must fail with
 * {@link ShkConfigConflictError} when `revision` is not the current one.
 */
export interface ShkConfigStore {
  load(): Promise<ShkConfigSnapshot>;
  save(
    values: Readonly<Record<string, unknown>>,
    revision: string | null,
  ): Promise<ShkConfigSnapshot>;
}

/** The app's {@link ShkConfigStore}, enabled with `withSharedConfig()`. */
export const SHK_CONFIG_STORE = new InjectionToken<ShkConfigStore>('SHK_CONFIG_STORE');

/** The shared values changed on the server since they were loaded. */
export class ShkConfigConflictError extends Error {
  constructor(readonly expected: string | null, readonly actual: string | null) {
    super(
      `[shk-config] The shared configuration changed on the server (expected revision ${expected}, got ${actual}). Load it again before saving.`,
    );
    this.name = 'ShkConfigConflictError';
  }
}

/** State of a {@link ShkConfigSync} operation. */
export type ShkConfigSyncStatus = 'idle' | 'loading' | 'saving' | 'error';

/**
 * Loads, previews and saves the shared layer.
 *
 * ```ts
 * const sync = inject(ShkConfigSync);
 * await sync.load();      // shared values from the backend
 * sync.preview();         // the admin screen now edits a draft
 * sync.isDirty();         // true once something changed
 * await sync.save();      // draft → shared (backend)
 * sync.discard();         // throw the draft away
 * ```
 *
 * While a preview is active, every `ShkConfigService.set()` goes to the draft,
 * so the same settings screen (and the same `shk-theme-picker`) works for both
 * the user and the admin without knowing about layers.
 */
@Injectable({ providedIn: 'root' })
export class ShkConfigSync {
  private readonly config = inject(ShkConfigService);
  private readonly store = inject(SHK_CONFIG_STORE, { optional: true });

  /** Whether a store is configured (`withSharedConfig()`). */
  readonly available = !!this.store;
  readonly status = signal<ShkConfigSyncStatus>('idle');
  /** Revision of the loaded values; `null` until the first load. */
  readonly revision = signal<string | null>(null);
  /** Last error (conflict, network…), or `null`. */
  readonly error = signal<unknown>(null);
  /** True when the draft differs from the shared values. */
  readonly isDirty = computed(() => {
    const draft = this.config.draft();
    if (!draft) return false;
    const shared = this.config.shared();
    return Object.entries(draft).some(([key, value]) => !(key in shared) || shared[key] !== value);
  });

  /** Reads the shared layer from the store. */
  async load(): Promise<void> {
    if (!this.store) return;
    this.status.set('loading');
    this.error.set(null);
    try {
      const snapshot = await this.store.load();
      this.config.setShared(snapshot.values);
      this.revision.set(snapshot.revision);
      this.status.set('idle');
    } catch (error) {
      this.error.set(error);
      this.status.set('error');
    }
  }

  /** Starts editing a draft of the shared layer (live preview). */
  preview(): void {
    this.config.beginDraft();
  }

  /** Saves the draft to the store and makes it the shared layer. */
  async save(): Promise<void> {
    if (!this.store) return;
    this.status.set('saving');
    this.error.set(null);
    const values = { ...this.config.shared(), ...(this.config.draft() ?? {}) };
    try {
      const snapshot = await this.store.save(values, this.revision());
      this.config.setShared(snapshot.values);
      this.revision.set(snapshot.revision);
      this.config.discardDraft();
      this.status.set('idle');
    } catch (error) {
      this.error.set(error);
      this.status.set('error');
    }
  }

  /** Throws the draft away and keeps the current shared values. */
  discard(): void {
    this.config.discardDraft();
    this.error.set(null);
    this.status.set('idle');
  }
}

/**
 * Revision of a set of values: `sha256(canonical_json(values))`, first 16 hex
 * characters. Key order does not matter, so equal values give equal revisions.
 *
 * Used by stores that keep the values locally; a backend can compute the same
 * string to reject lost updates.
 */
export async function configRevision(values: Readonly<Record<string, unknown>>): Promise<string> {
  const json = JSON.stringify(canonicalize(values));
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) return fnv1a(json);

  const digest = await subtle.digest('SHA-256', new TextEncoder().encode(json));
  return [...new Uint8Array(digest)]
    .map((byte) => byte.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 16);
}

/** Object with its keys sorted recursively (stable JSON). */
function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value && typeof value === 'object') {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      out[key] = canonicalize((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

/** Non-cryptographic fallback for environments without `crypto.subtle`. */
function fnv1a(text: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}
