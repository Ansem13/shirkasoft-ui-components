import { Component, input } from '@angular/core';
import { ShowcaseUsage, ShowcaseSnippet } from '../showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-example',
  standalone: true,
  imports: [ShowcaseUsage],
  template: `
    <section class="space-y-4">
      <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">{{ title() }}</h3>
      <div class="rounded-xl border _shk-border dark:[border-color:var(--shk-surface-200)] overflow-hidden">
        <div class="p-4">
          <ng-content></ng-content>
        </div>
        <showcase-usage [snippets]="snippets()" />
      </div>
    </section>
  `,
})
export class ShowcaseExample {
  title = input.required<string>();
  snippets = input<ShowcaseSnippet[]>([]);
}
