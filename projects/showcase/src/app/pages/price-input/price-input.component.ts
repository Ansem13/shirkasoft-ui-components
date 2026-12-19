import { Component, signal } from '@angular/core';
import { FormField, form, min, required } from '@angular/forms/signals';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { PriceInputComponent } from '@shirkasoft/ui-components/price-input';
import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-price-input',
  standalone: true,
  imports: [
    PriceInputComponent,
    FormField,
    ShowcaseExample,
    TranslocoModule,
    ReactiveFormsModule, // para usar FormControl en el template
  ],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">
          Price Input
        </h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'priceInput.desc' | transloco }}</p>
      </div>

      <!-- 1. Ejemplo básico con two-way binding (value e isPercentage) -->
      <showcase-example [title]="'priceInput.basic' | transloco" [snippets]="usageBasic">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input
            [label]="'priceInput.price' | transloco"
            [(value)]="price"
            [decimals]="2"
            inputId="price"
          />
          <shk-price-input
            [label]="'priceInput.discount' | transloco"
            [(value)]="discount"
            [(isPercentage)]="isPercent"
            [decimals]="0"
            inputId="discount"
          />
        </div>
        <div class="flex gap-4 text-sm _shk-text-surface-400 mt-2">
          <div>
            Precio: <strong class="_shk-text-primary">\${{ price }}</strong>
          </div>
          <div>
            Descuento:
            <strong class="_shk-text-primary">{{ discount }}{{ isPercent ? '%' : '$' }}</strong>
          </div>
        </div>
      </showcase-example>

      <!-- 2. Con FormControl (reactive) -->
      <showcase-example [title]="'Con FormControl (reactive)'" [snippets]="usageReactive">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input
            [control]="priceControl"
            [label]="'Precio (control reactivo)'"
            [currency]="'€'"
            [decimals]="3"
            inputId="reactivePrice"
          />
          <shk-price-input
            [control]="percentControl"
            [label]="'Porcentaje'"
            [(isPercentage)]="percentIsPercent"
            [decimals]="2"
            inputId="reactivePercent"
          />
        </div>
        <div class="flex gap-4 text-sm _shk-text-surface-400 mt-2">
          <div>
            Valor control precio: <strong>{{ priceControl.value }}</strong>
          </div>
          <div>
            Valor control porcentaje: <strong>{{ percentControl.value }}%</strong>
          </div>
          <button
            (click)="priceControl.setValue(123.45)"
            class="px-2 py-1 text-xs _shk-bg-primary text-white rounded"
          >
            Set 123.45
          </button>
        </div>
      </showcase-example>

      <!-- 3. Validación y mínimo -->
      <showcase-example [title]="'priceInput.validation' | transloco" [snippets]="usageValidation">
        <p class="text-xs _shk-text-surface-400 mb-3">{{ 'priceInput.validationDesc' | transloco }}</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <shk-price-input
            [label]="'priceInput.required' | transloco"
            [(value)]="requiredVal"
            [required]="true"
            [showError]="requiredError"
            [errorMessage]="'priceInput.thisFieldRequired' | transloco"
            inputId="required"
          />
          <shk-price-input
            [label]="'priceInput.greaterThanZero' | transloco"
            [control]="positiveCtrl"
            [errorMessage]="'priceInput.greaterThanZeroMsg' | transloco"
            inputId="positivectrl"
          />
          <shk-price-input
            [label]="'priceInput.withMinimum' | transloco"
            [(value)]="minVal"
            [min]="10"
            inputId="minprice"
          />
        </div>
        <div class="flex gap-2 mt-4">
          <button type="button" (click)="validate()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">{{ 'priceInput.validate' | transloco }}</button>
        </div>
      </showcase-example>

      <!-- 4. Prevenir negativos y personalizar moneda -->
      <showcase-example
        [title]="'Prevenir negativos y moneda personalizada'"
        [snippets]="usagePreventNegative"
      >
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input
            [label]="'Sin negativos'"
            [(value)]="positiveVal"
            [preventNegative]="true"
            [currency]="'£'"
            [decimals]="2"
            inputId="positive"
          />
          <shk-price-input
            [label]="'Con mínimo 0 (equivale a prevenir negativos)'"
            [(value)]="minZeroVal"
            [min]="0"
            [currency]="'€'"
            inputId="minzero"
          />
        </div>
      </showcase-example>

      <!-- 5. Deshabilitado -->
      <showcase-example [title]="'priceInput.disabled' | transloco" [snippets]="usageDisabled">
        <shk-price-input
          [label]="'priceInput.fixedPrice' | transloco"
          [(value)]="fixedPrice"
          [disabled]="true"
          inputId="fixed"
        />
      </showcase-example>
      <showcase-example [title]="'priceInput.signalForms' | transloco" [snippets]="usageSignalForms">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-price-input [formField]="signalForm.price" [label]="'priceInput.signalLabel' | transloco" />
          <shk-price-input [formField]="signalForm.priceEmpty" [label]="'priceInput.signalEmptyLabel' | transloco" />
          <div class="text-sm _shk-text-surface-400 self-center md:col-span-2">
            {{ 'priceInput.value' | transloco }}
            <code class="_shk-text-primary">{{ signalModel().price }}</code> /
            <code class="_shk-text-primary">{{ signalModel().priceEmpty || '—' }}</code>
            <div class="text-xs">{{ 'priceInput.signalHint' | transloco }}</div>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
})
export class PriceInputPage {
  /** Signal Forms model and form tree, with real validation. */
  signalModel = signal({ price: 49.99, priceEmpty: null });
  signalForm = form(this.signalModel, (p) => {
    required(p.price);
    min(p.price, 0);
    required(p.priceEmpty);
    min(p.priceEmpty, 0);
  });

  usageSignalForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { form, min, required } from '@angular/forms/signals';

signalModel = signal({ price: 49.99, priceEmpty: null });
signalForm = form(this.signalModel, (p) => {
  required(p.price);
  min(p.price, 0);
  required(p.priceEmpty);
  min(p.priceEmpty, 0);
});`,
    },
    {
      file: 'app.component.html',
      code: `<shk-price-input [formField]="signalForm.price" label="Precio" />
<shk-price-input [formField]="signalForm.priceEmpty" label="Precio (vacío)" />`,
    },
  ];

  // Ejemplo básico
  price = 99.99;
  discount = 15;
  isPercent = true;

  // Reactive
  priceControl = new FormControl<number | null>(42.5);
  percentControl = new FormControl<number | null>(12);
  percentIsPercent = true; // se pasa como two-way, aunque el control no la usa, se usa para el toggle

  // Validación
  requiredVal: number | null = null;
  requiredError = false;
  positiveCtrl = new FormControl<number | null>(0, Validators.min(0.01));

  /** Shows the errors of the validation examples. */
  validate() {
    // Without a control the error is driven by the parent with [showError].
    this.requiredError = this.requiredVal === null;
    // With a control the red border follows its validity once touched.
    this.positiveCtrl.markAsTouched();
    this.positiveCtrl.updateValueAndValidity();
  }
  minVal = 25;

  // Prevenir negativos
  positiveVal = 10;
  minZeroVal = 5;

  // Deshabilitado
  fixedPrice = 499;

  // Snippets
  usageBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `price = 99.99;
        isPercent = true;
        discount = 15;`,
    },
    {
      file: 'app.component.html',
      code: `<shk-price-input label="Precio" [(value)]="price" [decimals]="2" inputId="price" />
        <shk-price-input label="Descuento" [(value)]="discount" [(isPercentage)]="isPercent" [decimals]="0" inputId="discount" />`,
    },
  ];

  usageReactive: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `priceControl = new FormControl<number | null>(42.5);
        percentControl = new FormControl<number | null>(12);
        percentIsPercent = true;`,
    },
    {
      file: 'app.component.html',
      code: `<shk-price-input [control]="priceControl" label="Precio (control reactivo)" currency="€" [decimals]="3" inputId="reactivePrice" />
      <shk-price-input [control]="percentControl" label="Porcentaje" [(isPercentage)]="percentIsPercent" [decimals]="2" inputId="reactivePercent" />`,
    },
  ];

  usageValidation: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<!-- Sin control: el error lo decide el padre con [showError] -->
<shk-price-input
  label="Requerido"
  [(value)]="requiredVal"
  [required]="true"
  [showError]="requiredError"
  errorMessage="Este campo es requerido"
  inputId="required"
/>
<!-- Con control: el borde rojo sigue la validez del FormControl al tocarlo -->
<shk-price-input
  label="Mayor que 0"
  [control]="positiveCtrl"
  errorMessage="El monto debe ser mayor que 0"
  inputId="positivectrl"
/>
<shk-price-input label="Con mínimo" [(value)]="minVal" [min]="10" inputId="minprice" />`,
    },
    {
      file: 'app.component.ts',
      code: `requiredVal: number | null = null;
requiredError = false;
positiveCtrl = new FormControl<number | null>(0, Validators.min(0.01));

validate() {
  this.requiredError = this.requiredVal === null;
  this.positiveCtrl.markAsTouched();
  this.positiveCtrl.updateValueAndValidity();
}`,
    },
  ];

  usagePreventNegative: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-price-input
        label="Sin negativos"
        [(value)]="positiveVal"
        [preventNegative]="true"
        currency="£"
        [decimals]="2"
        inputId="positive"
      />
      <shk-price-input
        label="Con mínimo 0"
        [(value)]="minZeroVal"
        [min]="0"
        currency="€"
        inputId="minzero"
      />`,
    },
  ];

  usageDisabled: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-price-input label="Precio fijo" [(value)]="fixedPrice" [disabled]="true" inputId="fixed" />`,
    },
  ];
}
