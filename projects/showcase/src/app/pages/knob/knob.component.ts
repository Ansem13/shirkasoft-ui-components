import { Component, signal } from '@angular/core';
import { KnobComponent } from '@shirkasoft/ui-components/knob';


import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { FormField, form, max, min } from '@angular/forms/signals';
import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-knob',
  standalone: true,
  imports: [KnobComponent, ReactiveFormsModule, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Knob
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          {{ 'knob.desc' | transloco }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'knob.twoWay' | transloco" [snippets]="snippetsModel">
          <div class="flex flex-col items-center gap-3 w-full">
            <shk-knob
              [(value)]="value"
              [min]="0"
              [max]="100"
              valueColor="#3b82f6"
              rangeColor="#e2e8f0"
            />
            <div class="text-sm _shk-text-surface-400">
              {{ 'knob.value' | transloco }} <code class="_shk-text-primary">{{ value() }}</code>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'knob.disabled' | transloco" [snippets]="snippetsDisabled">
          <div class="flex flex-wrap items-center justify-center gap-8 w-full">
            <shk-knob [value]="70" [disabled]="true" />
            <shk-knob [value]="35" [showValue]="false" />
          </div>
        </showcase-example>

        <showcase-example [title]="'knob.signalForms' | transloco" [snippets]="snippetsSignalForms">
          <div class="flex flex-col items-center gap-3 w-full">
            <shk-knob
              [formField]="signalForm.volume"
              [size]="120"
              valueColor="#10b981"
            />
            <shk-knob
              [formField]="signalForm.volumeEmpty"
              [size]="120"
              valueColor="#ef4444"
            />
            <div class="text-sm _shk-text-surface-400">
              {{ 'knob.value' | transloco }}
              <code class="_shk-text-primary">{{ signalModel().volume }}</code> /
              <code class="_shk-text-primary">{{ signalModel().volumeEmpty || '—' }}</code>
            </div>
            <span class="text-xs _shk-text-surface-400">{{ 'knob.signalHint' | transloco }}</span>
          </div>
        </showcase-example>

        <showcase-example [title]="'knob.forms' | transloco" [snippets]="snippetsForms">
          <div class="flex flex-wrap items-start justify-center gap-8 w-full">
            <div class="flex flex-col items-center gap-3">
              <shk-knob [formControl]="scoreCtrl" [min]="0" [max]="10" [step]="0.5" [size]="120" />
              <div class="text-sm _shk-text-surface-400">
                {{ 'knob.value' | transloco }} <code class="_shk-text-primary">{{ scoreCtrl.value }}</code>
              </div>
            </div>
            <div class="flex flex-col items-center gap-3">
              <shk-knob [formControl]="percentCtrl" [size]="120" />
              <div class="text-sm _shk-text-surface-400">
                {{ 'knob.value' | transloco }} <code class="_shk-text-primary">{{ percentCtrl.value }}%</code>
              </div>
            </div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class KnobPage {
  scoreCtrl = new FormControl<number>(7.5);
  percentCtrl = new FormControl<number>(65);
  value = signal(45);

  /** Signal Forms model: the knob writes directly into this signal, with validation. */
  signalModel = signal({ volume: 60, volumeEmpty: 30 });
  signalForm = form(this.signalModel, (p) => {
    min(p.volume, 0);
    max(p.volume, 100);
  });

  snippetsSignalForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { form, max, min } from '@angular/forms/signals';

signalModel = signal({ volume: 60, volumeEmpty: null });
signalForm = form(this.signalModel, (p) => {
  min(p.volume, 0);
  max(p.volume, 100);
});`,
    },
    {
      file: 'app.component.html',
      code: `<shk-knob [formField]="signalForm.volume" [size]="120" />
<shk-knob [formField]="signalForm.volumeEmpty" [size]="120" />`,
    },
  ];

  snippetsForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `scoreCtrl = new FormControl<number>(7.5);`,
    },
    {
      file: 'app.component.html',
      code: `<shk-knob [formControl]="scoreCtrl" [min]="0" [max]="10" [step]="0.5" [size]="120" />`,
    },
  ];

  snippetsModel: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-knob [(value)]="value" [min]="0" [max]="100" valueColor="#3b82f6" rangeColor="#e2e8f0" />`,
    },
  ];

  snippetsDisabled: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-knob [value]="70" [disabled]="true" />
<shk-knob [value]="35" [showValue]="false" />`,
    },
  ];
}
