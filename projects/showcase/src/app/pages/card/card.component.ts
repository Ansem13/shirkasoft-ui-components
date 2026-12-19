import { Component } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { CardComponent } from '@shirkasoft/ui-components/card';
import { TagComponent } from '@shirkasoft/ui-components/tag';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-card',
  imports: [CardComponent, ButtonComponent, TagComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Card</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'cardPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'cardPage.basic' | transloco" [snippets]="snippetsBasic">
          <shk-card class="w-full" [title]="'cardPage.invoice' | transloco" [subtitle]="'cardPage.due' | transloco">
            <shk-tag card-actions value="Pending" severity="warning" />
            <p class="m-0">{{ 'cardPage.body' | transloco }}</p>
            <div card-footer>
              <shk-button [text]="true" severity="secondary" [label]="'cardPage.view' | transloco" />
              <shk-button [label]="'cardPage.pay' | transloco" />
            </div>
          </shk-card>
        </showcase-example>
        <showcase-example [title]="'cardPage.variants' | transloco" [snippets]="snippetsVariants">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full">
            <shk-card title="Outlined" padding="small">{{ 'cardPage.short' | transloco }}</shk-card>
            <shk-card title="Elevated" variant="elevated" padding="small">{{ 'cardPage.short' | transloco }}</shk-card>
            <shk-card title="Flat" variant="flat" padding="small">{{ 'cardPage.short' | transloco }}</shk-card>
          </div>
        </showcase-example>
        <showcase-example [title]="'cardPage.media' | transloco" [snippets]="snippetsMedia">
          <shk-card class="w-full max-w-xs" [title]="'cardPage.place' | transloco" [interactive]="true">
            <img card-media src="demo/landscape.svg" alt="" style="height: 9rem; object-fit: cover" />
            {{ 'cardPage.placeDesc' | transloco }}
          </shk-card>
        </showcase-example>
      </div>
    </div>
  `,
})
export class CardPage {
  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-card title="Invoice #204" subtitle="Due in 5 days">
  <shk-tag card-actions value="Pending" severity="warning" />
  <p>Body…</p>
  <div card-footer>
    <shk-button [text]="true" severity="secondary" label="View" />
    <shk-button label="Pay" />
  </div>
</shk-card>`,
    },
  ];
  snippetsVariants: ShowcaseSnippet[] = [
    { file: 'app.component.html', code: `<shk-card title="Elevated" variant="elevated" padding="small">…</shk-card>  <!-- outlined | elevated | flat -->` },
  ];
  snippetsMedia: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-card title="Lisbon" [interactive]="true">
  <img card-media src="/lisbon.jpg" alt="" />
  …
</shk-card>`,
    },
  ];
}
