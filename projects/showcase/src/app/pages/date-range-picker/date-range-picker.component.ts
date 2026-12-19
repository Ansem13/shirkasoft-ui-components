import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { TranslocoModule } from '@jsverse/transloco';
import { DateRangePickerComponent, type DateRangeValue } from '@shirkasoft/ui-components/date-picker';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

/** `YYYY-MM-DD` of today plus `days`. */
function isoDay(days = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

@Component({
  selector: 'showcase-date-range-picker',
  imports: [DateRangePickerComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Date Range Picker</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'dateRangePage.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'dateRangePage.basic' | transloco" [snippets]="snippetsBasic">
          <div class="w-full space-y-3">
            <shk-date-range-picker [label]="'dateRangePage.stay' | transloco" [(value)]="range" />
            <div class="text-sm _shk-text-surface-400">
              {{ 'dateRangePage.value' | transloco }}
              <code class="_shk-text-primary">{{ range() ? range()!.start + ' → ' + range()!.end : '—' }}</code>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'dateRangePage.limits' | transloco" [snippets]="snippetsLimits">
          <div class="w-full space-y-3">
            <shk-date-range-picker
              [label]="'dateRangePage.next60' | transloco"
              [minValue]="today"
              [maxValue]="in60"
              [markedDates]="marked"
              [(value)]="limited"
            />
            <span class="text-xs _shk-text-surface-400">{{ 'dateRangePage.limitsHint' | transloco }}</span>
          </div>
        </showcase-example>


        <showcase-example [title]="'dateRangePage.signalForms' | transloco" [snippets]="snippetsSignal">
          <div class="w-full space-y-3">
            <shk-date-range-picker [label]="'dateRangePage.period' | transloco" [formField]="signalForm.period" />
            <span class="text-xs _shk-text-surface-400">{{ 'dateRangePage.signalHint' | transloco }}</span>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class DateRangePickerPage {
  readonly today = isoDay();
  readonly in60 = isoDay(60);
  readonly marked = [isoDay(7), isoDay(14), isoDay(21)];

  range = signal<DateRangeValue | null>({ start: isoDay(3), end: isoDay(8) });
  limited = signal<DateRangeValue | null>(null);

  signalModel = signal<{ period: DateRangeValue | null }>({ period: null });
  signalForm = form(this.signalModel, (p) => required(p.period));

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `range = signal<DateRangeValue | null>({ start: '2026-12-21', end: '2026-12-26' });`,
    },
    {
      file: 'app.component.html',
      code: `<shk-date-range-picker label="Stay" [(value)]="range" />`,
    },
  ];

  snippetsLimits: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-date-range-picker
  label="Next 60 days"
  [minValue]="today"
  [maxValue]="in60"
  [markedDates]="['2026-12-25', '2027-01-01']"
  [(value)]="range"
/>`,
    },
  ];


  snippetsSignal: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `model = signal<{ period: DateRangeValue | null }>({ period: null });
f = form(this.model, (p) => required(p.period));`,
    },
    {
      file: 'app.component.html',
      code: `<shk-date-range-picker label="Period" [formField]="f.period" />`,
    },
  ];
}
