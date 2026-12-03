import { Injectable, signal } from '@angular/core';

/**
 * Visitor counter for the showcase.
 *
 * GitHub Pages is static, so there is no server that can append to a text
 * file. The count is kept by a tiny public counter service (Abacus) and cached
 * locally so the number renders instantly. If the service is unreachable the
 * component falls back to the per-browser count, never breaking the page.
 */
@Injectable({ providedIn: 'root' })
export class VisitCounterService {
  private readonly base = 'https://abacus.jasoncameron.dev';
  private readonly namespace = 'shirkasoft';
  private readonly key = 'showcase';
  private readonly cacheKey = 'shk-visit-count';
  private readonly sessionKey = 'shk-visit-counted';

  /** Total visits, or `null` while loading. */
  readonly count = signal<number | null>(this.readCache());

  /** Where the number came from. */
  readonly source = signal<'remote' | 'local' | null>(null);

  /** `true` when the page has finished resolving the counter. */
  readonly ready = signal(false);

  constructor() {
    void this.resolve();
  }

  private async resolve(): Promise<void> {
    const alreadyCounted = this.readSession();
    let path = alreadyCounted ? 'get' : 'hit';

    try {
      let response = await fetch(`${this.base}/${path}/${this.namespace}/${this.key}`, {
        headers: { accept: 'application/json' },
      });

      // A brand new key has no value yet: `get` answers 404, so register the hit.
      if (response.status === 404 && path === 'get') {
        path = 'hit';
        response = await fetch(`${this.base}/${path}/${this.namespace}/${this.key}`, {
          headers: { accept: 'application/json' },
        });
      }

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const data = (await response.json()) as { value?: number };
      if (typeof data.value !== 'number') throw new Error('Invalid payload');

      this.count.set(data.value);
      this.source.set('remote');
      this.writeCache(data.value);
      if (!alreadyCounted) this.writeSession();
    } catch {
      // Offline / blocked / service down: keep the cached or local number.
      this.source.set('local');
      const local = this.bumpLocal();
      this.count.set(local);
      this.writeCache(local);
    } finally {
      this.ready.set(true);
    }
  }

  private bumpLocal(): number {
    const next = (this.readCache() ?? 0) + 1;
    return next;
  }

  private readCache(): number | null {
    try {
      const raw = localStorage.getItem(this.cacheKey);
      const value = raw ? Number(raw) : NaN;
      return Number.isFinite(value) && value > 0 ? value : null;
    } catch {
      return null;
    }
  }

  private writeCache(value: number): void {
    try {
      localStorage.setItem(this.cacheKey, String(value));
    } catch {
      // Ignore storage restrictions.
    }
  }

  private readSession(): boolean {
    try {
      return sessionStorage.getItem(this.sessionKey) === '1';
    } catch {
      return false;
    }
  }

  private writeSession(): void {
    try {
      sessionStorage.setItem(this.sessionKey, '1');
    } catch {
      // Ignore storage restrictions.
    }
  }
}
