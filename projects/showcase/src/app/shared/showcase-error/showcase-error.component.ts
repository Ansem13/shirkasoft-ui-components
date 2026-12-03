import { Component, input } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';

/**
 * Fallback rendered by the router error boundaries when a lazy page throws.
 * Keeps the shell (sidebar/header) alive instead of blanking the whole app.
 */
@Component({
  selector: 'showcase-error',
  standalone: true,
  imports: [TranslocoModule],
  template: `
    <div class="w-full rounded-2xl border border-red-200 bg-red-50 p-6 text-red-800">
      <h2 class="text-lg font-bold">{{ 'error.title' | transloco }}</h2>
      <p class="mt-1 text-sm">{{ 'error.desc' | transloco }}</p>
      <pre class="mt-3 max-h-40 overflow-auto rounded-lg bg-white/70 p-3 text-xs">{{ message() }}</pre>
      <button
        type="button"
        class="mt-4 rounded-lg bg-red-600 px-3 py-1.5 text-sm font-semibold text-white"
        (click)="reload()"
      >
        {{ 'error.retry' | transloco }}
      </button>
    </div>
  `,
})
export class ShowcaseErrorComponent {
  /** Error caught by the router boundary. */
  error = input<Error | unknown>();

  message(): string {
    const error = this.error();
    if (error instanceof Error) return error.message;
    return typeof error === 'string' ? error : JSON.stringify(error ?? {});
  }

  reload(): void {
    window.location.reload();
  }
}
