import { Component } from '@angular/core';
import { DatePickerComponent } from '@shirkasoft/ui-components/date-picker';


import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-date-picker',
  standalone: true,
  imports: [DatePickerComponent, ReactiveFormsModule, ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Date Picker</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'datePicker.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'datePicker.views' | transloco" [snippets]="usageViews">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-4" [formGroup]="weekForm">
          <shk-date-picker [label]="'datePicker.date' | transloco" view="date" [placeholder]="'datePicker.selectDate' | transloco" />
          <shk-date-picker [label]="'datePicker.month' | transloco" view="month" [placeholder]="'datePicker.selectMonth' | transloco" />
          <shk-date-picker [label]="'datePicker.year' | transloco" view="year" [placeholder]="'datePicker.selectYear' | transloco" />
          <shk-date-picker [label]="'datePicker.week' | transloco" view="week" [weekStart]="1" [formGroup]="weekForm" controlName="week" [placeholder]="'datePicker.selectWeek' | transloco" />
        </div>
        <div class="text-sm _shk-text-surface-400 mt-2">
          {{ 'datePicker.start' | transloco }} <code class="_shk-text-primary">{{ weekForm.get('week')?.value || ('datePicker.notSelected' | transloco) }}</code>
        </div>
      </showcase-example>

      <showcase-example [title]="'datePicker.forms' | transloco" [snippets]="usageForms">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4" [formGroup]="form">
          <shk-date-picker [label]="'datePicker.startDate' | transloco" view="date" [formGroup]="form" controlName="startDate" />
          <shk-date-picker [label]="'datePicker.endDate' | transloco" view="date" [formGroup]="form" controlName="endDate" />
        </div>
        <div class="text-sm _shk-text-surface-400">
          {{ 'datePicker.start' | transloco }} <code class="_shk-text-primary">{{ form.get('startDate')?.value || ('datePicker.notSelected' | transloco) }}</code>
        </div>
      </showcase-example>

      <showcase-example [title]="'datePicker.withTime' | transloco" [snippets]="usageTime">
        <p class="text-xs _shk-text-surface-400 mb-3">Reloj analógico para seleccionar horas y minutos. Haz click en el reloj para elegir, o alterna entre Horas / Minutos.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <shk-date-picker [label]="'datePicker.dateTime' | transloco" view="date" [showTime]="true" [placeholder]="'datePicker.selectDateTime' | transloco" />
          <shk-date-picker [label]="'datePicker.timeOnly' | transloco" view="date" [timeOnly]="true" [placeholder]="'datePicker.selectTime' | transloco" />
          <shk-date-picker [label]="'datePicker.hour12' | transloco" view="date" [timeOnly]="true" hourFormat="12" [placeholder]="'datePicker.selectTime' | transloco" />
        </div>
      </showcase-example>

      <showcase-example [title]="'datePicker.typing' | transloco" [snippets]="usageTyping">
        <p class="text-xs _shk-text-surface-400 mb-3">Escribe la fecha directamente en el campo. Formato: DD/MM/YYYY (es) o MM/DD/YYYY (en). Presiona Enter para confirmar.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-date-picker [label]="'datePicker.date' | transloco" view="date" placeholder="Escribe: 25/12/2026" />
          <shk-date-picker [label]="'datePicker.month' | transloco" view="month" placeholder="Escribe: 06/2026" />
        </div>
      </showcase-example>

      <showcase-example [title]="'datePicker.navigation' | transloco" [snippets]="usageNavigation">
        <p class="text-xs _shk-text-surface-400 mb-3">Navegación drill-down: haz click en el header del calendario para cambiar entre vistas (Año → Mes → Día).</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-date-picker [label]="'datePicker.date' | transloco" view="date" placeholder="Click en Mes Año para navegar" />
          <shk-date-picker [label]="'datePicker.dateTime' | transloco" view="date" [showTime]="true" placeholder="Navegación + reloj analógico" />
        </div>
      </showcase-example>

      <showcase-example [title]="'datePicker.disabled' | transloco" [snippets]="usageDisabled">
        <shk-date-picker [label]="'datePicker.blockedDate' | transloco" view="date" [disabled]="true" />
      </showcase-example>
    </div>
  `,
})
export class DatePickerPage {
  form = new FormGroup({
    startDate: new FormControl(''),
    endDate: new FormControl(''),
  });

  weekForm = new FormGroup({
    week: new FormControl(''),
  });

  usageViews: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-date-picker label="Fecha" view="date" placeholder="Selecciona fecha..." />
<shk-date-picker label="Mes" view="month" placeholder="Selecciona mes..." />
<shk-date-picker label="Año" view="year" placeholder="Selecciona año..." />
<shk-date-picker label="Semana" view="week" [weekStart]="1" placeholder="Selecciona semana..." />`,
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
      code: `<!-- Reloj analógico con selector de horas/minutos -->
<shk-date-picker label="Fecha y hora" view="date" [showTime]="true" />
<shk-date-picker label="Solo hora" view="date" [timeOnly]="true" />
<shk-date-picker label="Hora 12h" view="date" [timeOnly]="true" hourFormat="12" />`,
    },
  ];

  usageTyping: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<!-- Escritura directa de fecha -->
<shk-date-picker label="Fecha" view="date" placeholder="Escribe: 25/12/2026" />
<shk-date-picker label="Mes" view="month" placeholder="Escribe: 06/2026" />`,
    },
  ];

  usageNavigation: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<!-- Navegación drill-down: click en header para cambiar vista -->
<shk-date-picker label="Fecha" view="date" placeholder='Click en "Mes Año" para navegar' />
<shk-date-picker label="Fecha y hora" view="date" [showTime]="true" placeholder="Navegación + reloj analógico" />`,
    },
  ];
}
