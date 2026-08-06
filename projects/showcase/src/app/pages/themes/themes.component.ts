import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ButtonComponent, NotificationService, TagComponent } from '@shirkasoft/ui-components';
import { PlaygroundService } from '../../core/playground.service';
import { PgIconComponent } from '../../shared/icon/icon.component';

const PRESETS = [
  { id: 'shirkasoft', label: 'Shirkasoft', primary: '#059669', info: '#2563eb', success: '#16a34a', warning: '#ca8a04', danger: '#dc2626' },
  { id: 'oceanic', label: 'Oceanic', primary: '#0ea5e9', info: '#6366f1', success: '#22c55e', warning: '#f59e0b', danger: '#ef4444' },
  { id: 'royal', label: 'Royal', primary: '#7c3aed', info: '#2563eb', success: '#16a34a', warning: '#ca8a04', danger: '#dc2626' },
  { id: 'sunset', label: 'Sunset', primary: '#f97316', info: '#3b82f6', success: '#22c55e', warning: '#eab308', danger: '#dc2626' },
  { id: 'graphite', label: 'Graphite', primary: '#3f3f46', info: '#0ea5e9', success: '#22c55e', warning: '#f59e0b', danger: '#dc2626' },
];

@Component({
  selector: 'showcase-themes',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent, TagComponent],
  template: `
    <div class="h-full overflow-y-auto">
      <header class="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <h1 class="text-xl font-semibold">Design System · Theme Editor</h1>
        <p class="text-sm text-zinc-500 mt-1">Cambia los tokens del design system en tiempo real y exporta las variables CSS.</p>
      </header>

      <div class="p-6 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 max-w-6xl mx-auto">
        <div class="space-y-6">
          <section>
            <h2 class="text-sm font-semibold mb-3">Presets</h2>
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
              @for (preset of presets; track preset.id) {
                <button
                  class="rounded-xl border p-3 text-left transition-all hover:border-emerald-500"
                  [class.border-emerald-500]="preset.id === activePreset()"
                  [class.border-zinc-200]="preset.id !== activePreset()"
                  [class.dark:border-zinc-800]="preset.id !== activePreset()"
                  (click)="applyPreset(preset)"
                >
                  <div class="flex gap-1 mb-2">
                    <span class="w-4 h-4 rounded-full" [style.background]="preset.primary"></span>
                    <span class="w-4 h-4 rounded-full" [style.background]="preset.success"></span>
                    <span class="w-4 h-4 rounded-full" [style.background]="preset.warning"></span>
                    <span class="w-4 h-4 rounded-full" [style.background]="preset.danger"></span>
                  </div>
                  <div class="text-sm font-medium">{{ preset.label }}</div>
                </button>
              }
            </div>
          </section>

          <section>
            <h2 class="text-sm font-semibold mb-3">Tokens activos</h2>
            <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <table class="w-full text-sm">
                  <thead class="bg-zinc-50 dark:bg-zinc-900">
                    <tr class="text-left text-[10px] uppercase tracking-wider text-zinc-500">
                      <th class="px-4 py-2">Token</th>
                      <th class="px-4 py-2">Valor</th>
                      <th class="px-4 py-2">Preview</th>
                    </tr>
                  </thead>
                  <tbody>
                    @for (entry of entries(); track entry[0]) {
                      <tr class="border-t border-zinc-200 dark:border-zinc-800">
                        <td class="px-4 py-2 font-mono text-xs text-emerald-700 dark:text-emerald-400">{{ entry[0] }}</td>
                        <td class="px-4 py-2 font-mono text-xs">{{ entry[1] }}</td>
                        <td class="px-4 py-2">
                          <span class="inline-block w-8 h-8 rounded-md border border-zinc-200 dark:border-zinc-700" [style.background]="entry[1]"></span>
                        </td>
                      </tr>
                    }
                  </tbody>
                </table>
              </div>
          </section>

          <section>
            <h2 class="text-sm font-semibold mb-3">Border radius</h2>
            <input
              type="range"
              min="0"
              max="1.5"
              step="0.05"
              class="w-full accent-emerald-600"
              [value]="pg.borderRadius()"
              (input)="setRadius(toNumber($any($event.target).value))"
            />
            <div class="text-xs text-zinc-500 mt-1">{{ pg.borderRadius() }}rem</div>
          </section>
        </div>

        <aside class="space-y-4">
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
            <h3 class="text-sm font-semibold mb-2">CSS generado</h3>
            <pre class="bg-zinc-950 text-zinc-100 text-[11px] p-3 rounded-md overflow-x-auto font-mono max-h-72"><code>{{ css() }}</code></pre>
            <div class="mt-3 flex gap-2">
              <shk-button
                severity="primary"
                icon="download"
                size="small"
                (onClick)="copy()"
              >Copiar CSS</shk-button>
              <shk-button
                severity="secondary"
                [outlined]="true"
                size="small"
                (onClick)="reset()"
              >Reset</shk-button>
            </div>
          </div>

          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 p-4">
            <h3 class="text-sm font-semibold mb-3">Vista previa</h3>
            <div class="space-y-2">
              <shk-button label="Primary" icon="plus" />
              <shk-button label="Danger" severity="danger" />
              <shk-tag label="Tag" icon="sparkles" />
            </div>
          </div>
        </aside>
      </div>
    </div>
  `,
})
export class ThemesPage {
  protected pg = inject(PlaygroundService);
  private notify = inject(NotificationService);

  readonly presets = PRESETS;

  readonly activePreset = signal<string>('shirkasoft');

  readonly entries = computed(() => Object.entries(this.pg.theme()).filter(([k]) => k.startsWith('--shk-')));

  readonly css = computed(() => this.pg.exportTheme());

  applyPreset(preset: typeof PRESETS[number]): void {
    this.pg.updateThemeVar('--shk-primary-600', preset.primary);
    this.pg.updateThemeVar('--shk-primary-500', preset.primary);
    this.pg.updateThemeVar('--shk-info-600', preset.info);
    this.pg.updateThemeVar('--shk-success-600', preset.success);
    this.pg.updateThemeVar('--shk-warning-600', preset.warning);
    this.pg.updateThemeVar('--shk-error-600', preset.danger);
    this.activePreset.set(preset.id);
    this.notify.addNotification(`Preset "${preset.label}" aplicado`, 'success');
  }

  setRadius(r: number): void {
    this.pg.borderRadius.set(r);
    this.pg.updateThemeVar('--shk-radius-md', `${r}rem`);
    this.pg.updateThemeVar('--shk-radius-lg', `${r * 1.5}rem`);
  }

  toNumber(v: string): number {
    return Number(v) || 0;
  }

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.css());
      this.notify.addNotification('CSS copiado', 'success');
    } catch {
      this.notify.addNotification('No se pudo copiar', 'error');
    }
  }

  reset(): void {
    this.pg.resetTheme();
    this.notify.addNotification('Tema restablecido', 'success');
  }
}