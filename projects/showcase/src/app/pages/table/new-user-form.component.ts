import { Component, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TextFieldComponent } from '@shirkasoft/ui-components/text-field';
import { SelectComponent } from '@shirkasoft/ui-components/select';
import { TranslocoModule } from '@jsverse/transloco';

/**
 * Demo form opened in a modal from the table page. Fields are intentionally
 * optional: the table flags the rows saved with missing data.
 */
@Component({
  selector: 'showcase-new-user-form',
  standalone: true,
  imports: [TextFieldComponent, SelectComponent, ReactiveFormsModule, TranslocoModule],
  template: `
    <div [formGroup]="form" class="space-y-4">
      <shk-text-field [label]="'tablePage.name' | transloco" [control]="form.controls.name" />
      <shk-text-field label="Email" [control]="form.controls.email" />
      <shk-text-field [label]="'tablePage.phone' | transloco" [control]="form.controls.phone" />
      <shk-select
        [label]="'tablePage.role' | transloco"
        [options]="roles"
        [control]="form.controls.role"
      />
      <p class="text-xs _shk-text-surface-500">{{ 'tablePage.newUserHint' | transloco }}</p>
    </div>
  `,
})
export class NewUserFormComponent {
  /** The modal hands the emitted value to `onAccept` (here: the form value). */
  submitSuccess = output<any>();
  submitError = output<void>();
  formValid = output<boolean>();

  roles = [
    { label: 'Admin', value: 'Admin' },
    { label: 'Editor', value: 'Editor' },
    { label: 'Viewer', value: 'Viewer' },
  ];

  form = new FormGroup({
    name: new FormControl(''),
    email: new FormControl(''),
    phone: new FormControl(''),
    role: new FormControl<string | null>(null),
  });

  onSubmit() {
    this.submitSuccess.emit(this.form.getRawValue());
  }
}
