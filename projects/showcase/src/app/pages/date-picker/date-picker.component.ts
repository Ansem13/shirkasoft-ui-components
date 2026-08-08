import { Component } from '@angular/core';
import { DatePickerComponent } from '@shirkasoft/ui-components';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-date-picker',
  standalone: true,
  imports: [DatePickerComponent, ReactiveFormsModule, ShowcaseExample],
  template: `
    <div class="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Date Picker</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Selección de fecha, mes y año con localización.</p>
      </div>

      <showcase-example title="Vistas" [snippets]="usageViews">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <shk-date-picker label="Fecha" view="date" placeholder="Selecciona fecha..." />
          <shk-date-picker label="Mes" view="month" placeholder="Selecciona mes..." />
          <shk-date-picker label="Año" view="year" placeholder="Selecciona año..." />
        </div>
      </showcase-example>

      <showcase-example title="Con reactive forms" [snippets]="usageForms">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4" [formGroup]="form">
          <shk-date-picker label="Fecha de inicio" view="date" [formGroup]="form" controlName="startDate" />
          <shk-date-picker label="Fecha fin" view="date" [formGroup]="form" controlName="endDate" />
        </div>
        <div class="text-sm _shk-text-surface-400">
          Inicio: <code class="_shk-text-primary">{{ form.get('startDate')?.value || '(sin seleccionar)' }}</code>
        </div>
      </showcase-example>

      <showcase-example title="Con hora" [snippets]="usageTime">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <shk-date-picker label="Fecha y hora" view="date" [showTime]="true" placeholder="Selecciona fecha y hora..." />
          <shk-date-picker label="Solo hora" view="date" [timeOnly]="true" placeholder="Selecciona hora..." />
          <shk-date-picker label="Hora 12h" view="date" [timeOnly]="true" hourFormat="12" placeholder="Selecciona hora..." />
        </div>
      </showcase-example>

      <showcase-example title="Deshabilitado" [snippets]="usageDisabled">
        <shk-date-picker label="Fecha bloqueada" view="date" [disabled]="true" />
      </showcase-example>
    </div>
  `,
})
export class DatePickerPage {
  form = new FormGroup({
    startDate: new FormControl(''),
    endDate: new FormControl(''),
  });

  usageViews: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-date-picker label="Fecha" view="date" placeholder="Selecciona fecha..." />
<shk-date-picker label="Mes" view="month" placeholder="Selecciona mes..." />
<shk-date-picker label="Año" view="year" placeholder="Selecciona año..." />`,
    },
  ];

  usageForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `form = new FormGroup({
  startDate: new FormControl(''),
  endDate: new FormControl(''),
});`,
    },
    {
      file: 'app.component.html',
      code: `<form [formGroup]="form">
  <shk-date-picker label="Fecha de inicio" [formGroup]="form" controlName="startDate" />
  <shk-date-picker label="Fecha fin" [formGroup]="form" controlName="endDate" />
</form>`,
    },
  ];

  usageDisabled: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-date-picker label="Fecha bloqueada" view="date" [disabled]="true" />`,
    },
  ];

  usageTime: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-date-picker label="Fecha y hora" view="date" [showTime]="true" />
<shk-date-picker label="Solo hora" view="date" [timeOnly]="true" />
<shk-date-picker label="Hora 12h" view="date" [timeOnly]="true" hourFormat="12" />`,
    },
  ];
}