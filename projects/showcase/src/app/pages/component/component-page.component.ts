import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { PgIconComponent } from '../../shared/icon/icon.component';
import {
  ButtonComponent,
  NotificationService,
  TagComponent,
} from '@shirkasoft/ui-components';

import { CATALOG_BY_ROUTE, searchCatalog } from '../../core/catalog';
import { PlaygroundService } from '../../core/playground.service';
import { PreviewComponent } from '../../shared/preview/preview.component';
import { PropertyControlComponent } from '../../shared/property-control/property-control.component';
import { SourceViewerComponent } from '../../shared/source-viewer/source-viewer.component';
import { ResponsiveFrameComponent } from '../../shared/responsive-frame/responsive-frame.component';
import { ComponentSandboxComponent } from '../../shared/component-sandbox/component-sandbox.component';

type TabId = 'preview' | 'code' | 'api' | 'a11y' | 'examples' | 'performance';

@Component({
  selector: 'pg-component-page',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
imports: [
    PgIconComponent,
    ButtonComponent,
    TagComponent,
    PreviewComponent,
    PropertyControlComponent,
    SourceViewerComponent,
    ResponsiveFrameComponent,
    ComponentSandboxComponent,
  ],
  template: `
    @if (entry(); as e) {
      <div class="h-full flex flex-col">
        <!-- Component Header -->
        <header class="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0 bg-white/60 dark:bg-zinc-900/40 backdrop-blur-sm">
          <div class="flex items-start justify-between gap-4 flex-wrap">
            <div class="min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <pg-icon [name]="iconFor(e.icon)" class="w-5 h-5 text-emerald-600"></pg-icon>
                <h1 class="text-xl font-semibold tracking-tight">{{ e.name }}</h1>
                <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">{{ e.selector }}</span>
                @if (e.status === 'beta') {
                  <shk-tag label="beta" severity="warning" [rounded]="true" />
                } @else if (e.status === 'new') {
                  <shk-tag label="new" severity="success" [rounded]="true" />
                } @else {
                  <shk-tag label="stable" severity="info" [rounded]="true" />
                }
              </div>
              <p class="text-sm text-zinc-600 dark:text-zinc-400 max-w-2xl">{{ e.longDescription }}</p>
              <div class="mt-2 flex flex-wrap items-center gap-1.5">
                @for (t of e.tags; track t) {
                  <span class="text-[10px] px-1.5 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-mono">#{{ t }}</span>
                }
                <span class="text-[10px] text-zinc-400 ml-2">v{{ e.version }}</span>
              </div>
            </div>

            <div class="flex items-center gap-2 shrink-0">
              <button
                class="pg-icon-btn"
                [class.text-amber-500]="isFavorite()"
                [class.text-zinc-400]="!isFavorite()"
                (click)="toggleFav()"
                [attr.aria-label]="isFavorite() ? 'Quitar de favoritos' : 'Marcar como favorito'"
                title="Favorito"
              >
                <pg-icon name="star" class="w-4 h-4"></pg-icon>
              </button>
              <shk-button
                severity="secondary"
                [outlined]="true"
                size="small"
                icon="copy"
                (onClick)="copyShareUrl()"
              >Share</shk-button>
              <shk-button
                severity="secondary"
                [outlined]="true"
                size="small"
                icon="external-link"
                (onClick)="openStackBlitz()"
              >StackBlitz</shk-button>
            </div>
          </div>
        </header>

        <!-- Tabs -->
        <div class="px-6 pt-2 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
          <div class="flex items-center gap-1 overflow-x-auto">
            @for (t of tabs; track t.id) {
              <button
                class="pg-tab"
                [class.active]="tab() === t.id"
                (click)="tab.set(t.id)"
              >
                <pg-icon [name]="t.icon" class="w-3.5 h-3.5"></pg-icon>
                <span>{{ t.label }}</span>
              </button>
            }
          </div>
        </div>

        <!-- Body -->
        <div class="flex-1 min-h-0 overflow-hidden">
          @switch (tab()) {
            @case ('preview') {
              <div class="h-full grid grid-cols-1 lg:grid-cols-[1fr_320px] divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 dark:divide-zinc-800">
                <div class="flex flex-col min-h-0">
                  <div class="h-10 px-4 flex items-center gap-2 border-b border-zinc-200 dark:border-zinc-800 shrink-0 bg-zinc-50/60 dark:bg-zinc-900/40">
                    <div class="flex items-center gap-1 rounded-md border border-zinc-200 dark:border-zinc-800 p-0.5">
                      @for (m of devices; track m.value) {
                        <button
                          class="pg-device-btn"
                          [class.active]="pg.responsiveMode() === m.value"
                          (click)="pg.responsiveMode.set(m.value)"
                        >
                          <pg-icon [name]="m.icon" class="w-3.5 h-3.5"></pg-icon>
                        </button>
                      }
                    </div>
                    <div class="flex items-center gap-1 ml-auto">
                      <button
                        class="pg-toggle"
                        [class.active]="pg.showGrid()"
                        (click)="pg.showGrid.update((v) => !v)"
                        title="Mostrar grid"
                      >
                        <pg-icon name="grid-3x3" class="w-3.5 h-3.5"></pg-icon>
                      </button>
                      <button
                        class="pg-toggle"
                        [class.active]="pg.rtl()"
                        (click)="pg.rtl.update((v) => !v)"
                        title="RTL"
                      >
                        <pg-icon name="pilcrow-left" class="w-3.5 h-3.5"></pg-icon>
                      </button>
                      <button
                        class="pg-toggle"
                        (click)="pg.resetProperties()"
                        title="Reset"
                      >
                        <pg-icon name="rotate-ccw" class="w-3.5 h-3.5"></pg-icon>
                      </button>
                    </div>
                  </div>
                  <div class="flex-1 overflow-auto p-6 bg-zinc-50 dark:bg-zinc-950">
                    <pg-responsive-frame>
                      <div class="p-6 min-h-[280px] flex items-center justify-center bg-gradient-to-br from-white to-zinc-50 dark:from-zinc-900 dark:to-zinc-950">
                        <pg-component-sandbox [entry]="e" [values]="pg.activeState()"></pg-component-sandbox>
                      </div>
                    </pg-responsive-frame>
                  </div>
                </div>

                <aside class="flex flex-col min-h-0 bg-white dark:bg-zinc-900">
                  <div class="h-10 px-4 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 shrink-0">
                    <span class="text-xs font-semibold uppercase tracking-wider text-zinc-500">Properties</span>
                    <button
                      class="text-xs text-zinc-500 hover:text-emerald-600 transition-colors"
                      (click)="pg.resetProperties()"
                    >Reset</button>
                  </div>
                  <div class="flex-1 overflow-y-auto px-4 pb-4">
                    @for (group of groupedProperties(); track group.label) {
                      <div class="py-3">
                        <div class="text-[10px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">
                          {{ group.label }}
                        </div>
                        @for (p of group.items; track p.name) {
                          <pg-property-control
                            [property]="p"
                            [value]="stateValue(p.name)"
                          ></pg-property-control>
                        }
                      </div>
                    }
                  </div>
                </aside>
              </div>
            }
            @case ('code') {
              <div class="h-full p-4">
                <pg-source-viewer
                  class="h-full block"
                  [entry]="e"
                  [values]="pg.activeState()"
                ></pg-source-viewer>
              </div>
            }
            @case ('api') {
              <div class="h-full overflow-y-auto p-6 space-y-6">
                <section>
                  <h3 class="text-sm font-semibold mb-3">Inputs</h3>
                  <div class="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                    <table class="w-full text-sm">
                      <thead class="bg-zinc-50 dark:bg-zinc-900">
                        <tr class="text-left text-[10px] uppercase text-zinc-500 tracking-wider">
                          <th class="px-4 py-2 font-medium">Property</th>
                          <th class="px-4 py-2 font-medium">Type</th>
                          <th class="px-4 py-2 font-medium">Default</th>
                        </tr>
                      </thead>
                      <tbody>
                        @for (p of e.properties; track p.name) {
                          <tr class="border-t border-zinc-200 dark:border-zinc-800">
                            <td class="px-4 py-2 font-mono text-xs text-emerald-700 dark:text-emerald-400">{{ p.name }}</td>
                            <td class="px-4 py-2 font-mono text-xs text-zinc-600">{{ p.type }}{{ p.options ? ' (' + p.options.join(' | ') + ')' : '' }}</td>
                            <td class="px-4 py-2 font-mono text-xs">{{ p.defaultValue }}</td>
                          </tr>
                        }
                      </tbody>
                    </table>
                  </div>
                </section>

                @if (e.events.length) {
                  <section>
                    <h3 class="text-sm font-semibold mb-3">Outputs</h3>
                    <div class="rounded-lg border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                      <table class="w-full text-sm">
                        <thead class="bg-zinc-50 dark:bg-zinc-900">
                          <tr class="text-left text-[10px] uppercase text-zinc-500 tracking-wider">
                            <th class="px-4 py-2 font-medium">Event</th>
                            <th class="px-4 py-2 font-medium">Payload</th>
                            <th class="px-4 py-2 font-medium">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          @for (ev of e.events; track ev.name) {
                            <tr class="border-t border-zinc-200 dark:border-zinc-800">
                              <td class="px-4 py-2 font-mono text-xs text-emerald-700 dark:text-emerald-400">{{ ev.name }}</td>
                              <td class="px-4 py-2 font-mono text-xs text-zinc-600">{{ ev.payload }}</td>
                              <td class="px-4 py-2 text-xs text-zinc-600">{{ ev.description }}</td>
                            </tr>
                          }
                        </tbody>
                      </table>
                    </div>
                  </section>
                }

                @if (e.importStatement) {
                  <section>
                    <h3 class="text-sm font-semibold mb-3">Import</h3>
                    <pre class="rounded-lg bg-zinc-950 text-zinc-100 p-4 text-xs font-mono overflow-x-auto"><code>{{ e.importStatement }}</code></pre>
                  </section>
                }
              </div>
            }
            @case ('a11y') {
              <div class="h-full overflow-y-auto p-6 space-y-5 max-w-3xl">
                <section>
                  <h3 class="text-sm font-semibold mb-2">Atajos de teclado</h3>
                  <ul class="text-sm space-y-1">
                    @for (k of e.accessibility.keyboard; track k) {
                      <li class="flex items-start gap-2 text-zinc-700 dark:text-zinc-300">
                        <pg-icon name="corner-down-right" class="w-3.5 h-3.5 mt-1 text-emerald-500"></pg-icon>
                        <span>{{ k }}</span>
                      </li>
                    }
                  </ul>
                </section>

                <section>
                  <h3 class="text-sm font-semibold mb-2">ARIA</h3>
                  <div class="flex flex-wrap gap-1.5">
                    @for (a of e.accessibility.aria; track a) {
                      <span class="text-[11px] font-mono px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300">{{ a }}</span>
                    }
                  </div>
                </section>

                <section>
                  <h3 class="text-sm font-semibold mb-2">Contraste</h3>
                  <p class="text-sm text-zinc-600 dark:text-zinc-400">{{ e.accessibility.contrast }}</p>
                </section>

                @if (e.accessibility.focusOrder?.length) {
                  <section>
                    <h3 class="text-sm font-semibold mb-2">Orden de foco</h3>
                    <ol class="text-sm space-y-1 list-decimal list-inside text-zinc-700 dark:text-zinc-300">
                      @for (f of e.accessibility.focusOrder; track f) {
                        <li>{{ f }}</li>
                      }
                    </ol>
                  </section>
                }
              </div>
            }
            @case ('examples') {
              <div class="h-full overflow-y-auto p-6 space-y-5">
                @for (ex of e.examples; track ex.id) {
                  <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden">
                    <div class="px-4 py-2.5 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/40">
                      <div>
                        <h4 class="text-sm font-semibold">{{ ex.title }}</h4>
                        @if (ex.description) {
                          <p class="text-[11px] text-zinc-500">{{ ex.description }}</p>
                        }
                      </div>
                      <span class="text-[10px] uppercase tracking-wide font-semibold text-emerald-600">{{ ex.id }}</span>
                    </div>
                    <div class="p-5 flex items-center justify-center bg-zinc-50 dark:bg-zinc-950">
                      <pg-preview
                        [template]="ex.html"
                        [values]="{}"
                        [properties]="[]"
                        [themeMode]="pg.themeMode()"
                      ></pg-preview>
                    </div>
                    <details class="group">
                      <summary class="cursor-pointer list-none px-4 py-2 text-xs font-mono text-zinc-500 hover:text-emerald-600 border-t border-zinc-200 dark:border-zinc-800 select-none">
                        Ver código
                      </summary>
                      <pre class="bg-zinc-950 text-zinc-100 px-4 py-3 text-[12px] overflow-x-auto font-mono"><code>{{ ex.html }}</code></pre>
                      @if (ex.ts) {
                        <pre class="bg-zinc-900 text-zinc-100 px-4 py-3 text-[12px] overflow-x-auto font-mono border-t border-zinc-800"><code>{{ ex.ts }}</code></pre>
                      }
                    </details>
                  </div>
                }
              </div>
            }
            @case ('performance') {
              <div class="h-full overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 bg-white dark:bg-zinc-900">
                  <div class="flex items-center justify-between text-zinc-500">
                    <pg-icon name="zap" class="w-4 h-4"></pg-icon>
                    <span class="text-[10px] uppercase font-semibold tracking-wider">Render</span>
                  </div>
                  <div class="mt-2 text-3xl font-semibold tabular-nums">{{ e.renderMs }}<span class="text-base text-zinc-500 ml-1">ms</span></div>
                  <p class="text-xs text-zinc-500 mt-1">Estimación del primer render.</p>
                </div>
                <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 bg-white dark:bg-zinc-900">
                  <div class="flex items-center justify-between text-zinc-500">
                    <pg-icon name="package" class="w-4 h-4"></pg-icon>
                    <span class="text-[10px] uppercase font-semibold tracking-wider">Bundle</span>
                  </div>
                  <div class="mt-2 text-3xl font-semibold tabular-nums">{{ e.bundleKb }}<span class="text-base text-zinc-500 ml-1">KB</span></div>
                  <p class="text-xs text-zinc-500 mt-1">Aproximación minificada.</p>
                </div>
                <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 bg-white dark:bg-zinc-900">
                  <div class="flex items-center justify-between text-zinc-500">
                    <pg-icon name="layers" class="w-4 h-4"></pg-icon>
                    <span class="text-[10px] uppercase font-semibold tracking-wider">Deps</span>
                  </div>
                  <div class="mt-2 text-3xl font-semibold tabular-nums">{{ e.dependencies.length }}</div>
                  <p class="text-xs text-zinc-500 mt-1">{{ e.dependencies.join(', ') || 'Sin dependencies externas' }}</p>
                </div>

                <div class="md:col-span-3 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 bg-white dark:bg-zinc-900">
                  <h4 class="text-sm font-semibold mb-2">Buenas prácticas</h4>
                  <ul class="text-sm space-y-1.5 text-zinc-600 dark:text-zinc-300">
                    <li class="flex items-start gap-2"><pg-icon name="check" class="w-3.5 h-3.5 mt-1 text-emerald-500"></pg-icon>Usa OnPush + Signals para minimizar re-renders.</li>
                    <li class="flex items-start gap-2"><pg-icon name="check" class="w-3.5 h-3.5 mt-1 text-emerald-500"></pg-icon>Importa únicamente los componentes que necesites.</li>
                    <li class="flex items-start gap-2"><pg-icon name="check" class="w-3.5 h-3.5 mt-1 text-emerald-500"></pg-icon>Personaliza tokens en lugar de sobreescribir clases.</li>
                  </ul>
                </div>
              </div>
            }
          }
        </div>
      </div>
    } @else {
      <div class="h-full flex items-center justify-center p-10">
        <div class="text-center">
          <pg-icon name="package" class="w-10 h-10 mx-auto text-zinc-300"></pg-icon>
          <p class="mt-3 text-sm text-zinc-500">Selecciona un componente del menú lateral.</p>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .pg-tab {
        @apply flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-zinc-500 dark:text-zinc-400 border-b-2 border-transparent whitespace-nowrap;
        transition: color 0.15s ease, border-color 0.15s ease;
      }
      .pg-tab:hover { @apply text-zinc-800 dark:text-zinc-200; }
      .pg-tab.active {
        @apply text-emerald-600 dark:text-emerald-400 border-emerald-500;
      }
      .pg-icon-btn {
        @apply p-1.5 rounded-md transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800;
      }
      .pg-toggle {
        @apply p-1.5 rounded-md text-zinc-500 hover:text-emerald-600 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors;
      }
      .pg-toggle.active {
        @apply text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20;
      }
      .pg-device-btn {
        @apply p-1.5 rounded-md text-zinc-500 hover:text-emerald-600 transition-colors;
      }
      .pg-device-btn.active {
        @apply text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20;
      }
    `,
  ],
})
export class ComponentPage {
  protected route$ = inject(ActivatedRoute);
  protected pg = inject(PlaygroundService);
  private router = inject(Router);
  private notify = inject(NotificationService);

  readonly url = toSignal(this.router.events, { initialValue: null });

  readonly tabs: { id: TabId; label: string; icon: string }[] = [
    { id: 'preview', label: 'Preview', icon: 'eye' },
    { id: 'code', label: 'Code', icon: 'code' },
    { id: 'api', label: 'API', icon: 'book-open' },
    { id: 'a11y', label: 'Accessibility', icon: 'accessibility' },
    { id: 'examples', label: 'Examples', icon: 'layout-grid' },
    { id: 'performance', label: 'Performance', icon: 'gauge' },
  ];

  readonly devices = [
    { value: 'desktop' as const, icon: 'monitor' },
    { value: 'tablet' as const, icon: 'tablet' },
    { value: 'phone' as const, icon: 'smartphone' },
  ];

  readonly tab = signal<TabId>('preview');

  readonly entry = computed(() => {
    const id = this.pg.activeId();
    if (id) {
      // Find by id
      const e = this.pg.activeEntry();
      if (e) return e;
    }
    const url = this.router.url;
    return CATALOG_BY_ROUTE[url] ?? CATALOG_BY_ROUTE[url.replace('/', '')];
  });

  readonly isFavorite = computed(() => {
    const e = this.entry();
    return e ? this.pg.favorites().includes(e.id) : false;
  });

  readonly groupedProperties = computed(() => {
    const e = this.entry();
    if (!e) return [];
    const map = new Map<string, typeof e.properties>();
    for (const p of e.properties) {
      const g = p.group ?? 'General';
      if (!map.has(g)) map.set(g, []);
      map.get(g)!.push(p);
    }
    return Array.from(map.entries()).map(([label, items]) => ({ label, items }));
  });

  stateValue(name: string): string | number | boolean {
    const e = this.entry();
    if (!e) return '';
    const def = e.properties.find((p) => p.name === name)?.defaultValue ?? '';
    return this.pg.activeState()[name] ?? def;
  }

  toggleFav(): void {
    const e = this.entry();
    if (e) this.pg.toggleFavorite(e.id);
  }

  iconFor(name: string): string {
    const map: Record<string, string> = {
      'mouse-pointer-click': 'mouse-pointer-click',
      type: 'type',
      'toggle-left': 'toggle-left',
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

  async copyShareUrl(): Promise<void> {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      this.notify.addNotification('URL copiada', 'success');
    } catch {
      this.notify.addNotification('Error al copiar', 'error');
    }
  }

  openStackBlitz(): void {
    const e = this.entry();
    if (!e) return;
    const html = e.template;
    const ts = `import { Component } from '@angular/core';
import { ${this.selectorToName(e.selector)} } from '@shirkasoft/ui-components';

@Component({
  selector: 'app-demo',
  standalone: true,
  imports: [${this.selectorToName(e.selector)}],
  template: \`${html}\`
})
export class Demo {}`;
    const payload = {
      title: `Shirkasoft UI · ${e.name}`,
      description: e.description,
      template: 'angular-cli',
      files: {
        'src/app/app.component.ts': ts,
        'src/app/app.component.html': html,
        'src/main.ts': `import 'zone.js';\nimport { bootstrapApplication } from '@angular/platform-browser';\nimport { AppComponent } from './app/app.component';\n\nbootstrapApplication(AppComponent);`,
      },
    };
    const url = `https://stackblitz.com/edit?file=src/app/app.component.ts#${encodeURIComponent(JSON.stringify(payload))}`;
    window.open(url, '_blank');
  }

  private selectorToName(selector: string): string {
    return selector
      .split('-')
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join('') + 'Component';
  }
}