import { Component, signal } from '@angular/core';
import { FormField, email, form, minLength, required } from '@angular/forms/signals';
import { TextFieldComponent } from '@shirkasoft/ui-components/text-field';


import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-text-field',
  standalone: true,
  imports: [TextFieldComponent, ReactiveFormsModule, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Text Field</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'textField.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'textField.basic' | transloco" [snippets]="usageBasic">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-text-field [label]="'textField.text' | transloco" [placeholder]="'textField.writeSomething' | transloco" [control]="$any(form.get('basic'))" />
          <shk-text-field [label]="'textField.withInitialValue' | transloco" [control]="$any(form.get('withValue'))" />
          <shk-text-field [label]="'textField.disabled' | transloco" [control]="$any(form.get('disabled'))" [disabled]="true" />
          <shk-text-field [label]="'textField.withPlaceholder' | transloco" [placeholder]="'textField.customPlaceholder' | transloco" [control]="$any(form.get('placeholder'))" />
        </div>
      </showcase-example>

      <showcase-example [title]="'textField.modes' | transloco" [snippets]="usageModes">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-text-field [label]="'textField.password' | transloco" type="password" [control]="$any(form.get('password'))" />
          <shk-text-field [label]="'textField.textarea' | transloco" [isTextArea]="true" [placeholder]="'textField.longText' | transloco" [control]="$any(form.get('textarea'))" />
          <shk-text-field [label]="'textField.numbersOnly' | transloco" [numbersOnly]="true" placeholder="123" [control]="$any(form.get('numbers'))" />
          <shk-text-field [label]="'textField.withDecimals' | transloco" [allowDecimals]="true" placeholder="0.00" [control]="$any(form.get('decimals'))" />
          <shk-text-field [label]="'textField.cardFormat' | transloco" [formatCard]="true" placeholder="1234-5678-9012-3456" [control]="$any(form.get('card'))" />
          <shk-text-field [label]="'textField.email' | transloco" type="email" [control]="$any(form.get('email'))" />
        </div>
      </showcase-example>

      <showcase-example [title]="'textField.validation' | transloco" [snippets]="usageValidation">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-text-field [label]="'textField.required' | transloco" [control]="$any(form.get('required'))" />
          <shk-text-field [label]="'textField.minLength' | transloco" [control]="$any(form.get('minlength'))" />
          <shk-text-field [label]="'textField.manualError' | transloco" [control]="$any(form.get('manualError'))" [errorMessage]="'textField.manualErrorMsg' | transloco" />
        </div>
      </showcase-example>
      <showcase-example [title]="'textField.signalForms' | transloco" [snippets]="usageSignalForms">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-text-field [formField]="signalForm.name" [label]="'textField.signalLabel' | transloco" />
          <shk-text-field [formField]="signalForm.email" type="email" [label]="'textField.signalEmailLabel' | transloco" />
          <div class="text-sm _shk-text-surface-400 self-center md:col-span-2">
            {{ 'textField.value' | transloco }}
            <code class="_shk-text-primary">{{ signalModel().name }}</code> /
            <code class="_shk-text-primary">{{ signalModel().email || '—' }}</code>
            <div class="text-xs">{{ 'textField.signalHint' | transloco }}</div>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
})
export class TextFieldPage {
  /** Signal Forms model and form tree, with real validation. */
  signalModel = signal({ name: 'Ada Lovelace', email: 'ada@lovelace.com' });
  signalForm = form(this.signalModel, (p) => {
    required(p.name);
    minLength(p.name, 5);
    required(p.email);
    email(p.email);
  });

  usageSignalForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { email, form, minLength, required } from '@angular/forms/signals';

signalModel = signal({ name: 'Ada Lovelace', email: 'ada@lovelace.com' });
signalForm = form(this.signalModel, (p) => {
  required(p.name);
  minLength(p.name, 5);
  required(p.email);
  email(p.email);
});`,
    },
    {
      file: 'app.component.html',
      code: `<shk-text-field [formField]="signalForm.name" label="Nombre" />
<shk-text-field [formField]="signalForm.email" type="email" label="Email" />`,
    },
  ];

  form = new FormGroup({
    basic: new FormControl(''),
    withValue: new FormControl('Valor inicial'),
    disabled: new FormControl({ value: 'No editable', disabled: true }),
    placeholder: new FormControl(''),
    password: new FormControl(''),
    textarea: new FormControl(''),
    numbers: new FormControl(''),
    decimals: new FormControl(''),
    card: new FormControl(''),
    email: new FormControl('', [Validators.email]),
    required: new FormControl('', [Validators.required]),
    minlength: new FormControl('', [Validators.minLength(5)]),
    manualError: new FormControl('error value'),
  });

  constructor() {
    // Manual error (e.g. returned by the backend): the control must be invalid
    // for the red border and the custom message to show.
    const manual = this.form.get('manualError');
    manual?.markAsTouched();
    manual?.setErrors({ manual: true });
  }

  usageBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-text-field label="Texto" placeholder="Escribe algo..." [control]="ctrl1" />
<shk-text-field label="Con valor inicial" [control]="ctrl2" />
<shk-text-field label="Deshabilitado" [control]="ctrl3" [disabled]="true" />`,
    },
  ];

  usageModes: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-text-field label="Password" type="password" [control]="ctrl" />
<shk-text-field label="Notas" [isTextArea]="true" [control]="ctrl" />
<shk-text-field label="Solo numeros" [numbersOnly]="true" [control]="ctrl" />
<shk-text-field label="Con decimales" [allowDecimals]="true" [control]="ctrl" />
<shk-text-field label="Formato tarjeta" [formatCard]="true" [control]="ctrl" />`,
    },
  ];

  usageValidation: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `form = new FormGroup({
  required: new FormControl('', [Validators.required]),
  minlength: new FormControl('', [Validators.minLength(5)]),
  email: new FormControl('', [Validators.email]),
});`,
    },
    {
      file: 'app.component.html',
      code: `<shk-text-field label="Requerido" [control]="$any(form.get('required'))" />
<shk-text-field label="Longitud minima" [control]="$any(form.get('minlength'))" />
<!-- El control debe ser inválido: form.get('manualError')?.setErrors({ manual: true }) -->
<shk-text-field label="Error manual" errorMessage="Mensaje personalizado" [control]="$any(form.get('manualError'))" />`,
    },
  ];
}