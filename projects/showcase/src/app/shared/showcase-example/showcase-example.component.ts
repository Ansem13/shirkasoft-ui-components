import { Component, input } from '@angular/core';
import { ShowcaseUsage, ShowcaseSnippet } from '../showcase-usage/showcase-usage.component';

export type ShowcaseExampleLayout = 'stacked' | 'grid-2' | 'inline';

@Component({
  selector: 'showcase-example',
  standalone: true,
  imports: [ShowcaseUsage],
  styles: [':host { display: block; }'],
  template: `
    <section class="space-y-2">
      <h3 class="text-sm font-semibold _shk-text-surface-600 dark:[color:var(--shk-surface-600)] uppercase tracking-wide">
        {{ title() }}
      </h3>
      <div class="rounded-xl border _shk-border dark:[border-color:var(--shk-surface-200)] overflow-hidden">
        <div [class]="bodyClass()">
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
  layout = input<ShowcaseExampleLayout>('stacked');

  protected bodyClass(): string {
    const base = 'p-5 min-h-[5rem]';
    switch (this.layout()) {
      case 'grid-2':
        return `${base} grid grid-cols-1 md:grid-cols-2 gap-4`;
      case 'inline':
        return `${base} flex flex-wrap items-center gap-3`;
      case 'stacked':
      default:
        return `${base}`;
    }
  }
}
