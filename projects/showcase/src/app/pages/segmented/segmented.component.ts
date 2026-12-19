import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormField, disabled, form } from '@angular/forms/signals';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { LucideCalendar, LucideChartColumn, LucideTable } from '@shirkasoft/ui-components/icons';
import { SegmentedComponent, type SegmentedOption } from '@shirkasoft/ui-components/segmented';
import { ToggleComponent } from '@shirkasoft/ui-components/toggle';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

type Period = 'day' | 'week' | 'month' | 'year';
type View = 'table' | 'chart' | 'calendar';

@Component({
  selector: 'showcase-segmented',
  imports: [SegmentedComponent, ToggleComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Segmented</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'segmentedPage.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'segmentedPage.basic' | transloco" [snippets]="snippetsBasic">
          <div class="w-full space-y-3">
            <shk-segmented [label]="'segmentedPage.period' | transloco" [options]="periods()" [(value)]="period" />
            <div class="text-sm _shk-text-surface-400">
              {{ 'segmentedPage.value' | transloco }} <code class="_shk-text-primary">{{ period() }}</code>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'segmentedPage.icons' | transloco" [snippets]="snippetsIcons">
          <div class="w-full space-y-4">
            <shk-segmented [ariaLabel]="'segmentedPage.view' | transloco" [options]="views()" [(value)]="view" />
            <shk-segmented
              [ariaLabel]="'segmentedPage.view' | transloco"
              [options]="views()"
              [(value)]="view"
              size="small"
            />
            <shk-segmented
              [ariaLabel]="'segmentedPage.view' | transloco"
              [options]="views()"
              [(value)]="view"
              [fullWidth]="true"
            />
          </div>
        </showcase-example>

        <showcase-example [title]="'segmentedPage.signalForms' | transloco" [snippets]="snippetsSignal">
          <div class="w-full space-y-3">
            <shk-segmented [label]="'segmentedPage.period' | transloco" [options]="periods()" [formField]="signalForm.period" />
            <shk-toggle [label]="'segmentedPage.lock' | transloco" mode="toggle" [(checked)]="locked" />
            <div class="text-sm _shk-text-surface-400">
              {{ 'segmentedPage.value' | transloco }} <code class="_shk-text-primary">{{ signalModel().period }}</code>
            </div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class SegmentedPage {
  private transloco = inject(TranslocoService);
  /** Re-reads the labels when the language (or its file) changes. */
  private translation = toSignal(this.transloco.selectTranslation());
  private t = (key: string) => (this.translation(), this.transloco.translate(key));

  period = signal<Period | null>('week');
  view = signal<View | null>('table');
  locked = signal(false);

  signalModel = signal<{ period: Period | null }>({ period: 'month' });
  signalForm = form(this.signalModel, (p) => disabled(p.period, { when: () => this.locked() }));

  periods = computed<SegmentedOption<Period>[]>(() => [
    { label: this.t('segmentedPage.day'), value: 'day' },
    { label: this.t('segmentedPage.week'), value: 'week' },
    { label: this.t('segmentedPage.month'), value: 'month' },
    { label: this.t('segmentedPage.year'), value: 'year', disabled: true },
  ]);

  views = computed<SegmentedOption<View>[]>(() => [
    { label: this.t('segmentedPage.table'), value: 'table', icon: LucideTable },
    { label: this.t('segmentedPage.chart'), value: 'chart', icon: LucideChartColumn },
    { label: this.t('segmentedPage.calendar'), value: 'calendar', icon: LucideCalendar },
  ]);

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `period = signal<Period | null>('week');
periods: SegmentedOption<Period>[] = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Year', value: 'year', disabled: true },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-segmented label="Period" [options]="periods" [(value)]="period" />`,
    },
  ];

  snippetsIcons: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { LucideCalendar, LucideChartColumn, LucideTable } from 'shirkasoft-ui-components/icons';

views: SegmentedOption<View>[] = [
  { label: 'Table', value: 'table', icon: LucideTable },
  { label: 'Chart', value: 'chart', icon: LucideChartColumn },
  { label: 'Calendar', value: 'calendar', icon: LucideCalendar },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-segmented ariaLabel="View" [options]="views" [(value)]="view" />
<shk-segmented ariaLabel="View" [options]="views" [(value)]="view" size="small" />
<shk-segmented ariaLabel="View" [options]="views" [(value)]="view" [fullWidth]="true" />`,
    },
  ];

  snippetsSignal: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `locked = signal(false);
model = signal<{ period: Period | null }>({ period: 'month' });
f = form(this.model, (p) => disabled(p.period, { when: () => this.locked() }));`,
    },
    {
      file: 'app.component.html',
      code: `<shk-segmented label="Period" [options]="periods" [formField]="f.period" />`,
    },
  ];
}
