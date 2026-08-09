import { Component, signal } from '@angular/core';
import { ButtonComponent } from '@shirkasoft/ui-components/button';

import { LoadingSpinnerComponent, LoadingBarComponent, LoadingOverlayComponent, LoadingDotsComponent } from '@shirkasoft/ui-components/loading';


import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-loading',
  standalone: true,
  imports: [
    LoadingSpinnerComponent,
    LoadingBarComponent,
    LoadingOverlayComponent,
    LoadingDotsComponent,
    ButtonComponent,
    ShowcaseExample,
    TranslocoModule,
  ],
  template: `
    <div class="max-w-5xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Loading
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'loading.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'loading.spinner' | transloco" [snippets]="snippetsSpinner" layout="inline">
          <shk-loading-spinner />
          <shk-loading-spinner size="3rem" [thickness]="4" />
          <shk-loading-spinner [label]="'loading.loadingElipsis' | transloco" />
          <shk-loading-spinner color="#2563eb" size="2.5rem" />
        </showcase-example>

        <showcase-example [title]="'loading.dots' | transloco" [snippets]="snippetsDots" layout="inline">
          <shk-loading-dots />
          <shk-loading-dots [count]="5" color="#2563eb" />
          <shk-loading-dots [label]="'loading.sending' | transloco" />
        </showcase-example>

        <showcase-example [title]="'loading.progressBar' | transloco" [snippets]="snippetsBar">
          <div class="space-y-4">
            <shk-loading-bar [indeterminate]="true" />
            <shk-loading-bar [indeterminate]="false" [progress]="progress()" height="0.5rem" />
            <div class="flex items-center gap-3">
              <shk-button [label]="'loading.advance' | transloco" size="small" (onClick)="advance()" />
              <span class="text-sm _shk-text-surface-400">{{ progress() }}%</span>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'loading.overlay' | transloco" [snippets]="snippetsOverlay">
          <div class="space-y-4">
            <shk-loading-overlay
              [visible]="overlayVisible()"
              [message]="'loading.loadingData' | transloco"
              [backdrop]="'light'"
            >
              <div
                class="rounded-xl border _shk-border p-6 _shk-bg-surface-50 h-32 flex flex-col gap-3"
              >
                <div class="h-3 _shk-bg-surface-200 rounded-full w-3/4"></div>
                <div class="h-3 _shk-bg-surface-200 rounded-full w-1/2"></div>
                <div class="h-3 _shk-bg-surface-200 rounded-full w-2/3"></div>
              </div>
            </shk-loading-overlay>
            <shk-button
              [label]="overlayVisible() ? ('loading.hideOverlay' | transloco) : ('loading.showOverlay' | transloco)"
              (onClick)="overlayVisible.update((v) => !v)"
            />
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class LoadingPage {
  progress = signal(0);
  overlayVisible = signal(false);

  snippetsSpinner: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-loading-spinner />
<shk-loading-spinner size="3rem" [thickness]="4" />
<shk-loading-spinner label="Cargando…" />
<shk-loading-spinner color="#2563eb" />`,
    },
  ];

  snippetsBar: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-loading-bar [indeterminate]="true" />
<shk-loading-bar [indeterminate]="false" [progress]="progress()" height="0.5rem" />`,
    },
  ];

  snippetsDots: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-loading-dots />
<shk-loading-dots [count]="5" color="#2563eb" />
<shk-loading-dots label="Enviando…" />`,
    },
  ];

  snippetsOverlay: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-loading-overlay [visible]="loading" message="Cargando datos…">
  <!-- contenido a cubrir -->
</shk-loading-overlay>`,
    },
  ];

  advance() {
    this.progress.update((p) => (p >= 100 ? 0 : p + 10));
  }
}
