import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoModule } from '@jsverse/transloco';

/**
 * Fallback shown when a page fails to load (Angular 21: via the router's
 * navigation error handler, which passes the error as navigation info).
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
  /** Error passed as input (when rendered directly). */
  error = input<Error | unknown>();

  /** Error forwarded by the navigation error handler. */
  private readonly navigationError = (inject(Router).currentNavigation()?.extras.info as { error?: unknown } | undefined)?.error;

  message(): string {
    const error = this.error() ?? this.navigationError;
    if (error instanceof Error) return error.message;
    return typeof error === 'string' ? error : JSON.stringify(error ?? {});
  }

  reload(): void {
    window.location.reload();
  }
}
