import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ButtonComponent, NotificationService } from '@shirkasoft/ui-components';
import { PlaygroundService } from '../../core/playground.service';

interface TokenGroup {
  label: string;
  vars: { name: string; label: string; type: 'color' | 'text' }[];
}

const TOKEN_GROUPS: TokenGroup[] = [
  {
    label: 'Color · Brand',
    vars: [
      { name: '--shk-primary-600', label: 'Primary 600', type: 'color' },
      { name: '--shk-primary-500', label: 'Primary 500', type: 'color' },
    ],
  },
  {
    label: 'Color · Semantic',
    vars: [
      { name: '--shk-success-600', label: 'Success', type: 'color' },
      { name: '--shk-info-600', label: 'Info', type: 'color' },
      { name: '--shk-warning-600', label: 'Warning', type: 'color' },
      { name: '--shk-error-600', label: 'Danger', type: 'color' },
    ],
  },
  {
    label: 'Color · Surface',
    vars: [
      { name: '--shk-surface-50', label: 'Surface 50', type: 'color' },
    ],
  },
  {
    label: 'Geometría',
    vars: [
      { name: '--shk-radius-md', label: 'Radius medium', type: 'text' },
      { name: '--shk-radius-lg', label: 'Radius large', type: 'text' },
    ],
  },
];

@Component({
  selector: 'pg-theme-editor',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent],
  template: `
    @if (open()) {
      <div class="fixed inset-0 z-50 flex justify-end">
        <div
          class="absolute inset-0 bg-zinc-950/30 backdrop-blur-sm"
          (click)="close()"
        ></div>
        <div class="relative w-full max-w-sm h-full bg-white dark:bg-zinc-900 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col">
          <div class="px-4 h-12 flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800">
            <h3 class="text-sm font-semibold">Theme Editor</h3>
            <button
              class="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 text-sm"
              (click)="close()"
            >✕</button>
          </div>

          <div class="flex-1 overflow-y-auto p-4 space-y-5">
            @for (group of groups; track group.label) {
              <div>
                <h4 class="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">{{ group.label }}</h4>
                <div class="space-y-2">
                  @for (v of group.vars; track v.name) {
                    <div class="flex items-center gap-2">
                      @if (v.type === 'color') {
                        <input
                          type="color"
                          class="h-8 w-10 rounded-md border border-zinc-200 dark:border-zinc-700 cursor-pointer"
                          [value]="themeValue(v.name)"
                          (input)="onVarChange(v.name, $any($event.target).value)"
                        />
                      }
                      <input
                        type="text"
                        class="flex-1 h-8 px-2 text-xs font-mono rounded-md border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800"
                        [value]="themeValue(v.name)"
                        (input)="onVarChange(v.name, $any($event.target).value)"
                      />
                    </div>
                  }
                </div>
              </div>
            }

            <div>
              <h4 class="text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">Modo</h4>
              <div class="grid grid-cols-3 gap-1.5">
                @for (m of modes; track m.value) {
                  <button
                    class="h-8 rounded-md text-xs border transition-colors"
                    [class.border-emerald-500]="pg.themeMode() === m.value"
                    [class.bg-emerald-500]="pg.themeMode() === m.value"
                    [class.text-white]="pg.themeMode() === m.value"
                    [class.text-zinc-700]="pg.themeMode() !== m.value"
                    [class.dark:text-zinc-300]="pg.themeMode() !== m.value"
                    [class.border-zinc-200]="pg.themeMode() !== m.value"
                    [class.dark:border-zinc-700]="pg.themeMode() !== m.value"
                    (click)="pg.themeMode.set(m.value)"
                  >{{ m.label }}</button>
                }
              </div>
            </div>
          </div>

          <div class="border-t border-zinc-200 dark:border-zinc-800 p-3 flex items-center gap-2">
            <shk-button
              severity="primary"
              icon="download"
              size="small"
              (onClick)="exportCss()"
              styleClass="flex-1"
            >Exportar CSS</shk-button>
            <shk-button
              severity="secondary"
              [outlined]="true"
              size="small"
              (onClick)="reset()"
            >Reset</shk-button>
          </div>
        </div>
      </div>
    }
  `,
})
export class ThemeEditorComponent {
  protected pg = inject(PlaygroundService);
  private notify = inject(NotificationService);

  readonly groups = TOKEN_GROUPS;
  readonly modes = [
    { value: 'light' as const, label: 'Light' },
    { value: 'dark' as const, label: 'Dark' },
    { value: 'high-contrast' as const, label: 'HC' },
  ];

  readonly open = this.pg.themeEditorOpen;

  themeValue(name: string): string {
    return this.pg.theme()[name] ?? '';
  }

  onVarChange(name: string, value: string): void {
    this.pg.updateThemeVar(name, value);
  }

  close(): void {
    this.pg.toggleThemeEditor(false);
  }

  reset(): void {
    this.pg.resetTheme();
    this.notify.addNotification('Tema restablecido', 'success');
  }

  async exportCss(): Promise<void> {
    const css = this.pg.exportTheme();
    try {
      await navigator.clipboard.writeText(css);
      this.notify.addNotification('Variables CSS copiadas', 'success');
    } catch {
      this.notify.addNotification('No se pudo copiar', 'error');
    }
  }
}