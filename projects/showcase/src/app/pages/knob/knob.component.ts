import { Component, signal } from '@angular/core';
import { KnobComponent } from '@shirkasoft/ui-components';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-knob',
  standalone: true,
  imports: [KnobComponent, ReactiveFormsModule, ShowcaseExample],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Knob
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Control radial con drag, teclado y soporte de formularios reactivos.
        </p>
      </div>

      <showcase-example title="Con reactive forms" [snippets]="snippetsForms">
        <div class="flex flex-wrap gap-8 items-start">
          <div class="flex flex-col items-center gap-3">
            <shk-knob [formControl]="scoreCtrl" [min]="0" [max]="10" [step]="0.5" [size]="120" />
            <div class="text-sm _shk-text-surface-400">
              Valor: <code class="_shk-text-primary">{{ scoreCtrl.value }}</code>
            </div>
          </div>
          <div class="flex flex-col items-center gap-3">
            <shk-knob [formControl]="percentCtrl" [size]="120" />
            <div class="text-sm _shk-text-surface-400">
              Valor: <code class="_shk-text-primary">{{ percentCtrl.value }}%</code>
            </div>
          </div>
        </div>
      </showcase-example>

      <showcase-example title="Two-way con model" [snippets]="snippetsModel">
        <div class="flex flex-col items-center gap-3">
          <shk-knob
            [(value)]="value"
            [min]="0"
            [max]="100"
            valueColor="#3b82f6"
            rangeColor="#e2e8f0"
          />
          <div class="text-sm _shk-text-surface-400">
            Valor: <code class="_shk-text-primary">{{ value() }}</code>
          </div>
        </div>
      </showcase-example>

      <showcase-example title="Deshabilitado" [snippets]="snippetsDisabled">
        <div class="flex items-center gap-8">
          <shk-knob [value]="70" [disabled]="true" />
          <shk-knob [value]="35" [showValue]="false" />
        </div>
      </showcase-example>
    </div>
  `,
})
export class KnobPage {
  scoreCtrl = new FormControl<number>(7.5);
  percentCtrl = new FormControl<number>(65);
  value = signal(45);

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
