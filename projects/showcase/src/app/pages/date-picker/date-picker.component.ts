import { Component } from '@angular/core';
import { DatePickerComponent } from '@shirkasoft/ui-components';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-date-picker',
  standalone: true,
  imports: [DatePickerComponent, ReactiveFormsModule, ShowcaseUsage],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Date Picker</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Selección de fecha, mes y año con localización.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Vistas</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <shk-date-picker label="Fecha" view="date" placeholder="Selecciona fecha..." />
          <shk-date-picker label="Mes" view="month" placeholder="Selecciona mes..." />
          <shk-date-picker label="Año" view="year" placeholder="Selecciona año..." />
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Con reactive forms</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4" [formGroup]="form">
          <shk-date-picker label="Fecha de inicio" view="date" [formGroup]="form" controlName="startDate" />
          <shk-date-picker label="Fecha fin" view="date" [formGroup]="form" controlName="endDate" />
        </div>
        <div class="text-sm _shk-text-surface-400">
          Inicio: <code class="_shk-text-primary">{{ form.get('startDate')?.value || '(sin seleccionar)' }}</code>
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Deshabilitado</h3>
        <shk-date-picker label="Fecha bloqueada" view="date" [disabled]="true" />
      </section>
    </div>
  `,
})
export class DatePickerPage {
  form = new FormGroup({
    startDate: new FormControl(''),
    endDate: new FormControl(''),
  });

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { DatePickerComponent } from 'shirkasoft-ui-components';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  // ...
  imports: [DatePickerComponent, ReactiveFormsModule],
})
export class AppComponent {
  form = new FormGroup({
    startDate: new FormControl(''),
  });
}`,
    },
    {
      file: 'app.component.html',
      code: `<shk-date-picker label="Fecha" view="date" placeholder="Selecciona fecha..." />

<!-- Con reactive forms -->
<form [formGroup]="form">
  <shk-date-picker label="Fecha de inicio" [formGroup]="form" controlName="startDate" />
</form>

<shk-date-picker label="Deshabilitado" [disabled]="true" />`,
    },
  ];
}