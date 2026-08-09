import { Component, computed, inject } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SelectComponent } from '@shirkasoft/ui-components/select';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-select',
  standalone: true,
  imports: [SelectComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6">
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
    </div>
  `,
})
export class SelectPage {
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  initialCtrl = new FormControl('mx');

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