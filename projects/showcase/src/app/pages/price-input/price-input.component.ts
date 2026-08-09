import { Component } from '@angular/core';
import { PriceInputComponent } from '@shirkasoft/ui-components/price-input';


import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-price-input',
  standalone: true,
  imports: [PriceInputComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Price Input</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'priceInput.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'priceInput.basic' | transloco" [snippets]="usageBasic">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input [label]="'priceInput.price' | transloco" [(value)]="price" inputId="price" />
          <shk-price-input [label]="'priceInput.discount' | transloco" [(value)]="discount" [(isPercentage)]="isPercent" inputId="discount" />
        </div>
      </showcase-example>

      <showcase-example [title]="'priceInput.validation' | transloco" [snippets]="usageValidation">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input [label]="'priceInput.required' | transloco" [(value)]="requiredVal" [required]="true" [showError]="requiredError" [errorMessage]="'priceInput.thisFieldRequired' | transloco" inputId="required" />
          <shk-price-input [label]="'priceInput.withMinimum' | transloco" [(value)]="minVal" [min]="10" inputId="minprice" />
        </div>
      </showcase-example>

      <showcase-example [title]="'priceInput.disabled' | transloco" [snippets]="usageDisabled">
        <shk-price-input [label]="'priceInput.fixedPrice' | transloco" [(value)]="fixedPrice" [disabled]="true" inputId="fixed" />
      </showcase-example>

      <div class="flex gap-4 text-sm _shk-text-surface-400">
        <div>{{ 'priceInput.price' | transloco }}: <strong class="_shk-text-primary">\${{ price }}</strong></div>
        <div>{{ 'priceInput.discount' | transloco }}: <strong class="_shk-text-primary">{{ discount }}{{ isPercent ? '%' : '$' }}</strong></div>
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

  usageBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `price = 99.99;
isPercent = false;`,
    },
    {
      file: 'app.component.html',
      code: `<shk-price-input label="Precio" [(value)]="price" inputId="price" />
<shk-price-input label="Descuento" [(value)]="discount" [(isPercentage)]="isPercent" inputId="discount" />`,
    },
  ];

  usageValidation: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-price-input
  label="Requerido"
  [(value)]="requiredVal"
  [required]="true"
  [showError]="hasError"
  errorMessage="Este campo es requerido"
  inputId="required"
/>
<shk-price-input label="Con mínimo" [(value)]="minVal" [min]="10" inputId="minprice" />`,
    },
  ];

  usageDisabled: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-price-input label="Precio fijo" [(value)]="fixedPrice" [disabled]="true" inputId="fixed" />`,
    },
  ];
}