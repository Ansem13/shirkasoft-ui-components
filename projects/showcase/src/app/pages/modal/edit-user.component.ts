import { Component, inject, DestroyRef, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TextFieldComponent } from '@shirkasoft/ui-components';

@Component({
  selector: 'showcase-edit-user',
  standalone: true,
  imports: [TextFieldComponent, ReactiveFormsModule],
  template: `
    <div [formGroup]="form" class="space-y-4">
      <shk-text-field
        label="Name"
        [control]="form.controls.name"
        placeholder="Enter full name"
        [errorMessages]="{ required: 'Name is required' }"
      />
      <shk-text-field
        label="Email"
        type="email"
        [control]="form.controls.email"
        placeholder="email@example.com"
        [errorMessages]="{ required: 'Email is required', email: 'Invalid email format' }"
      />
    </div>
  `,
})
export class EditUserComponent {
  private destroyRef = inject(DestroyRef);

  submitSuccess = output<void>();
  submitError = output<void>();
  formValid = output<boolean>();

  form = new FormGroup({
    name: new FormControl('Juan Pérez', [Validators.required]),
    email: new FormControl('juan@ejemplo.com', [Validators.required, Validators.email]),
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
