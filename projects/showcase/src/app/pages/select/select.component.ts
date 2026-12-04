import { Component, computed, inject, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { FormControl, Validators } from '@angular/forms';
import { SelectComponent } from '@shirkasoft/ui-components/select';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-select',
  standalone: true,
  imports: [SelectComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Select</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'select.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'select.basic' | transloco" [snippets]="usageBasic">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-select [label]="'select.simpleSelection' | transloco" [options]="countries()" [placeholder]="'select.chooseCountry' | transloco" />
          <shk-select [label]="'select.withInitialValue' | transloco" [options]="countries()" [placeholder]="'select.select' | transloco" [control]="initialCtrl" />
          <shk-select [label]="'select.disabled' | transloco" [options]="countries()" [disabled]="true" />
          <shk-select [label]="'select.withoutEmptyOption' | transloco" [options]="countries()" [showEmptyOption]="false" />
        </div>
      </showcase-example>

      <showcase-example [title]="'select.search' | transloco" [snippets]="usageSearch">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-select [label]="'select.withSearch' | transloco" [options]="fruits()" [isSearchable]="true" [placeholder]="'select.searchFruit' | transloco" />
          <shk-select [label]="'select.searchAndPagination' | transloco" [options]="manyOptions()" [isSearchable]="true" [usePagination]="true" [itemsPerPage]="5" [placeholder]="'select.paged' | transloco" />
        </div>
      </showcase-example>

      <showcase-example [title]="'select.multiple' | transloco" [snippets]="usageMultiple">
        <shk-select [label]="'select.multipleSelection' | transloco" [options]="countries()" [multiple]="true" [placeholder]="'select.chooseSeveral' | transloco" />
      </showcase-example>

      <showcase-example [title]="'select.validation' | transloco" [snippets]="usageValidation">
        <p class="text-xs _shk-text-surface-400 mb-3">{{ 'select.validationDesc' | transloco }}</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <shk-select [label]="'select.required' | transloco" [options]="countries()" [control]="requiredCtrl" [placeholder]="'select.chooseCountry' | transloco" />
          <shk-select [label]="'select.requiredMultiple' | transloco" [options]="countries()" [multiple]="true" [control]="requiredMultipleCtrl" [placeholder]="'select.chooseSeveral' | transloco" />
          <shk-select [label]="'select.manualError' | transloco" [options]="countries()" [control]="manualErrorCtrl" [errorMessages]="{ notAvailable: 'select.manualErrorMsg' | transloco }" />
        </div>
        <div class="flex gap-2 mt-4">
          <button type="button" (click)="validate()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">{{ 'select.validate' | transloco }}</button>
          <button type="button" (click)="resetValidation()" class="px-4 py-2 text-sm font-semibold rounded-lg border _shk-border _shk-text-surface-700 dark:[color:var(--shk-surface-700)] transition-colors">{{ 'select.reset' | transloco }}</button>
        </div>
      </showcase-example>
      <showcase-example [title]="'select.signalForms' | transloco" [snippets]="usageSignalForms">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-select [formField]="signalForm.country" [options]="countries()" [label]="'select.signalLabel' | transloco" />
          <shk-select [formField]="signalForm.countryEmpty" [options]="countries()" [label]="'select.signalEmptyLabel' | transloco" />
          <div class="text-sm _shk-text-surface-400 self-center md:col-span-2">
            {{ 'select.value' | transloco }}
            <code class="_shk-text-primary">{{ signalModel().country }}</code> /
            <code class="_shk-text-primary">{{ signalModel().countryEmpty || '—' }}</code>
            <div class="text-xs">{{ 'select.signalHint' | transloco }}</div>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
})
export class SelectPage {
  /** Signal Forms model and form tree, with real validation. */
  signalModel = signal({ country: 'mx', countryEmpty: null });
  signalForm = form(this.signalModel, (p) => {
    required(p.country);
    required(p.countryEmpty);
  });

  usageSignalForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { form, required } from '@angular/forms/signals';

signalModel = signal({ country: 'mx', countryEmpty: null });
signalForm = form(this.signalModel, (p) => {
  required(p.country);
  required(p.countryEmpty);
});`,
    },
    {
      file: 'app.component.html',
      code: `<shk-select [formField]="signalForm.country" [options]="countries" label="País" />
<shk-select [formField]="signalForm.countryEmpty" [options]="countries" label="País (vacío)" />`,
    },
  ];

  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  initialCtrl = new FormControl('mx');

  requiredCtrl = new FormControl<string | null>(null, Validators.required);
  requiredMultipleCtrl = new FormControl<string[]>([], (c) => (c.value?.length ? null : { required: true }));
  manualErrorCtrl = new FormControl<string | null>('ar');

  /** Marks the validation examples as touched so their errors are shown. */
  validate() {
    for (const ctrl of [this.requiredCtrl, this.requiredMultipleCtrl]) {
      ctrl.markAsTouched();
      ctrl.updateValueAndValidity();
    }
    // Manual error (e.g. returned by the backend); cleared when the value changes.
    this.manualErrorCtrl.markAsTouched();
    this.manualErrorCtrl.setErrors({ notAvailable: true });
  }

  /** Clears the validation examples. */
  resetValidation() {
    this.requiredCtrl.reset(null);
    this.requiredMultipleCtrl.reset([]);
    this.manualErrorCtrl.reset('ar');
  }

  usageValidation: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `country = new FormControl<string | null>(null, Validators.required);
countries = new FormControl<string[]>([], (c) => (c.value?.length ? null : { required: true }));
other = new FormControl('ar');

validate() {
  this.country.markAsTouched();
  this.country.updateValueAndValidity();
  // Error manual (p. ej. devuelto por el backend)
  this.other.markAsTouched();
  this.other.setErrors({ notAvailable: true });
}`,
    },
    {
      file: 'app.component.html',
      code: `<shk-select label="País (requerido)" [options]="options" [control]="country" />
<shk-select label="Países" [options]="options" [multiple]="true" [control]="countries" />
<!-- Error manual con setErrors(): mensaje por clave de error -->
<shk-select label="Con error manual" [options]="options" [control]="other"
  [errorMessages]="{ notAvailable: 'Este país no está disponible' }" />`,
    },
  ];

  protected countries = computed(() => {
    void this.translations();
    const labels = this.transloco.translateObject('select.countries') as Record<
      'mx' | 'ar' | 'es' | 'co' | 'cl' | 'pe',
      string
    >;
    return [
      { label: labels.mx, value: 'mx' },
      { label: labels.ar, value: 'ar' },
      { label: labels.es, value: 'es' },
      { label: labels.co, value: 'co' },
      { label: labels.cl, value: 'cl' },
      { label: labels.pe, value: 'pe' },
    ];
  });

  protected fruits = computed(() => {
    void this.translations();
    const labels = this.transloco.translateObject('select.fruits') as Record<
      | 'apple' | 'banana' | 'cherry' | 'peach' | 'strawberry'
      | 'grape' | 'kiwi' | 'lemon' | 'mango' | 'orange',
      string
    >;
    return [
      { label: labels.apple, value: 'apple' },
      { label: labels.banana, value: 'banana' },
      { label: labels.cherry, value: 'cherry' },
      { label: labels.peach, value: 'peach' },
      { label: labels.strawberry, value: 'strawberry' },
      { label: labels.grape, value: 'grape' },
      { label: labels.kiwi, value: 'kiwi' },
      { label: labels.lemon, value: 'lemon' },
      { label: labels.mango, value: 'mango' },
      { label: labels.orange, value: 'orange' },
    ];
  });

  protected manyOptions = computed(() => {
    void this.translations();
    return Array.from({ length: 50 }, (_, i) => ({
      label: this.transloco.translate('select.option', { n: i + 1 }),
      value: `opt-${i + 1}`,
    }));
  });

  usageBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-select label="Selección simple" [options]="countries" placeholder="Elige un país..." />
<shk-select label="Con valor inicial" [options]="countries" [control]="initialCtrl" />
<shk-select label="Deshabilitado" [options]="countries" [disabled]="true" />
<shk-select label="Sin opción vacía" [options]="countries" [showEmptyOption]="false" />`,
    },
  ];

  usageSearch: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-select label="Con búsqueda" [options]="fruits" [isSearchable]="true" placeholder="Busca..." />
<shk-select
  label="Search + paginación"
  [options]="manyOptions"
  [isSearchable]="true"
  [usePagination]="true"
  [itemsPerPage]="5"
  placeholder="Paginado..."
/>`,
    },
  ];

  usageMultiple: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-select label="Selección múltiple" [options]="countries" [multiple]="true" placeholder="Elige varios..." />`,
    },
  ];
}