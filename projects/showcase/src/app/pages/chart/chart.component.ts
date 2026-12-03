import { Component, computed, inject, signal } from '@angular/core';
import { ChartComponent } from '@shirkasoft/ui-components/chart';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-chart',
  standalone: true,
  imports: [ChartComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Chart</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'chart.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'chart.types' | transloco" [snippets]="usage">
        <div class="flex gap-2 mb-4">
          @for (t of types; track t) {
            <button
              (click)="selectedType.set(t)"
              class="px-3 py-1.5 text-xs font-medium rounded-lg transition-colors"
              [class._shk-bg-primary]="selectedType() === t"
              [class.text-white]="selectedType() === t"
              [class._shk-bg-surface-100]="selectedType() !== t"
              [class._shk-text-surface-600]="selectedType() !== t"
            >
              {{ t }}
            </button>
          }
        </div>

        @defer (on viewport; prefetch on idle) {
          <div class="h-80">
            <shk-chart [type]="selectedType()" [data]="chartData()" [options]="chartOptions" />
          </div>
        } @placeholder {
          <div class="h-80 animate-pulse rounded-xl _shk-bg-surface-100"></div>
        }
      </showcase-example>
    </div>
  `,
})
export class ChartPage {
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  selectedType = signal<'bar' | 'line' | 'pie' | 'doughnut' | 'polarArea'>('bar');

  types = ['bar', 'line', 'pie', 'doughnut', 'polarArea'] as const;

  chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const },
    },
  };

  protected chartData = computed(() => {
    void this.translations();
    const labels = this.transloco.translateObject('chart.labels') as Record<
      'Jan' | 'Feb' | 'Mar' | 'Apr' | 'May' | 'Jun',
      string
    >;
    return {
      labels: [labels.Jan, labels.Feb, labels.Mar, labels.Apr, labels.May, labels.Jun],
      datasets: [
        {
          label: this.transloco.translate('chart.sales2025'),
          data: [65, 59, 80, 81, 56, 95],
          backgroundColor: [
            'rgba(16, 185, 129, 0.7)',
            'rgba(59, 130, 246, 0.7)',
            'rgba(245, 158, 11, 0.7)',
            'rgba(239, 68, 68, 0.7)',
            'rgba(139, 92, 246, 0.7)',
            'rgba(236, 72, 153, 0.7)',
          ],
          borderColor: [
            '#10b981',
            '#3b82f6',
            '#f59e0b',
            '#ef4444',
            '#8b5cf6',
            '#ec4899',
          ],
          borderWidth: 2,
        },
        {
          label: this.transloco.translate('chart.sales2024'),
          data: [45, 72, 60, 55, 78, 62],
          backgroundColor: 'rgba(16, 185, 129, 0.3)',
          borderColor: '#059669',
          borderWidth: 2,
          borderDash: [5, 5],
        },
      ],
    };
  });

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { ChartComponent } from 'shirkasoft-ui-components/chart';

@Component({
  // ...
  imports: [ChartComponent],
})
export class AppComponent {
  selectedType = 'bar'; // 'bar' | 'line' | 'pie' | 'doughnut' | 'polarArea'

  data = {
    labels: ['Enero', 'Febrero', 'Marzo'],
    datasets: [{ label: 'Ventas', data: [65, 59, 80] }],
  };

  options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } },
  };
}`,
    },
    {
      file: 'app.component.html',
      code: `<div class="h-80">
  <shk-chart [type]="selectedType" [data]="data" [options]="options" />
</div>`,
    },
  ];
}