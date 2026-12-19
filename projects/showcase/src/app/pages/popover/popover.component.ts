import { Component, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { LucideShare2 } from '@shirkasoft/ui-components/icons';
import { PopoverComponent } from '@shirkasoft/ui-components/popover';
import { TextFieldComponent } from '@shirkasoft/ui-components/text-field';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-popover',
  imports: [PopoverComponent, ButtonComponent, TextFieldComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Popover</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'popoverPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'popoverPage.info' | transloco" [snippets]="snippetsInfo">
          <shk-popover [title]="'popoverPage.customer' | transloco" width="18rem">
            <shk-button [outlined]="true" label="Ana López" />
            <div popover-content class="text-sm space-y-1">
              <p class="m-0">ana@example.com</p>
              <p class="m-0 _shk-text-surface-500">{{ 'popoverPage.customerSince' | transloco }}</p>
            </div>
          </shk-popover>
        </showcase-example>
        <showcase-example [title]="'popoverPage.form' | transloco" [snippets]="snippetsForm">
          <shk-popover [(open)]="shareOpen" [title]="'popoverPage.share' | transloco" position="bottom" width="20rem">
            <shk-button [icon]="LucideShare2" [label]="'popoverPage.share' | transloco" />
            <div popover-content class="space-y-3">
              <shk-text-field [label]="'popoverPage.email' | transloco" type="email" [(value)]="email" />
              <div class="flex justify-end gap-2">
                <shk-button size="small" [text]="true" severity="secondary" [label]="'popoverPage.cancel' | transloco" (click)="shareOpen.set(false)" />
                <shk-button size="small" [label]="'popoverPage.send' | transloco" (click)="shareOpen.set(false)" />
              </div>
            </div>
          </shk-popover>
        </showcase-example>
      </div>
    </div>
  `,
})
export class PopoverPage {
  LucideShare2 = LucideShare2;
  shareOpen = signal(false);
  email = signal('');

  snippetsInfo: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-popover title="Customer" width="18rem">
  <shk-button [outlined]="true" label="Ana López" />
  <div popover-content>…</div>
</shk-popover>`,
    },
  ];
  snippetsForm: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-popover [(open)]="shareOpen" title="Share" position="bottom" width="20rem">
  <shk-button label="Share" />
  <div popover-content>
    <shk-text-field label="Email" [(value)]="email" />
    <shk-button size="small" label="Send" (click)="shareOpen.set(false)" />
  </div>
</shk-popover>`,
    },
  ];
}
