import { Component, inject, input, signal } from '@angular/core';
import { NotificationService } from '@shirkasoft/ui-components/notification';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

export interface ShowcaseSnippet {
  file: string;
  code: string;
}

@Component({
  selector: 'showcase-usage',
  standalone: true,
  imports: [TranslocoModule],
  template: `
    <div>
      <button
        (click)="open.set(!open())"
        class="w-full flex items-center justify-between px-4 py-3 text-sm font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-300)] border-t _shk-border dark:[border-color:var(--shk-surface-200)] _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] transition-colors"
      >
        <span class="flex items-center gap-2">
          <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l-3 3 3 3m5 0l3-3-3-3m-2-6l-4 12" />
          </svg>
          {{ 'shared.usage.title' | transloco }}
        </span>
        <svg
          class="w-4 h-4 transition-transform duration-200"
          [class.rotate-180]="open()"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      @if (open()) {
        <div>
          @for (s of snippets(); track s.file) {
            <div class="border-t _shk-border dark:[border-color:var(--shk-surface-200)]">
              <div class="flex items-center justify-between px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)]">
                <span class="text-xs font-medium _shk-text-surface-500 dark:[color:var(--shk-surface-500)]">{{ s.file }}</span>
                <button
                  (click)="copy(s.code)"
                  class="flex items-center gap-1 text-xs _shk-text-surface-500 dark:[color:var(--shk-surface-500)] hover:_shk-text-primary-700 transition-colors"
                >
                  @if (copied() === s.code) {
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                    </svg>
                    {{ 'shared.usage.copied' | transloco }}
                  } @else {
                    <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V5a1 1 0 011-1h10a1 1 0 011 1v10a1 1 0 01-1 1h-2M4 9h10a1 1 0 011 1v10a1 1 0 01-1 1H5a1 1 0 01-1-1V10a1 1 0 011-1z" />
                    </svg>
                    {{ 'shared.usage.copy' | transloco }}
                  }
                </button>
              </div>
              <pre class="p-4 text-[13px] leading-relaxed overflow-x-auto _shk-bg-surface-50 dark:[background-color:var(--shk-surface-50)] _shk-text-surface-800 dark:[color:var(--shk-surface-800)]"><code>{{ s.code }}</code></pre>
            </div>
          }
        </div>
      }
    </div>
  `,
})
export class ShowcaseUsage {
  snippets = input<ShowcaseSnippet[]>([]);
  open = signal(false);
  copied = signal('');
  private notificationSrv = inject(NotificationService);
  private transloco = inject(TranslocoService);

  async copy(code: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = code;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    this.copied.set(code);
    this.notificationSrv.addNotification(
      this.transloco.translate('shared.usage.copiedNotification'),
      'success',
    );
    setTimeout(() => this.copied.set(''), 1500);
  }
}
