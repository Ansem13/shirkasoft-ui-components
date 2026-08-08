import { Component, signal } from '@angular/core';
import { ToggleComponent } from '@shirkasoft/ui-components';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-toggle',
  standalone: true,
  imports: [ToggleComponent, ReactiveFormsModule, ShowcaseExample],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Toggle</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Switch tipo iOS y checkbox con binding reactivo.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example title="Modo Toggle" [snippets]="usageToggle">
          <div class="flex flex-col gap-4 w-full">
            <shk-toggle label="Toggle simple" mode="toggle" (checkedChange)="onToggleChange($event)" />
            <shk-toggle label="Toggle activo" [checked]="true" mode="toggle" />
            <shk-toggle label="Toggle deshabilitado" [checked]="false" mode="toggle" />
          </div>
        </showcase-example>

        <showcase-example title="Modo Checkbox" [snippets]="usageCheckbox">
          <div class="flex flex-col gap-4 w-full">
            <shk-toggle label="Checkbox simple" mode="checkbox" />
            <shk-toggle label="Checkbox activo" [checked]="true" mode="checkbox" />
            <shk-toggle label="Checkbox deshabilitado" [checked]="false" mode="checkbox" />
          </div>
        </showcase-example>

        <showcase-example title="Con reactive forms" [snippets]="usageForms">
          <div class="space-y-4 w-full" [formGroup]="form">
            <div class="flex flex-col gap-4">
              <shk-toggle label="Toggle con form" mode="toggle" [formControl]="$any(form.get('toggleCtrl'))" />
              <shk-toggle label="Checkbox con form" mode="checkbox" [formControl]="$any(form.get('checkboxCtrl'))" />
            </div>
            <div class="text-sm _shk-text-surface-400 space-y-1">
              <div>Toggle value: <code class="_shk-text-primary">{{ form.get('toggleCtrl')?.value }}</code></div>
              <div>Checkbox value: <code class="_shk-text-primary">{{ form.get('checkboxCtrl')?.value }}</code></div>
            </div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class TogglePage {
  form = new FormGroup({
    toggleCtrl: new FormControl(true),
    checkboxCtrl: new FormControl(false),
  });

  lastChange = signal('');

  usageToggle: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-toggle label="Toggle simple" mode="toggle" (checkedChange)="onToggleChange($event)" />
<shk-toggle label="Toggle activo" [checked]="true" mode="toggle" />
<shk-toggle label="Toggle deshabilitado" [checked]="false" mode="toggle" />`,
    },
  ];

  usageCheckbox: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-toggle label="Checkbox simple" mode="checkbox" />
<shk-toggle label="Checkbox activo" [checked]="true" mode="checkbox" />
<shk-toggle label="Checkbox deshabilitado" [checked]="false" mode="checkbox" />`,
    },
  ];

  usageForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `form = new FormGroup({
  toggleCtrl: new FormControl(true),
  checkboxCtrl: new FormControl(false),
});`,
    },
    {
      file: 'app.component.html',
      code: `<form [formGroup]="form">
  <shk-toggle label="Toggle con form" mode="toggle" [formControl]="$any(form.get('toggleCtrl'))" />
  <shk-toggle label="Checkbox con form" mode="checkbox" [formControl]="$any(form.get('checkboxCtrl'))" />
</form>`,
    },
  ];

  onToggleChange(value: boolean) {
    this.lastChange.set(value ? 'Activado' : 'Desactivado');
  }
}