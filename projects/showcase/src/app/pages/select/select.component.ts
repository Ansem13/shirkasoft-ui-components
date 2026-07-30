import { Component } from '@angular/core';
import { FormControl } from '@angular/forms';
import { SelectComponent } from '@shirkasoft/ui-components';

@Component({
  selector: 'showcase-select',
  standalone: true,
  imports: [SelectComponent],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Select</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Dropdown con búsqueda, paginación y selección múltiple.</p>
      </div>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Básico</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-select label="Selección simple" [options]="countries" placeholder="Elige un país..." />
          <shk-select label="Con valor inicial" [options]="countries" placeholder="Seleccionar..." [control]="initialCtrl" />
          <shk-select label="Deshabilitado" [options]="countries" [disabled]="true" />
          <shk-select label="Sin opción vacía" [options]="countries" [showEmptyOption]="false" />
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Búsqueda</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-select label="Con búsqueda" [options]="fruits" [isSearchable]="true" placeholder="Busca una fruta..." />
          <shk-select label="Search + paginación" [options]="manyOptions" [isSearchable]="true" [usePagination]="true" [itemsPerPage]="5" placeholder="Paginado..." />
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Múltiple</h3>
        <shk-select label="Selección múltiple" [options]="countries" [multiple]="true" placeholder="Elige varios..." />
      </section>
    </div>
  `,
})
export class SelectPage {
  initialCtrl = new FormControl('mx');

  countries = [
    { label: 'México', value: 'mx' },
    { label: 'Argentina', value: 'ar' },
    { label: 'España', value: 'es' },
    { label: 'Colombia', value: 'co' },
    { label: 'Chile', value: 'cl' },
    { label: 'Perú', value: 'pe' },
  ];

  fruits = [
    { label: 'Manzana', value: 'apple' },
    { label: 'Banana', value: 'banana' },
    { label: 'Cereza', value: 'cherry' },
    { label: 'Durazno', value: 'peach' },
    { label: 'Fresa', value: 'strawberry' },
    { label: 'Uva', value: 'grape' },
    { label: 'Kiwi', value: 'kiwi' },
    { label: 'Limón', value: 'lemon' },
    { label: 'Mango', value: 'mango' },
    { label: 'Naranja', value: 'orange' },
  ];

  manyOptions = Array.from({ length: 50 }, (_, i) => ({
    label: `Opción ${i + 1}`,
    value: `opt-${i + 1}`,
  }));
}