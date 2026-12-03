/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { DOCUMENT } from '@angular/common';
import {
  Injectable,
  InjectionToken,
  Signal,
  computed,
  effect,
  inject,
  signal,
  untracked,
} from '@angular/core';

import { DATE_OPTIONS, NUMBER_OPTIONS } from './config.options';
import type {
  ShkConfigKey,
  ShkConfigValues,
  ShkOptionDef,
  ShkOptionEntry,
} from './config.types';

/** What a `with*()` feature contributes to the registry. */
export interface ShkConfigFeature {
  /** Extra option definitions to register. */
  options?: readonly ShkOptionDef[];
  /** App-level defaults for registered options (what `reset` returns to). */
  defaults?: Readonly<Record<string, unknown>>;
}

/** Features collected from `provideShk(...)`. */
export const SHK_CONFIG_FEATURES = new InjectionToken<readonly ShkConfigFeature[]>(
  'SHK_CONFIG_FEATURES',
);

/** Storage settings enabled by `withPersistence()`. */
export interface ShkConfigPersistence {
  /** localStorage key. Defaults to `shk-config`. */
  storageKey: string;
}

export const SHK_CONFIG_PERSISTENCE = new InjectionToken<ShkConfigPersistence>(
  'SHK_CONFIG_PERSISTENCE',
);

/**
 * Value held outside the registry (e.g. by `ShkThemeService`). The registry
 * reads and writes through it, so both stay in sync.
 */
export interface ShkOptionSource<T = unknown> {
  value: Signal<T>;
  set(value: T): void;
}

/**
 * Registry of the library's configurable options ("nomenclador" de opciones).
 *
 * Every option has a key (`dates.format`), a module, a type and a default.
 * Components read options as signals, so changing one at runtime updates every
 * component that uses it. A settings screen can list them with `options()`.
 *
 * ```ts
 * const config = inject(ShkConfigService);
 * config.get('dates.format')();          // 'dd/MM/yyyy'
 * config.set('numbers.currency', 'EUR');  // every price input/table updates
 * config.options();                       // definitions + current values
 * ```
 */
@Injectable({ providedIn: 'root' })
export class ShkConfigService {
  private readonly win = inject(DOCUMENT).defaultView;
  private readonly persistence = inject(SHK_CONFIG_PERSISTENCE, { optional: true });

  /** Registered definitions, by key. */
  private readonly defs = signal<ReadonlyMap<string, ShkOptionDef>>(new Map());
  /** Values set explicitly (anything else falls back to the definition's default). */
  private readonly values = signal<Readonly<Record<string, unknown>>>({});
  /** Options whose value lives elsewhere. */
  private readonly sources = signal<ReadonlyMap<string, ShkOptionSource>>(new Map());
  /** Stored values whose option is not registered yet; applied on `register`. */
  private pending: Record<string, unknown> = {};
  /** Cached per-key signals returned by `get`. */
  private readonly cache = new Map<string, Signal<unknown>>();

  /** Every registered option with its current value, in registration order. */
  readonly options: Signal<ShkOptionEntry[]> = computed(() =>
    [...this.defs().values()].map((def) => {
      const value = this.read(def.key);
      return { ...def, value, isDefault: sameValue(value, def.default) } as ShkOptionEntry;
    }),
  );

  /** Module names in registration order (`dates`, `numbers`, `theme`, …). */
  readonly modules: Signal<string[]> = computed(() => [
    ...new Set([...this.defs().values()].map((def) => def.module)),
  ]);

  constructor() {
    this.pending = this.loadStored();
    this.register([...DATE_OPTIONS, ...NUMBER_OPTIONS]);

    for (const feature of inject(SHK_CONFIG_FEATURES, { optional: true }) ?? []) {
      if (feature.options) this.register(feature.options);
      if (feature.defaults) this.setDefaults(feature.defaults);
    }

    if (this.persistence) {
      effect(() => this.save(this.values()));
    }
  }

  /** Current value of an option as a signal. Throws for unknown keys. */
  get<K extends ShkConfigKey>(key: K): Signal<ShkConfigValues[K]>;
  get<T = unknown>(key: string): Signal<T>;
  get(key: string): Signal<unknown> {
    this.requireDef(key);
    let sig = this.cache.get(key);
    if (!sig) {
      sig = computed(() => this.read(key));
      this.cache.set(key, sig);
    }
    return sig;
  }

  /** Whether an option is registered (e.g. `theme.*` only exists with `withTheme()`). */
  has(key: string): boolean {
    return untracked(this.defs).has(key);
  }

  /** Current value of an option (non-reactive read). */
  value<K extends ShkConfigKey>(key: K): ShkConfigValues[K];
  value<T = unknown>(key: string): T;
  value(key: string): unknown {
    return untracked(this.get(key));
  }

  /**
   * Sets an option. The value is validated against the definition (type,
   * choices, bounds); an invalid value throws and changes nothing.
   */
  set<K extends ShkConfigKey>(key: K, value: ShkConfigValues[K]): void;
  set(key: string, value: unknown): void;
  set(key: string, value: unknown): void {
    const def = this.requireDef(key);
    const valid = this.validate(def, value);
    const source = untracked(this.sources).get(key);
    if (source) {
      source.set(valid);
      return;
    }
    this.values.update((current) => ({ ...current, [key]: valid }));
  }

  /** Restores one option (or all of them) to its default. */
  reset(key?: string): void {
    const keys = key ? [key] : [...untracked(this.defs).keys()];
    for (const k of keys) {
      const def = this.requireDef(k);
      const source = untracked(this.sources).get(k);
      if (source) source.set(def.default);
    }
    this.values.update((current) => {
      if (!key) return {};
      const { [key]: _removed, ...rest } = current;
      return rest;
    });
  }

  /**
   * Adds option definitions (or replaces existing ones with the same key).
   * Stored values for them are applied if they are still valid.
   */
  register(defs: readonly ShkOptionDef[]): void {
    this.defs.update((current) => {
      const next = new Map(current);
      for (const def of defs) next.set(def.key, def);
      return next;
    });
    for (const def of defs) {
      if (!(def.key in this.pending)) continue;
      const stored = this.pending[def.key];
      delete this.pending[def.key];
      if (def.persist === false) continue;
      try {
        const valid = this.validate(def, stored);
        this.values.update((current) => ({ ...current, [def.key]: valid }));
      } catch {
        // Stale or hand-edited storage: ignore the value, keep the default.
      }
    }
  }

  /**
   * Binds an option to a value held elsewhere (used by `withTheme()` to share
   * `theme.name`/`theme.scheme` with `ShkThemeService`).
   */
  bind<T>(key: string, source: ShkOptionSource<T>): void {
    this.requireDef(key);
    this.sources.update((current) => new Map(current).set(key, source as ShkOptionSource));
  }

  /** Changes the defaults of registered options (`reset` returns to these). */
  private setDefaults(defaults: Readonly<Record<string, unknown>>): void {
    const updated: ShkOptionDef[] = [];
    for (const [key, value] of Object.entries(defaults)) {
      if (value === undefined) continue;
      const def = this.requireDef(key);
      updated.push({ ...def, default: this.validate(def, value) });
    }
    this.defs.update((current) => {
      const next = new Map(current);
      for (const def of updated) next.set(def.key, def);
      return next;
    });
  }

  private read(key: string): unknown {
    const source = this.sources().get(key);
    if (source) return source.value();
    const values = this.values();
    return key in values ? values[key] : this.defs().get(key)?.default;
  }

  private requireDef(key: string): ShkOptionDef {
    const def = untracked(this.defs).get(key);
    if (!def) {
      throw new Error(
        `[shk-config] Unknown option "${key}". Register it with withOptions() or ShkConfigService.register().`,
      );
    }
    return def;
  }

  /** Returns the value coerced to the option's type, or throws if it is not acceptable. */
  private validate(def: ShkOptionDef, value: unknown): unknown {
    const fail = (why: string): never => {
      throw new Error(`[shk-config] Invalid value for "${def.key}": ${why}.`);
    };

    switch (def.type) {
      case 'boolean':
        if (typeof value !== 'boolean') fail('expected a boolean');
        return value;
      case 'number': {
        const n = typeof value === 'string' && value.trim() !== '' ? Number(value) : value;
        if (typeof n !== 'number' || !isFinite(n)) fail('expected a number');
        if (def.min !== undefined && (n as number) < def.min) fail(`minimum is ${def.min}`);
        if (def.max !== undefined && (n as number) > def.max) fail(`maximum is ${def.max}`);
        return n;
      }
      case 'color':
        if (typeof value !== 'string') fail('expected a color string');
        if (value !== '' && !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value as string)) {
          fail('expected a hex color such as #2563eb (or empty)');
        }
        return value;
      case 'select': {
        const match = def.choices?.find((choice) => sameValue(choice.value, value));
        if (match) return match.value;
        if (def.allowCustom && typeof value === 'string' && value.trim() !== '') {
          return value.trim();
        }
        return fail('not one of the allowed choices');
      }
      default:
        if (typeof value !== 'string') fail('expected a string');
        return value;
    }
  }

  private loadStored(): Record<string, unknown> {
    if (!this.persistence) return {};
    try {
      const raw = this.win?.localStorage?.getItem(this.persistence.storageKey);
      const parsed = raw ? JSON.parse(raw) : null;
      return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
    } catch {
      return {};
    }
  }

  private save(values: Readonly<Record<string, unknown>>): void {
    if (!this.persistence) return;
    const defs = untracked(this.defs);
    // Keep stored values of options that are not registered yet (registered later).
    const stored: Record<string, unknown> = { ...this.pending };
    for (const [key, value] of Object.entries(values)) {
      if (defs.get(key)?.persist !== false) stored[key] = value;
    }
    try {
      this.win?.localStorage?.setItem(this.persistence.storageKey, JSON.stringify(stored));
    } catch {
      // Storage can be blocked (private mode, quota); the option still applies.
    }
  }
}

/** Value equality for option values (primitives and `null`). */
function sameValue(a: unknown, b: unknown): boolean {
  return a === b || (Number.isNaN(a) && Number.isNaN(b));
}
