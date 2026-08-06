import { Injectable, computed, effect, signal } from '@angular/core';
import type { CatalogEntry, ComponentProperty } from './catalog';
import { CATALOG_BY_ROUTE, CATALOG_BY_ID } from './catalog';

export interface ComponentState {
  propertyName: string;
  value: string | number | boolean;
}

export interface TabState {
  selected: 'preview' | 'code' | 'api' | 'a11y' | 'examples' | 'performance';
}

const STORAGE_KEY = 'shk-showcase-state';

interface PersistedState {
  themeMode: 'light' | 'dark' | 'high-contrast';
  primaryColor: string;
  borderRadius: number;
  rtl: boolean;
  showGrid: boolean;
  favorites: string[];
  recentlyUsed: string[];
  theme: Record<string, string>;
}

const DEFAULT_THEME: Record<string, string> = {
  '--shk-primary-600': '#059669',
  '--shk-primary-500': '#10b981',
  '--shk-success-600': '#16a34a',
  '--shk-info-600': '#2563eb',
  '--shk-warning-600': '#ca8a04',
  '--shk-error-600': '#dc2626',
  '--shk-surface-50': '#fafafa',
  '--shk-radius-md': '0.5rem',
  '--shk-radius-lg': '0.75rem',
};

@Injectable({ providedIn: 'root' })
export class PlaygroundService {
  /** Current component id being inspected. */
  readonly activeId = signal<string | null>(null);

  /** Component-level state per id, persisted in memory only. */
  private readonly stateById = signal<Record<string, ComponentState[]>>({});

  /** Active tab per id. */
  readonly tab = signal<TabState['selected']>('preview');

  /** Color mode. */
  readonly themeMode = signal<PersistedState['themeMode']>('light');

  /** Current primary color override. */
  readonly primaryColor = signal('#059669');

  /** Border radius override in rem. */
  readonly borderRadius = signal(0.5);

  /** Live CSS variable overrides applied to the root. */
  readonly theme = signal<Record<string, string>>(DEFAULT_THEME);

  /** Responsive preview frame. */
  readonly responsiveMode = signal<'desktop' | 'tablet' | 'phone'>('desktop');

  /** UI toggles. */
  readonly rtl = signal(false);
  readonly showGrid = signal(false);
  readonly fullscreen = signal(false);

  /** Favorites. */
  readonly favorites = signal<string[]>([]);

  /** Recently used components. */
  readonly recentlyUsed = signal<string[]>([]);

  /** Command palette open state. */
  readonly commandPaletteOpen = signal(false);

  /** Sidebar collapsed state. */
  readonly sidebarCollapsed = signal(false);

  /** Theme editor open. */
  readonly themeEditorOpen = signal(false);

  /** Active category filter. */
  readonly categoryFilter = signal<string | null>(null);

  /** Search query. */
  readonly query = signal('');

  /** Selected device viewport. */
  readonly viewportWidth = computed(() => {
    switch (this.responsiveMode()) {
      case 'phone':
        return 390;
      case 'tablet':
        return 768;
      default:
        return '100%';
    }
  });

  /** Active component entry resolved by id. */
  readonly activeEntry = computed<CatalogEntry | null>(() => {
    const id = this.activeId();
    return id ? CATALOG_BY_ID[id] ?? null : null;
  });

  /** Component-level state for the active entry, mapped as a record. */
  readonly activeState = computed<Record<string, string | number | boolean>>(() => {
    const id = this.activeId();
    if (!id) return {};
    const arr = this.stateById()[id] ?? [];
    return arr.reduce<Record<string, string | number | boolean>>((acc, cur) => {
      acc[cur.propertyName] = cur.value;
      return acc;
    }, {});
  });

  constructor() {
    this.hydrate();
    // Persist on changes.
    effect(() => {
      const snapshot: PersistedState = {
        themeMode: this.themeMode(),
        primaryColor: this.primaryColor(),
        borderRadius: this.borderRadius(),
        rtl: this.rtl(),
        showGrid: this.showGrid(),
        favorites: this.favorites(),
        recentlyUsed: this.recentlyUsed(),
        theme: this.theme(),
      };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
      } catch {
        /* noop */
      }
    });

    // Apply theme mode + rtl + custom vars on root.
    effect(() => {
      const root = document.documentElement;
      root.classList.toggle('dark', this.themeMode() === 'dark');
      root.classList.toggle('shk-hc', this.themeMode() === 'high-contrast');
      root.setAttribute('dir', this.rtl() ? 'rtl' : 'ltr');
      const vars = this.theme();
      for (const [k, v] of Object.entries(vars)) {
        root.style.setProperty(k, v);
      }
    });
  }

  /** Set active component id. */
  setActive(entry: CatalogEntry): void {
    this.activeId.set(entry.id);
    this.tab.set('preview');
    if (!this.stateById()[entry.id]) {
      const defaults = entry.properties.map<ComponentState>((p) => ({
        propertyName: p.name,
        value: p.defaultValue,
      }));
      this.stateById.update((s) => ({ ...s, [entry.id]: defaults }));
    }
    this.recentlyUsed.update((list) => {
      const filtered = list.filter((id) => id !== entry.id);
      return [entry.id, ...filtered].slice(0, 6);
    });
  }

  /** Set active by route. */
  setActiveByRoute(route: string): void {
    const entry = CATALOG_BY_ROUTE[route] ?? CATALOG_BY_ROUTE[route.replace('/', '')];
    if (entry) this.setActive(entry);
  }

  /** Update a single property. */
  updateProperty(name: string, value: string | number | boolean): void {
    const id = this.activeId();
    if (!id) return;
    this.stateById.update((s) => {
      const current = s[id] ?? [];
      const next = current.map((c) => (c.propertyName === name ? { ...c, value } : c));
      if (!next.some((c) => c.propertyName === name)) {
        next.push({ propertyName: name, value });
      }
      return { ...s, [id]: next };
    });
  }

  /** Reset to defaults. */
  resetProperties(): void {
    const entry = this.activeEntry();
    if (!entry) return;
    this.stateById.update((s) => ({
      ...s,
      [entry.id]: entry.properties.map<ComponentState>((p) => ({
        propertyName: p.name,
        value: p.defaultValue,
      })),
    }));
  }

  /** Toggle favorite. */
  toggleFavorite(id: string): void {
    this.favorites.update((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );
  }

  /** Open command palette. */
  toggleCommandPalette(open?: boolean): void {
    this.commandPaletteOpen.update((v) => (open === undefined ? !v : open));
  }

  /** Open theme editor. */
  toggleThemeEditor(open?: boolean): void {
    this.themeEditorOpen.update((v) => (open === undefined ? !v : open));
  }

  /** Update theme variable. */
  updateThemeVar(name: string, value: string): void {
    this.theme.update((t) => ({ ...t, [name]: value }));
    if (name === '--shk-primary-600' || name === '--shk-primary-500') {
      this.primaryColor.set(value);
    }
  }

  /** Reset theme to defaults. */
  resetTheme(): void {
    this.theme.set({ ...DEFAULT_THEME });
    this.primaryColor.set(DEFAULT_THEME['--shk-primary-600']!);
    this.borderRadius.set(0.5);
  }

  /** Export theme CSS variables. */
  exportTheme(): string {
    const vars = this.theme();
    const mode = this.themeMode();
    const root = Object.entries(vars)
      .map(([k, v]) => `  ${k}: ${v};`)
      .join('\n');
    const dark =
      mode === 'dark'
        ? `\n.dark {\n${Object.entries(vars)
            .map(([k, v]) => `  ${k}: ${v};`)
            .join('\n')}\n}`
        : '';
    return `:root {\n${root}\n}${dark}`;
  }

  private hydrate(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw) as PersistedState;
      if (parsed.themeMode) this.themeMode.set(parsed.themeMode);
      if (parsed.primaryColor) this.primaryColor.set(parsed.primaryColor);
      if (typeof parsed.borderRadius === 'number') this.borderRadius.set(parsed.borderRadius);
      if (typeof parsed.rtl === 'boolean') this.rtl.set(parsed.rtl);
      if (typeof parsed.showGrid === 'boolean') this.showGrid.set(parsed.showGrid);
      if (Array.isArray(parsed.favorites)) this.favorites.set(parsed.favorites);
      if (Array.isArray(parsed.recentlyUsed)) this.recentlyUsed.set(parsed.recentlyUsed);
      if (parsed.theme && typeof parsed.theme === 'object') {
        this.theme.set({ ...DEFAULT_THEME, ...parsed.theme });
      }
    } catch {
      /* noop */
    }
  }
}