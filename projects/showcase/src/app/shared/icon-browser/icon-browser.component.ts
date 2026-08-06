import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { NotificationService } from '@shirkasoft/ui-components';
import * as Lucide from '@lucide/angular';

/**
 * Browse every Lucide icon available in the dependency and let the user
 * click to copy its name.
 */
@Component({
  selector: 'pg-icon-browser',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    <div class="flex flex-col h-full">
      <div class="p-3 border-b border-zinc-200 dark:border-zinc-800">
        <div class="relative">
          <input
            class="w-full h-10 pl-9 pr-3 rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-sm focus:outline-none focus:border-emerald-500"
            placeholder="Buscar ícono…"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
          />
          <span class="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 text-sm">⌕</span>
        </div>
      </div>
      <div class="flex-1 overflow-y-auto p-4">
        <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
          @for (name of filteredIcons(); track name) {
            <button
              class="group flex flex-col items-center justify-center gap-2 p-3 rounded-lg border border-zinc-200 dark:border-zinc-800 hover:border-emerald-500 hover:bg-emerald-50/40 dark:hover:bg-emerald-900/10 transition-all"
              (click)="copy(name)"
              [attr.title]="name"
            >
              <span class="w-5 h-5 text-zinc-700 dark:text-zinc-300" [innerHTML]="renderSvg(name)"></span>
              <span class="text-[10px] text-zinc-500 font-mono truncate w-full text-center">{{ name }}</span>
            </button>
          }
        </div>
        @if (filteredIcons().length === 0) {
          <div class="py-10 text-center text-sm text-zinc-500">Sin resultados.</div>
        }
      </div>
      <div class="px-4 py-2 border-t border-zinc-200 dark:border-zinc-800 text-[11px] text-zinc-500">
        {{ filteredIcons().length }} íconos · Lucide
      </div>
    </div>
  `,
})
export class IconBrowserComponent {
  readonly query = signal('');

  private notify = inject(NotificationService);
  private sanitizer = inject(DomSanitizer);

  private readonly lucide = Lucide as unknown as Record<string, unknown>;

  readonly allIconNames = computed(() =>
    Object.keys(this.lucide)
      .filter((k) => k.startsWith('Lucide') && k !== 'LucideIconBase')
      .map((k) => k.replace(/^Lucide/, '').replace(/^[A-Z]/, (c) => c.toLowerCase()).replace(/[A-Z]/g, (m) => '-' + m.toLowerCase()))
      .sort(),
  );

  readonly filteredIcons = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.allIconNames().slice(0, 240);
    return this.allIconNames().filter((n) => n.toLowerCase().includes(q)).slice(0, 240);
  });

  renderSvg(name: string): SafeHtml {
    const camel = 'Lucide' + name
      .split('-')
      .map((s) => s.charAt(0).toUpperCase() + s.slice(1))
      .join('');
    const cls = this.lucide[camel] as { ɵcmp?: { template?: { svg?: string } } } | undefined;
    if (cls?.ɵcmp?.template?.svg) {
      return this.sanitizer.bypassSecurityTrustHtml(this.normalize(cls.ɵcmp.template.svg));
    }
    return this.sanitizer.bypassSecurityTrustHtml('');
  }

  private normalize(svg: string): string {
    if (!svg.startsWith('<svg')) return svg;
    // Make sure the icon inherits text size nicely.
    return svg.replace('<svg ', '<svg class="w-5 h-5" ');
  }

  async copy(name: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(name);
    } catch {
      /* noop */
    }
    this.notify.addNotification(`Ícono "${name}" copiado`, 'success');
  }
}