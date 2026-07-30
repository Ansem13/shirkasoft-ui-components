import { Component, signal, inject, DestroyRef, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TextFieldComponent, ToggleComponent, SelectComponent, PriceInputComponent } from '@shirkasoft/ui-components';

@Component({
  selector: 'showcase-product-form',
  standalone: true,
  imports: [TextFieldComponent, ToggleComponent, SelectComponent, PriceInputComponent, ReactiveFormsModule],
  template: `
    <div [formGroup]="form" class="space-y-4">
      <shk-text-field
        label="Product name"
        [control]="form.controls.name"
        placeholder="Enter product name"
        [errorMessages]="{ required: 'Name is required' }"
      />
      <shk-text-field
        label="Description"
        [isTextArea]="true"
        textAreaHeight="h-24"
        [control]="form.controls.description"
        placeholder="Enter product description"
      />
      <shk-price-input
        label="Price"
        [(value)]="price"
        [(isPercentage)]="isPercentage"
        [min]="0"
      />
      <shk-select
        label="Category"
        [options]="categories"
        [control]="form.controls.category"
        [showEmptyOption]="false"
      />
      <shk-toggle
        label="Active"
        mode="toggle"
        [formControl]="form.controls.active"
      />
    </div>
  `,
})
export class ProductFormComponent {
  private destroyRef = inject(DestroyRef);

  submitSuccess = output<void>();
  submitError = output<void>();
  formValid = output<boolean>();

  price = signal(149.99);
  isPercentage = signal(false);

  categories = [
    { label: 'Electronics', value: 'electronics' },
    { label: 'Clothing', value: 'clothing' },
    { label: 'Food & Drinks', value: 'food' },
    { label: 'Furniture', value: 'furniture' },
    { label: 'Software', value: 'software' },
  ];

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
