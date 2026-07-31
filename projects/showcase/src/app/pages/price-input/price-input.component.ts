import { Component } from '@angular/core';
import { PriceInputComponent } from '@shirkasoft/ui-components';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-price-input',
  standalone: true,
  imports: [PriceInputComponent, ShowcaseUsage],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Price Input</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Input de precio con toggle entre moneda y porcentaje.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Básico</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input label="Precio" [(value)]="price" inputId="price" />
          <shk-price-input label="Descuento" [(value)]="discount" [(isPercentage)]="isPercent" inputId="discount" />
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Con validación</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input label="Requerido" [(value)]="requiredVal" [required]="true" [showError]="requiredError" errorMessage="Este campo es requerido" inputId="required" />
          <shk-price-input label="Con mínimo" [(value)]="minVal" [min]="10" inputId="minprice" />
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Deshabilitado</h3>
        <shk-price-input label="Precio fijo" [(value)]="fixedPrice" [disabled]="true" inputId="fixed" />
      </section>

      <div class="flex gap-4 text-sm _shk-text-surface-400">
        <div>Precio: <strong class="_shk-text-primary">\${{ price }}</strong></div>
        <div>Descuento: <strong class="_shk-text-primary">{{ discount }}{{ isPercent ? '%' : '$' }}</strong></div>
      </div>
    </div>
  `,
})
export class PriceInputPage {
  price = 99.99;
  discount = 15;
  isPercent = true;
  requiredVal = 0;
  requiredError = false;
  minVal = 25;
  fixedPrice = 499;

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { PriceInputComponent } from 'shirkasoft-ui-components';

@Component({
  // ...
  imports: [PriceInputComponent],
})
export class AppComponent {
  price = 99.99;
  isPercent = false;
}`,
    },
    {
      file: 'app.component.html',
      code: `<shk-price-input
  label="Precio"
  inputId="price"
  [(value)]="price"
  [(isPercentage)]="isPercent"
  [min]="0"
  [max]="10000"
  [required]="true"
  [showError]="hasError"
  errorMessage="Valor inválido"
/>`,
    },
  ];
}