import { Component, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { LucideDollarSign, LucideFileText, LucideGauge, LucideUsers } from '@shirkasoft/ui-components/icons';
import { StatCardComponent } from '@shirkasoft/ui-components/stat-card';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-stat-card',
  imports: [StatCardComponent, ButtonComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Stat card / KPI</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'statCardPage.desc' | transloco }}</p>
      </div>
      <showcase-example [title]="'statCardPage.dashboard' | transloco" [snippets]="snippets">
        <div class="w-full space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
            <shk-stat-card [label]="'statCardPage.revenue' | transloco" [value]="48250" format="currency" [change]="12.4"
              [changeLabel]="'statCardPage.vsLastMonth' | transloco" [trend]="[31, 40, 35, 44, 42, 51, 58]" [icon]="LucideDollarSign" [loading]="loading()" />
            <shk-stat-card [label]="'statCardPage.orders' | transloco" [value]="1284" [change]="-3.1"
              [changeLabel]="'statCardPage.vsLastMonth' | transloco" [trend]="[60, 58, 61, 55, 52, 54, 50]" [icon]="LucideFileText" [loading]="loading()" />
            <shk-stat-card [label]="'statCardPage.customers' | transloco" [value]="182400" format="compact" [change]="0"
              [changeLabel]="'statCardPage.vsLastMonth' | transloco" [icon]="LucideUsers" [loading]="loading()" />
            <shk-stat-card [label]="'statCardPage.response' | transloco" [value]="1.8" format="none" [change]="-18"
              [invertTrend]="true" [changeLabel]="'statCardPage.lowerBetter' | transloco" [trend]="[3.1, 2.9, 2.6, 2.4, 2.2, 1.9, 1.8]" [icon]="LucideGauge" [loading]="loading()" />
          </div>
          <shk-button size="small" [outlined]="true" [label]="'statCardPage.reload' | transloco" (click)="reload()" />
        </div>
      </showcase-example>
    </div>
  `,
})
export class StatCardPage {
  LucideDollarSign = LucideDollarSign;
  LucideFileText = LucideFileText;
  LucideUsers = LucideUsers;
  LucideGauge = LucideGauge;
  loading = signal(false);

  reload() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 1200);
  }

  snippets: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-stat-card label="Revenue" [value]="48250" format="currency"
  [change]="12.4" changeLabel="vs last month" [trend]="[31, 40, 35, 44, 42, 51, 58]" [icon]="LucideDollarSign" />

<!-- Going down is good: colors swap -->
<shk-stat-card label="Avg. response (h)" [value]="1.8" format="none"
  [change]="-18" [invertTrend]="true" [trend]="responseTimes" />`,
    },
  ];
}
