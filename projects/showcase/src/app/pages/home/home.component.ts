import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TagComponent } from '@shirkasoft/ui-components';

import { CATALOG, CatalogEntry, ComponentCategoryMeta, componentsByCategory } from '../../core/catalog';
import { PlaygroundService } from '../../core/playground.service';
import { PgIconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'showcase-home',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PgIconComponent, RouterLink, TagComponent],
  template: `
    <div class="h-full overflow-y-auto">
      <!-- Hero -->
      <section class="relative px-6 pt-10 pb-8 overflow-hidden">
        <div class="hero-glow pointer-events-none absolute inset-x-0 -top-40 mx-auto h-96 w-[60rem] rounded-full"></div>
        <div class="relative max-w-5xl mx-auto text-center">
          <div class="flex justify-center mb-5">
            <shk-tag
              severity="success"
              [rounded]="true"
              icon="sparkles"
              styleClass="px-3 py-1 text-xs"
            >Angular 21 · Standalone · Signals</shk-tag>
          </div>
          <h1 class="text-4xl md:text-6xl font-bold tracking-tight">
            Shirkasoft
            <span class="gradient-text">UI Playground</span>
          </h1>
          <p class="mt-5 text-base md:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            Documentación interactiva, playground y explorador de design system.
            Construye, prueba y comparte ejemplos como en shadcn, Mantine o PrimeReact.
          </p>

          <div class="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button class="pg-cta" (click)="focusSearch()">
              <pg-icon name="search" class="w-4 h-4"></pg-icon>
              Buscar componente
              <span class="ml-2 flex items-center gap-1 text-[10px] font-mono">
                <kbd class="kbd">⌘</kbd><kbd class="kbd">K</kbd>
              </span>
            </button>
            <a routerLink="/button" class="pg-cta-secondary">
              <pg-icon name="rocket" class="w-4 h-4"></pg-icon>
              Empezar
            </a>
          </div>

          <div class="mt-10 grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto">
            @for (s of stats; track s.label) {
              <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/40 backdrop-blur p-4">
                <div class="text-2xl font-bold tabular-nums gradient-text">{{ s.value }}</div>
                <div class="text-[11px] uppercase tracking-wider text-zinc-500 mt-1">{{ s.label }}</div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Search + Filters -->
      <section class="px-6 pb-6">
        <div class="max-w-5xl mx-auto">
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
            <div class="flex flex-col md:flex-row md:items-center gap-3">
              <div class="flex-1 relative">
                <pg-icon name="search" [size]="16" class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400"></pg-icon>
                <input
                  type="text"
                  [value]="pg.query()"
                  (input)="pg.query.set($any($event.target).value)"
                  placeholder="Buscar por nombre, propiedad, directiva…"
                  class="w-full h-10 pl-9 pr-3 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800 text-sm"
                />
              </div>
              <div class="flex items-center gap-1 overflow-x-auto">
                <button
                  class="filter-chip"
                  [class.active]="pg.categoryFilter() === null"
                  (click)="pg.categoryFilter.set(null)"
                >Todos</button>
                @for (cat of categories; track cat.id) {
                  <button
                    class="filter-chip"
                    [class.active]="pg.categoryFilter() === cat.id"
                    (click)="pg.categoryFilter.set(cat.id)"
                  >{{ cat.label }}</button>
                }
              </div>
            </div>

            <!-- Favorites & Recently used row -->
            @if (favorites().length || recentlyUsed().length) {
              <div class="mt-4 flex flex-wrap gap-2 items-center text-xs">
                @if (favorites().length) {
                  <span class="text-zinc-500 mr-1 flex items-center gap-1">
                    <pg-icon name="star" class="w-3.5 h-3.5 text-amber-500"></pg-icon>
                    Favoritos:
                  </span>
                  @for (e of favorites(); track e.id) {
                    <a [routerLink]="e.route" class="filter-chip">{{ e.name }}</a>
                  }
                }
                @if (recentlyUsed().length) {
                  <span class="text-zinc-500 mr-1 flex items-center gap-1 ml-2">
                    <pg-icon name="clock" class="w-3.5 h-3.5"></pg-icon>
                    Recientes:
                  </span>
                  @for (e of recentlyUsed(); track e.id) {
                    <a [routerLink]="e.route" class="filter-chip">{{ e.name }}</a>
                  }
                }
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Component grid -->
      <section class="px-6 pb-12">
        <div class="max-w-5xl mx-auto">
          @for (group of visibleGroups(); track group.meta.id) {
            <div class="mb-8">
              <div class="flex items-baseline justify-between mb-3">
                <h2 class="text-sm font-semibold tracking-wide text-zinc-500 uppercase">{{ group.meta.label }}</h2>
                <span class="text-[11px] text-zinc-400">{{ group.items.length }} componentes</span>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                @for (item of group.items; track item.id) {
                  <a
                    [routerLink]="item.route"
                    class="group rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5 hover:border-emerald-400 hover:shadow-md hover:-translate-y-0.5 transition-all"
                  >
                    <div class="flex items-start justify-between mb-2">
                      <div class="w-9 h-9 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600 dark:text-emerald-300 flex items-center justify-center">
                        <pg-icon [name]="iconFor(item.icon)" class="w-4 h-4"></pg-icon>
                      </div>
                      <button
                        class="text-zinc-300 hover:text-amber-500 transition-colors"
                        (click)="$event.preventDefault(); $event.stopPropagation(); pg.toggleFavorite(item.id)"
                        [attr.aria-label]="'Marcar ' + item.name + ' como favorito'"
                      >
                        <pg-icon
                          name="star"
                          [size]="16"
                          [color]="isFavorite(item.id) ? '#f59e0b' : 'currentColor'"
                        ></pg-icon>
                      </button>
                    </div>
                    <div class="flex items-center gap-2 mb-1">
                      <h3 class="font-semibold text-sm">{{ item.name }}</h3>
                      <span class="text-[10px] font-mono text-zinc-400">{{ item.selector }}</span>
                    </div>
                    <p class="text-xs text-zinc-500 leading-relaxed">{{ item.description }}</p>
                    <div class="mt-3 flex items-center gap-1.5 flex-wrap">
                      @for (t of item.tags.slice(0, 3); track t) {
                        <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">#{{ t }}</span>
                      }
                      <pg-icon name="arrow-right" class="w-3.5 h-3.5 ml-auto text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity"></pg-icon>
                    </div>
                  </a>
                }
              </div>
            </div>
          }

          @if (visibleGroups().length === 0) {
            <div class="py-16 text-center">
              <pg-icon name="search-x" class="w-10 h-10 mx-auto text-zinc-300"></pg-icon>
              <p class="mt-3 text-sm text-zinc-500">Sin resultados para «{{ pg.query() }}»</p>
            </div>
          }
        </div>
      </section>
    </div>
  `,
  styles: [
    `
      .gradient-text {
        background-image: linear-gradient(92deg, var(--shk-primary-500), var(--shk-info-500));
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }
      .hero-glow {
        background: radial-gradient(closest-side, color-mix(in srgb, var(--shk-primary-300) 45%, transparent), transparent);
      }
      .pg-cta {
        @apply inline-flex items-center gap-2 h-10 px-4 rounded-md text-sm font-medium text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-sm;
      }
      .pg-cta-secondary {
        @apply inline-flex items-center gap-2 h-10 px-4 rounded-md text-sm font-medium border border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 transition-colors;
      }
      .filter-chip {
        @apply inline-flex items-center h-7 px-2.5 rounded-md text-xs font-medium border border-zinc-200 dark:border-zinc-800 hover:border-emerald-400 hover:text-emerald-600 transition-colors whitespace-nowrap;
      }
      .filter-chip.active {
        @apply bg-emerald-500 text-white border-emerald-500;
      }
      .kbd {
        @apply px-1.5 py-0.5 rounded text-[10px] font-mono;
        background-color: rgba(255, 255, 255, 0.25);
        color: white;
      }
    `,
  ],
})
export class HomePage {
  protected pg: PlaygroundService = inject(PlaygroundService);
  private router: Router = inject(Router);

  readonly categories: ComponentCategoryMeta[] = componentsByCategory().map((g: { meta: ComponentCategoryMeta }) => g.meta);

  readonly stats = [
    { value: `${CATALOG.length}+`, label: 'Componentes' },
    { value: '100%', label: 'Standalone' },
    { value: 'A11y', label: 'Accesible' },
    { value: 'Themeable', label: 'Design System' },
  ];

  readonly favorites = computed<CatalogEntry[]>(() => {
    const ids = this.pg.favorites();
    return ids
      .map((id: string) => CATALOG.find((c: CatalogEntry) => c.id === id))
      .filter((c): c is CatalogEntry => !!c);
  });

  readonly recentlyUsed = computed<CatalogEntry[]>(() => {
    const ids = this.pg.recentlyUsed();
    return ids
      .map((id: string) => CATALOG.find((c: CatalogEntry) => c.id === id))
      .filter((c): c is CatalogEntry => !!c);
  });

  readonly visibleGroups = computed(() => {
    const filter = this.pg.categoryFilter();
    const q = this.pg.query().toLowerCase().trim();
    return componentsByCategory()
      .filter((g: { meta: ComponentCategoryMeta; items: CatalogEntry[] }) => !filter || g.meta.id === filter)
      .map((g: { meta: ComponentCategoryMeta; items: CatalogEntry[] }) => ({
        ...g,
        items: g.items.filter((item: CatalogEntry) => {
          if (!q) return true;
          return (
            item.name.toLowerCase().includes(q) ||
            item.description.toLowerCase().includes(q) ||
            item.tags.some((t: string) => t.toLowerCase().includes(q)) ||
            item.selector.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((g: { items: CatalogEntry[] }) => g.items.length > 0);
  });

  isFavorite(id: string): boolean {
    return this.pg.favorites().includes(id);
  }

  entryById(id: string): CatalogEntry | undefined {
    return CATALOG.find((c: CatalogEntry) => c.id === id);
  }

  iconFor(name: string): string {
    const map: Record<string, string> = {
      'mouse-pointer-click': 'mouse-pointer-click',
      type: 'type',
      'list-filter': 'list-filter',
      table: 'table',
      'panels-top-left': 'panels-top-left',
      bell: 'bell',
      'circle-check': 'circle-check',
      calendar: 'calendar',
      'dollar-sign': 'dollar-sign',
      upload: 'upload',
      'chart-column': 'chart-column',
      'message-square': 'message-square',
      'layout-dashboard': 'layout-dashboard',
      'panel-left': 'panel-left',
      clock: 'clock',
      'square-stack': 'square-stack',
      'git-branch': 'git-branch',
      box: 'box',
      tag: 'tag',
      gauge: 'gauge',
      layers: 'layers',
      loader: 'loader',
    };
    return map[name] ?? 'box';
  }

  focusSearch(): void {
    this.pg.toggleCommandPalette(true);
  }
}