import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { AccordionComponent, AccordionItemComponent } from '@shirkasoft/ui-components/accordion';
import { ToggleComponent } from '@shirkasoft/ui-components/toggle';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-accordion',
  imports: [JsonPipe, AccordionComponent, AccordionItemComponent, ToggleComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Accordion</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'accordionPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'accordionPage.faq' | transloco" [snippets]="snippetsFaq">
          <div class="w-full space-y-3">
            <shk-toggle [label]="'accordionPage.multiple' | transloco" mode="toggle" [(checked)]="multiple" />
            <shk-accordion class="w-full" [(value)]="open" [multiple]="multiple()">
              <shk-accordion-item value="billing" [header]="'accordionPage.q1' | transloco">{{ 'accordionPage.a1' | transloco }}</shk-accordion-item>
              <shk-accordion-item value="shipping" [header]="'accordionPage.q2' | transloco">{{ 'accordionPage.a2' | transloco }}</shk-accordion-item>
              <shk-accordion-item value="returns" [header]="'accordionPage.q3' | transloco">{{ 'accordionPage.a3' | transloco }}</shk-accordion-item>
              <shk-accordion-item value="soon" [header]="'accordionPage.q4' | transloco" [disabled]="true">—</shk-accordion-item>
            </shk-accordion>
            <div class="text-sm _shk-text-surface-400">value: <code class="_shk-text-primary">{{ open() | json }}</code></div>
          </div>
        </showcase-example>
        <showcase-example [title]="'accordionPage.single' | transloco" [snippets]="snippetsSingle">
          <shk-accordion-item class="w-full" [header]="'accordionPage.details' | transloco" [(open)]="details">
            {{ 'accordionPage.detailsText' | transloco }}
          </shk-accordion-item>
        </showcase-example>
      </div>
    </div>
  `,
})
export class AccordionPage {
  open = signal<readonly string[]>(['billing']);
  multiple = signal(false);
  details = signal(false);

  snippetsFaq: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-accordion [(value)]="open" [multiple]="multiple()">
  <shk-accordion-item value="billing" header="How am I billed?">…</shk-accordion-item>
  <shk-accordion-item value="shipping" header="When will it arrive?">…</shk-accordion-item>
</shk-accordion>`,
    },
  ];
  snippetsSingle: ShowcaseSnippet[] = [
    { file: 'app.component.html', code: `<shk-accordion-item header="More details" [(open)]="details">…</shk-accordion-item>` },
  ];
}
