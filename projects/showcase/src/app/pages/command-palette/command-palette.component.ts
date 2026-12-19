import { Component, DestroyRef, inject, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { ShkCommandPaletteService } from '@shirkasoft/ui-components/command-palette';
import { LucidePlus } from '@shirkasoft/ui-components/icons';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-command-palette',
  imports: [ButtonComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Command palette</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'commandPalettePage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'commandPalettePage.try' | transloco" [snippets]="snippetsShell">
          <div class="flex flex-col items-start gap-3 text-sm _shk-text-surface-600">
            <p class="m-0">{{ 'commandPalettePage.hotkey' | transloco }} <kbd class="showcase-kbd">Ctrl</kbd> + <kbd class="showcase-kbd">K</kbd></p>
            <shk-button [label]="'commandPalettePage.open' | transloco" (click)="palette.open()" />
          </div>
        </showcase-example>
        <showcase-example [title]="'commandPalettePage.register' | transloco" [snippets]="snippetsRegister">
          <div class="flex flex-col items-start gap-2 text-sm _shk-text-surface-600">
            <p class="m-0">{{ 'commandPalettePage.registerText' | transloco }}</p>
            <p class="m-0">{{ 'commandPalettePage.created' | transloco }} <code class="_shk-text-primary">{{ created() }}</code></p>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
  styles: [
    `
      .showcase-kbd {
        padding: 0.0625rem 0.375rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.3125rem;
        font-family: inherit;
        font-size: 0.75rem;
      }
    `,
  ],
})
export class CommandPalettePage {
  protected palette = inject(ShkCommandPaletteService);
  created = signal(0);

  constructor() {
    // Commands of this page, only while it is open.
    const unregister = this.palette.register([
      { id: 'demo-new', label: 'Create demo record', group: 'This page', icon: LucidePlus, shortcut: 'N', keywords: ['nuevo', 'crear'], action: () => this.created.update((n) => n + 1) },
    ]);
    inject(DestroyRef).onDestroy(unregister);
  }

  snippetsShell: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `navigation: ShkCommand[] = [
  { id: 'table', label: 'Table', group: 'Go to', route: '/table' },
  { id: 'dark', label: 'Toggle dark mode', group: 'Settings', action: () => this.toggleDark() },
];`,
    },
    { file: 'app.component.html', code: `<shk-command-palette [commands]="navigation" />   <!-- once, in the shell -->` },
  ];
  snippetsRegister: ShowcaseSnippet[] = [
    {
      file: 'invoices.page.ts',
      code: `const unregister = inject(ShkCommandPaletteService).register([
  { id: 'new-invoice', label: 'New invoice', group: 'Invoices', action: () => this.create() },
]);
inject(DestroyRef).onDestroy(unregister);`,
    },
  ];
}
