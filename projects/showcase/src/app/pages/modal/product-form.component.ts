import { Component, signal, inject, computed, DestroyRef, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { PriceInputComponent } from '@shirkasoft/ui-components/price-input';

import { SelectComponent } from '@shirkasoft/ui-components/select';

import { TextFieldComponent } from '@shirkasoft/ui-components/text-field';

import { ToggleComponent } from '@shirkasoft/ui-components/toggle';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';

@Component({
  selector: 'showcase-product-form',
  standalone: true,
  imports: [TextFieldComponent, ToggleComponent, SelectComponent, PriceInputComponent, ReactiveFormsModule, TranslocoModule],
  template: `
    <div [formGroup]="form" class="space-y-4">
      <shk-text-field
        [label]="'modalPage.productName' | transloco"
        [control]="form.controls.name"
        [placeholder]="'modalPage.enterProductName' | transloco"
        [errorMessages]="{ required: 'modalPage.nameRequired' | transloco }"
      />
      <shk-text-field
        [label]="'modalPage.description' | transloco"
        [isTextArea]="true"
        textAreaHeight="h-24"
        [control]="form.controls.description"
        [placeholder]="'modalPage.enterProductDescription' | transloco"
      />
      <shk-price-input
        [label]="'priceInput.price' | transloco"
        [(value)]="price"
        [(isPercentage)]="isPercentage"
        [min]="0"
      />
      <shk-select
        [label]="'modalPage.category' | transloco"
        [options]="categories()"
        [control]="form.controls.category"
        [showEmptyOption]="false"
      />
      <shk-toggle
        [label]="'modalPage.active' | transloco"
        mode="toggle"
        [formControl]="form.controls.active"
      />
    </div>
  `,
})
export class ProductFormComponent {
  private destroyRef = inject(DestroyRef);
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  submitSuccess = output<void>();
  submitError = output<void>();
  formValid = output<boolean>();

  price = signal(149.99);
  isPercentage = signal(false);

  protected categories = computed(() => {
    void this.translations();
    const labels = this.transloco.translateObject('modalPage.categories') as Record<
      'electronics' | 'clothing' | 'food' | 'furniture' | 'software',
      string
    >;
    return [
      { label: labels.electronics, value: 'electronics' },
      { label: labels.clothing, value: 'clothing' },
      { label: labels.food, value: 'food' },
      { label: labels.furniture, value: 'furniture' },
      { label: labels.software, value: 'software' },
    ];
  });

  form = new FormGroup({
    name: new FormControl('Wireless Headphones', [Validators.required]),
    description: new FormControl('High-quality wireless headphones with noise cancellation, 30-hour battery life, and comfortable over-ear design.'),
    category: new FormControl('electronics', [Validators.required]),
    active: new FormControl(true),
  });

  constructor() {
    this.form.statusChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
      this.formValid.emit(this.form.valid);
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    setTimeout(() => {
      this.submitSuccess.emit();
    }, 500);
  }

  handleCancel() {}
}
