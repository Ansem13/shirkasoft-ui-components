import { Component } from '@angular/core';
import { TextFieldComponent } from '@shirkasoft/ui-components';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-text-field',
  standalone: true,
  imports: [TextFieldComponent, ReactiveFormsModule, ShowcaseExample],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Text Field</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Campo de texto con multiples modos y validacion.</p>
      </div>

      <showcase-example title="Basico" [snippets]="usageBasic">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-text-field label="Texto" placeholder="Escribe algo..." [control]="$any(form.get('basic'))" />
          <shk-text-field label="Con valor inicial" [control]="$any(form.get('withValue'))" />
          <shk-text-field label="Deshabilitado" [control]="$any(form.get('disabled'))" [disabled]="true" />
          <shk-text-field label="Con placeholder" placeholder="Placeholder personalizado" [control]="$any(form.get('placeholder'))" />
        </div>
      </showcase-example>

      <showcase-example title="Modos especiales" [snippets]="usageModes">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-text-field label="Password" type="password" [control]="$any(form.get('password'))" />
          <shk-text-field label="Textarea" [isTextArea]="true" placeholder="Texto largo..." [control]="$any(form.get('textarea'))" />
          <shk-text-field label="Solo numeros" [numbersOnly]="true" placeholder="123" [control]="$any(form.get('numbers'))" />
          <shk-text-field label="Con decimales" [allowDecimals]="true" placeholder="0.00" [control]="$any(form.get('decimals'))" />
          <shk-text-field label="Formato tarjeta" [formatCard]="true" placeholder="1234-5678-9012-3456" [control]="$any(form.get('card'))" />
          <shk-text-field label="Email (con validacion)" type="email" [control]="$any(form.get('email'))" />
        </div>
      </showcase-example>

      <showcase-example title="Validacion" [snippets]="usageValidation">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-text-field label="Requerido" [control]="$any(form.get('required'))" />
          <shk-text-field label="Longitud minima (5)" [control]="$any(form.get('minlength'))" />
          <shk-text-field label="Con error manual" [control]="$any(form.get('manualError'))" errorMessage="Este campo tiene un error personalizado" />
        </div>
      </showcase-example>
    </div>
  `,
})
export class TextFieldPage {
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
    this.form.get('manualError')?.markAsTouched();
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
<shk-text-field label="Error manual" errorMessage="Mensaje personalizado" [control]="$any(form.get('manualError'))" />`,
    },
  ];
}