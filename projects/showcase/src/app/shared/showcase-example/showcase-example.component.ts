import { Component, input } from '@angular/core';
import { ShowcaseUsage, ShowcaseSnippet } from '../showcase-usage/showcase-usage.component';

export type ShowcaseExampleLayout = 'stacked' | 'grid-2' | 'inline';

@Component({
  selector: 'showcase-example',
  standalone: true,
  imports: [ShowcaseUsage],
  styles: [':host { display: block; }'],
  template: `
    <section
      class="rounded-xl bg-white dark:[background-color:var(--shk-surface-100)] border _shk-border dark:[border-color:var(--shk-surface-200)] shadow-sm overflow-hidden"
    >
      <h3 class="px-6 pt-6 text-lg font-semibold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
        {{ title() }}
      </h3>
      <div [class]="bodyClass()">
        <ng-content></ng-content>
      </div>
      <showcase-usage [snippets]="snippets()" />
    </section>
  `,
})
export class ShowcaseExample {
  title = input.required<string>();
  snippets = input<ShowcaseSnippet[]>([]);
  layout = input<ShowcaseExampleLayout>('stacked');

  protected bodyClass(): string {
    const base = 'px-6 pt-4 pb-6 min-h-[5rem]';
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
