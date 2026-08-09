import { Component, input } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TextFieldComponent } from '@shirkasoft/ui-components/text-field';


import { TranslocoModule } from '@jsverse/transloco';

@Component({
  selector: 'showcase-fixture',
  standalone: true,
  imports: [TextFieldComponent, ReactiveFormsModule, TranslocoModule],
  template: `
    <div class="space-y-4">
      <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)]">{{ message() }}</p>

      @if (hasForm()) {
        <div [formGroup]="form" class="space-y-3">
          <shk-text-field [label]="'modalPage.fixtureName' | transloco" [formGroup]="form" controlName="name" [placeholder]="'modalPage.fixtureYourName' | transloco" />
          <shk-text-field [label]="'modalPage.fixtureEmail' | transloco" type="email" [formGroup]="form" controlName="email" [placeholder]="'modalPage.fixtureEmailPlaceholder' | transloco" />
        </div>
      }
    </div>
  `,
})
export class ComponentFixture {
  message = input<string>('');
  hasForm = input<boolean>(false);

  form = new FormGroup({
    name: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
  });

  get formValid() { return this.form.statusChanges; }
  get submitSuccess() { return { subscribe: (cb: any) => {} }; }
  get submitError() { return { subscribe: (cb: any) => {} }; }

  onSubmit() {}
  handleCancel() {}
}