import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { ButtonComponent, NotificationService } from '@shirkasoft/ui-components';
import type { CatalogEntry } from '../../core/catalog';
import { PlaygroundService } from '../../core/playground.service';

type Lang = 'html' | 'ts' | 'css';

@Component({
  selector: 'pg-source-viewer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ButtonComponent],
  template: `
    <div class="flex flex-col h-full">
      <div class="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-2">
        <div class="flex">
          @for (lang of languages; track lang) {
            <button
              class="px-3 py-2 text-xs font-medium transition-colors relative"
              [class.text-emerald-600]="active() === lang"
              [class.text-zinc-500]="active() !== lang"
              [class.dark:text-emerald-400]="active() === lang"
              (click)="active.set(lang)"
            >
              {{ lang.toUpperCase() }}
              @if (active() === lang) {
                <span class="absolute left-2 right-2 -bottom-px h-0.5 bg-emerald-500 rounded-full"></span>
              }
            </button>
          }
        </div>
        <shk-button
          severity="secondary"
          size="small"
          icon="copy"
          (onClick)="copy()"
        >
          {{ copied() ? 'Copiado' : 'Copiar' }}
        </shk-button>
      </div>
      <div class="flex-1 overflow-auto bg-zinc-950 text-zinc-100">
        <pre class="p-4 text-[12.5px] leading-relaxed font-mono whitespace-pre"><code>{{ code() }}</code></pre>
      </div>
    </div>
  `,
})
export class SourceViewerComponent {
  entry = input.required<CatalogEntry>();
  values = input.required<Record<string, string | number | boolean>>();

  readonly languages: Lang[] = ['html', 'ts', 'css'];
  readonly active = signal<Lang>('html');
  readonly copied = signal(false);

  private pg = inject(PlaygroundService);
  private notify = inject(NotificationService);

  readonly code = computed(() => {
    const entry = this.entry();
    const vals = this.values();
    const lang = this.active();

    if (lang === 'html') {
      return this.renderTemplate(entry.template, vals, entry);
    }
    if (lang === 'ts') {
      return this.renderTs(entry, vals);
    }
    return this.renderCss(entry, vals);
  });

  private renderTemplate(
    template: string,
    values: Record<string, string | number | boolean>,
    entry: CatalogEntry,
  ): string {
    let out = template;
    for (const prop of entry.properties) {
      const value = values[prop.name] ?? prop.defaultValue;
      const token = new RegExp(`\\[${prop.name}\\]="[^"]*"`, 'g');
      let formatted: string;
      if (typeof value === 'boolean') {
        formatted = value ? '[true]' : '[false]';
      } else if (typeof value === 'number') {
        formatted = String(value);
      } else {
        formatted = String(value);
      }
      out = out.replace(token, `[${prop.name}]="${formatted.replace(/"/g, '&quot;')}"`);
    }
    return out;
  }

  private renderTs(entry: CatalogEntry, values: Record<string, string | number | boolean>): string {
    const lines: string[] = [];
    if (entry.importStatement) {
      lines.push(entry.importStatement);
      lines.push('');
    }
    lines.push(`import { Component } from '@angular/core';`);
    lines.push('');
    lines.push('@Component({');
    lines.push("  selector: 'app-demo',");
    lines.push('  standalone: true,');
    lines.push('  imports: [' + this.selectorToImports(entry.selector) + '],');
    lines.push('  template: `');
    lines.push(this.renderTemplate(entry.template, values, entry));
    lines.push('  `,');
    lines.push('})');
    lines.push(`export class Demo {}`);
    return lines.join('\n');
  }

  private renderCss(_entry: CatalogEntry, _values: Record<string, string | number | boolean>): string {
    const theme = this.pg.theme();
    const lines: string[] = ['/* Customize these tokens to match your design system */', ''];
    lines.push(':root {');
    for (const [k, v] of Object.entries(theme)) {
      lines.push(`  ${k}: ${v};`);
    }
    lines.push('}');
    return lines.join('\n');
  }

  private selectorToImports(selector: string): string {
    const pascal = selector
      .split('-')
      .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
      .join('');
    return `${pascal}Component`;
  }

  async copy(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.code());
    } catch {
      const ta = document.createElement('textarea');
      ta.value = this.code();
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    this.copied.set(true);
    this.notify.addNotification('Código copiado', 'success');
    setTimeout(() => this.copied.set(false), 1500);
  }
}