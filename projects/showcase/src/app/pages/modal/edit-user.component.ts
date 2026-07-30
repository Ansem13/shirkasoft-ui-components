import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
  form = new FormGroup({
    name: new FormControl('Juan Pérez', [Validators.required]),
    email: new FormControl('juan@ejemplo.com', [Validators.required, Validators.email]),
  });

  get formValid() { return this.form.statusChanges; }
  get submitSuccess() { return { subscribe: (cb: any) => cb() } as any; }
  get submitError() { return { subscribe: (cb: any) => {} } as any; }

  onSubmit() {}
  handleCancel() {}
}
