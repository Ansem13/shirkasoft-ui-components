import { CommonModule } from '@angular/common';
import {
  Component,
  input,
  model,
  forwardRef,
  signal,
  computed,
  effect,
  viewChild,
  ElementRef,
  ChangeDetectionStrategy,
  DestroyRef,
  inject,
  output,
  ChangeDetectorRef,
  untracked,
  afterNextRender,
  Injector,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormGroup,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { merge, Subscription } from 'rxjs';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';
import { TranslocoService } from '@jsverse/transloco';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import {
  ShkIconDirective,
  LucideEye,
} from 'shirkasoft-ui-components/icons';
import {
  errorMessagesFromMap,
  getIcon as getIconFromCentral,
  signalErrorsToMap,
} from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

let nextTextFieldId = 0;

/**
 * Text input (or textarea) that implements ControlValueAccessor with built-in
 * validation messages, card/number formatting, password reveal and search mode.
 */
@Component({
  selector: 'shk-text-field',
  imports: [CommonModule, ReactiveFormsModule, ShkIconDirective],
  templateUrl: './text-field.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .shk-text-field {
        position: relative;
        margin-bottom: 1rem;
      }
      .shk-text-field-label {
        display: block;
        margin-bottom: 0.25rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-text-field-required {
        margin-left: 0.25rem;
        font-weight: 700;
        color: var(--shk-required-color);
      }
      .shk-text-field-control-wrap {
        position: relative;
      }
      .shk-text-field-row {
        display: flex;
      }
      .shk-text-field-input {
        display: block;
        width: 100%;
        padding: 0.5rem 0.75rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-700);
        background-color: var(--shk-surface-50);
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.5rem;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease,
          background-color 0.15s ease;
      }
      .shk-text-field-input::placeholder {
        color: var(--shk-surface-400);
      }
      .shk-text-field-input:focus {
        outline: none;
        background-color: var(--shk-surface-50);
      }
      .shk-text-field-input:disabled {
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-400);
        cursor: not-allowed;
      }
      .shk-text-field-input-error {
        border-color: var(--shk-error-500);
      }
      .shk-text-field-input-valid {
        border-color: #22c55e;
      }
      .shk-text-field-input-prefix {
        padding-left: 2.25rem;
      }
      .shk-text-field-input-password {
        padding-right: 2.5rem;
      }
      .shk-text-field-textarea {
        height: 7rem;
        resize: vertical;
      }
      .shk-text-field-search-input {
        border-radius: 0.5rem 0 0 0.5rem;
        cursor: pointer;
      }
      .shk-text-field-search-disabled {
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-400);
        cursor: not-allowed;
      }
      .shk-text-field-search-btn {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        padding-left: 0.75rem;
        padding-right: 0.75rem;
        color: #fff;
        background-color: var(--shk-primary-600);
        border: 1px solid var(--shk-primary-600);
        border-radius: 0 0.5rem 0.5rem 0;
        transition:
          background-color 0.2s ease,
          border-color 0.2s ease;
      }
      .shk-text-field-search-btn:hover:not(:disabled) {
        background-color: var(--shk-primary-700);
      }
      .shk-text-field-search-btn:disabled {
        cursor: not-allowed;
        background-color: var(--shk-surface-300);
        border-color: var(--shk-surface-300);
      }
      .shk-text-field-search-icon {
        width: 1rem;
        height: 1rem;
      }
      .shk-text-field-prefix-icon {
        position: absolute;
        left: 0.75rem;
        top: 50%;
        transform: translateY(-50%);
        pointer-events: none;
        color: var(--shk-surface-400);
      }
      .shk-text-field-prefix-icon svg {
        width: 1rem;
        height: 1rem;
      }
      .shk-text-field-password-toggle {
        position: absolute;
        right: 0.375rem;
        top: 50%;
        transform: translateY(-50%);
        display: grid;
        place-items: center;
        width: 2rem;
        height: 2rem;
        border-radius: 0.375rem;
        color: var(--shk-surface-400);
      }
      .shk-text-field-password-toggle:hover {
        color: var(--shk-surface-600);
      }
      .shk-text-field-password-toggle:focus {
        outline: none;
      }
      .shk-text-field-password-toggle:focus-visible {
        box-shadow: 0 0 0 2px var(--shk-primary-500);
      }
      .shk-text-field-password-toggle svg {
        width: 1rem;
        height: 1rem;
      }
      .shk-text-field-errors {
        margin-top: 0.25rem;
        max-height: 5rem;
        overflow-y: auto;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-error-500);
        scrollbar-width: thin;
        scrollbar-color: var(--shk-scrollbar-thumb) transparent;
      }
      .shk-text-field-errors::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }
      .shk-text-field-errors::-webkit-scrollbar-thumb {
        background: var(--shk-scrollbar-thumb);
        border-radius: 9999px;
        border: 2px solid transparent;
        background-clip: content-box;
      }
      .shk-text-field-error-list {
        margin: 0;
        padding-left: 1rem;
        list-style: disc;
      }
      .shk-text-field-error-list > li + li {
        margin-top: 0.25rem;
      }
      :host-context(.dark) .shk-text-field-input:focus {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-text-field-input:disabled {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-400);
      }
      :host-context(.dark) .shk-text-field-search-input.shk-text-field-search-disabled {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-text-field-search-btn:disabled {
        background-color: var(--shk-surface-200);
        border-color: var(--shk-surface-200);
      }
    `,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => TextFieldComponent),
      multi: true,
    },
  ],
})
export class TextFieldComponent implements ControlValueAccessor, FormValueControl<any> {
  private cdr = inject(ChangeDetectorRef);

  /** id attribute applied to the native input. Generated when empty, so the label is always linked. */
  id = input<string>('');
  /** Accessible name when there is no visible label (e.g. a field in a table row). */
  ariaLabel = input<string>('');
  private readonly autoId = `shk-text-field-${nextTextFieldId++}`;
  /** id of the native input: the given one or a generated one. */
  protected readonly inputId = computed(() => this.id() || this.autoId);
  /** Formats the value as a credit card number (XXXX-XXXX-XXXX-XXXX). */
  formatCard = input<boolean>(false);
  /** Blocks the minus sign from being typed. */
  preventNegative = input<boolean>(false);
  /** Label rendered above the field. */
  label = input<string>('');
  /** Marca el campo como requerido. Se puede pasar a mano o se auto-detecta del validador del control vinculado. */
  required = input<boolean>(false);

  /** `true` cuando el campo es requerido, ya sea por el input o por el validador del FormControl vinculado. */
  readonly isRequired = computed(() => this.required() || this.hasRequiredValidator());

  /** Detecta si el control vinculado tiene el validador `Validators.required`. */
  private hasRequiredValidator(): boolean {
    const ctrl = this.actualControl();
    if (!ctrl || !ctrl.validator) return false;
    const errors = ctrl.validator(new FormControl(''));
    return !!errors && 'required' in errors;
  }
  /** Native input type ('text', 'password', 'number', etc.). */
  type = input<string>('text');
  /** Allows digits only, stripping any other character. */
  numbersOnly = input<boolean>(false);
  /** When true, allows decimals and normalizes ',' to '.'. */
  allowDecimals = input<boolean>(false);
  /** Maximum number of characters the user can type. */
  maxLength = input<number | undefined>(undefined);
  /** Placeholder text of the native input. */
  placeholder = input<string>('');
  /** Custom messages keyed by validation error name. */
  errorMessages = input<{ [key: string]: string }>({});
  /** Parent reactive form used to resolve the control by label. */
  formGroup = input<FormGroup | undefined>(undefined);
  /** Reactive control bound directly to this field. */
  control = input<FormControl | undefined>(undefined);
  /** Disables the field. */
  disabled = input<boolean>(false);
  /** Errors bound automatically by the Signal Forms `[formField]` directive. */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Invalid status bound automatically by `[formField]`. */
  invalid = input<boolean>(false);
  /** Touched status bound automatically by `[formField]`. */
  touched = input<boolean>(false);
  /** Dirty status bound automatically by `[formField]`. */
  dirty = input<boolean>(false);
  /** Custom error message shown regardless of validation errors. */
  errorMessage = input<string>('');
  /** Renders a textarea instead of an input. */
  isTextArea = input<boolean>(false);
  /** Extra classes applied when `isTextArea` is true (the base height is 7rem). */
  textAreaHeight = input<string>('');
  /**
   * Textarea only: grows with its content, from the `textAreaHeight` size up
   * to `textAreaMaxHeight`, and can also be resized by hand (vertically).
   */
  autoResize = input<boolean>(true);
  /** Textarea only: maximum height in px reached by `autoResize`; past it, it scrolls. */
  textAreaMaxHeight = input<number>(320);
  /** Renders the field as a read-only search trigger. */
  searchMode = input<boolean>(false);
  /** Value shown when `searchMode` is enabled. */
  displayValue = input<string>('');
  /** Native autocomplete attribute. */
  autocomplete = input<string>('');
  /**
   * Icon drawn inside the field, before the text (registered name or
   * `IconNode` data), e.g. `'mail'` for an email or `'key-round'` for a password.
   */
  prefixIcon = input<string | any>(null);
  /** Read-only: the value can be selected and copied but not edited. */
  readonly = input<boolean>(false);
  /** Emitted when the search button is clicked (search mode). */
  searchButtonClick = output<void>();
  /** Emitted on blur so Signal Forms can mark the field as touched. */
  touch = output<void>();
  protected readonly getIcon = (name: any) => getIconFromCentral(name, LucideEye);

  /** Reference to the native input element. */
  inputElement = viewChild<ElementRef<HTMLInputElement>>('input');
  /** Reference to the native textarea element. */
  textareaElement = viewChild<ElementRef<HTMLTextAreaElement>>('textarea');

  /** Field value. Two-way bindable and used by Signal Forms `[formField]`. */
  value = model<any>('');
  /** Internal alias kept for the existing implementation. */
  private get _value() {
    return this.value;
  }
  /** Reactive disabled state from the form control. */
  private _disabledState = signal<boolean>(false);
  /** Whether the password is currently revealed. */
  showPassword = signal<boolean>(false);
  private readonly labels = inject(ShkLabels);
  /** Accessible name of the show/hide password button. */
  protected readonly passwordToggleLabel = computed(() =>
    this.showPassword()
      ? this.labels.get('ui.textField.hidePassword', 'Hide password')
      : this.labels.get('ui.textField.showPassword', 'Show password'),
  );
  protected readonly prefixIconNode = computed(() => (this.prefixIcon() ? getIconFromCentral(this.prefixIcon()) : null));
  /** Tracks whether the control was in error at some point (for "was fixed" UX). */
  hadError = signal<boolean>(false);
  /** Counter bumped to trigger recomputation of derived error signals. */
  private errorTracker = signal<number>(0);

  /** Text displayed in search mode when `displayValue` is set. */
  displayLabel = computed(() => {
    if (this.searchMode() && this.displayValue()) {
      return this.displayValue();
    }
    return '';
  });
  /** Control whose status/value changes are currently observed. */
  private observedControl: FormControl | null = null;
  /** Subscription to `observedControl`; replaced when the control changes. */
  private controlSubscription?: Subscription;

  /** Effective disabled state combining the input and the form binding. */
  isDisabled = computed(() => this.disabled() || this._disabledState());

  /**
   * Internal control used when no reactive control is supplied (`[formField]`,
   * `formControlName`/`ngModel` on the host, or plain `[(value)]`). The native
   * input always needs a control for its `[formControl]` binding.
   */
  private readonly innerControl = new FormControl<any>('');

  /** Explicit `control`, or `formGroup.get(label)`, or `undefined` if none. */
  private externalControl = computed<FormControl | undefined>(() => {
    const ctrl = this.control();
    if (ctrl) return ctrl;

    const fg = this.formGroup();
    const lbl = this.label();
    if (fg && lbl) {
      return (fg.get(lbl) as FormControl | null) ?? undefined;
    }
    return undefined;
  });

  /**
   * True when the field is driven by Signal Forms (or plain `[(value)]`) instead
   * of a reactive control. Detected by the absence of an external control:
   * `[formField]` then provides `errors`/`invalid`/`touched`/`dirty`.
   */
  protected usesSignalForms = computed(() => !this.externalControl());

  /** Resolves the reactive control: external one if any, otherwise the internal one. */
  actualControl = computed<FormControl>(() => this.externalControl() ?? this.innerControl);

  /** True when the field should display its validation errors. */
  shouldShowError = computed(() => {
    if (this.usesSignalForms()) {
      return this.invalid() && (this.touched() || this.dirty());
    }

    this.errorTracker();

    const ctrl = this.actualControl();
    return ctrl?.invalid && (ctrl?.dirty || ctrl?.touched);
  });

  /** True when the control had an error before and is now valid (success state). */
  wasFixedError = computed(() => {
    if (this.usesSignalForms()) {
      return this.hadError() && !this.invalid() && this.touched();
    }

    this.errorTracker();

    const ctrl = this.actualControl();
    return this.hadError() && ctrl?.valid && ctrl?.touched;
  });

  /** Resolved list of error messages for the current control state. */
  getErrorMessages = computed(() => {
    this.errorTracker();

    const customError = this.errorMessage();
    if (customError) {
      return [customError];
    }

    const customErrors = this.errorMessages();
    const translate = (key: string, params?: Record<string, any>) =>
      this.transloco.translate(key, params);

    if (this.usesSignalForms()) {
      return errorMessagesFromMap(signalErrorsToMap(this.errors()), customErrors, translate);
    }

    const ctrl = this.actualControl();
    if (!ctrl?.errors) return [];

    return errorMessagesFromMap(ctrl.errors, customErrors, translate);
  });

  /** Effective input type (handles textarea and password reveal). */
  effectiveType = computed(() => {
    if (this.isTextArea()) return 'text';
    if (this.type() === 'password' && this.showPassword()) return 'text';
    return this.type();
  });

  private transloco = inject(TranslocoService);
  /** Callback notified with the new value (ControlValueAccessor). */
  private onChange: (value: any) => void = () => {};

  /** Callback notified when the field is touched (ControlValueAccessor). */
  private onTouched: () => void = () => {};
  private destroyRef = inject(DestroyRef);
  private injector = inject(Injector);

  /**
   * Fits the textarea to its content. `reset` goes back to the base height
   * first (a value written from outside, e.g. loaded or cleared); while typing
   * it only grows, so a size dragged by hand is kept.
   */
  protected fitTextArea(reset = false): void {
    if (!this.isTextArea() || !this.autoResize()) return;
    const el = this.textareaElement()?.nativeElement;
    if (!el) return;
    if (reset) el.style.height = '';
    const borders = el.offsetHeight - el.clientHeight;
    const needed = el.scrollHeight + borders;
    if (needed > el.offsetHeight) {
      el.style.height = `${Math.min(needed, this.textAreaMaxHeight())}px`;
    }
  }

  constructor() {
    // Textarea: fit to the value written from outside (loaded notes, reset).
    effect(() => {
      this.value();
      const ctrl = this.actualControl();
      untracked(() => afterNextRender(() => this.fitTextArea(true), { injector: this.injector }));
      void ctrl;
    });

    // Internal-control mode: mirror the value model and disabled state into it
    // so the native input shows what the form (CVA / Signal Forms) writes.
    effect(() => {
      if (!this.usesSignalForms()) return;
      const value = this.value() ?? '';
      const disabled = this.isDisabled();
      untracked(() => {
        if (this.innerControl.value !== value) {
          this.innerControl.setValue(value, { emitEvent: false });
        }
        if (disabled && this.innerControl.enabled) this.innerControl.disable({ emitEvent: false });
        if (!disabled && this.innerControl.disabled) this.innerControl.enable({ emitEvent: false });
      });
    });

    // Signal Forms: remember when the field entered the error state so the
    // "fixed" (green) state can be shown once the user corrects it.
    effect(() => {
      if (!this.usesSignalForms()) return;

      if (this.invalid() && (this.touched() || this.dirty())) {
        this.hadError.set(true);
      }
    });

    effect(() => {
      const ctrl = this.actualControl();
      const shouldDisable = this.isDisabled();

      if (ctrl && shouldDisable) {
        Promise.resolve().then(() => {
          ctrl.disable();
        });
      }
    });

    // Observe the current control's status/value changes. Re-subscribes when
    // the control changes (e.g. `[control]` arrives after init, or the field
    // switches from its internal control to an external one).
    effect(() => {
      const ctrl = this.actualControl();
      if (ctrl === this.observedControl) return;

      this.controlSubscription?.unsubscribe();
      this.observedControl = ctrl;

      if (ctrl.invalid && ctrl.touched) {
        this.hadError.set(true);
      }

      this.controlSubscription = merge(ctrl.statusChanges, ctrl.valueChanges).subscribe(() => {
        this.errorTracker.update((v) => v + 1);
        // A value set on the control from outside (patchValue/reset) is not an
        // input event: refit the textarea once the DOM shows it.
        if (document.activeElement !== this.textareaElement()?.nativeElement) {
          afterNextRender(() => this.fitTextArea(true), { injector: this.injector });
        }
        if (ctrl.invalid && ctrl.touched) {
          this.hadError.set(true);
        }
      });
    });
    this.destroyRef.onDestroy(() => this.controlSubscription?.unsubscribe());

    this.transloco.langChanges$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.errorTracker.update((v) => v + 1);
      });
  }

  /** Prevents disallowed characters based on the `numbersOnly`/`allowDecimals` config. */
  numberValidation(event: KeyboardEvent) {
    const allowedKeys = [
      'Backspace',
      'Tab',
      'End',
      'Home',
      'ArrowLeft',
      'ArrowRight',
      'Delete',
    ];

    if (this.numbersOnly()) {
      const isNumber = /^\d$/.test(event.key);
      if (!isNumber && !allowedKeys.includes(event.key)) {
        event.preventDefault();
      }
      return;
    }

    if (this.allowDecimals() || this.type() === 'number') {
      allowedKeys.push('.');
    }

    const isDecimal = event.key === '.' || event.key === ',';
    const isNumber = !isNaN(Number(event.key));

    if (allowedKeys.includes(event.key)) {
      if (isDecimal) {
        const input = event.target as HTMLInputElement;
        const currentValue = input.value;

        const hasDecimalSeparator =
          currentValue.includes('.') || currentValue.includes(',');

        if (hasDecimalSeparator) {
          event.preventDefault();
        }
      }
      return;
    }

    if (isNumber) {
      return;
    }

    event.preventDefault();
  }

  /** Marks the field as touched and refreshes the error state. */
  onBlur(): void {
    this.onTouched();
    this.touch.emit();

    this.errorTracker.update((v) => v + 1);

    if (this.usesSignalForms()) {
      return;
    }

    const ctrl = this.actualControl();
    if (ctrl?.invalid && ctrl?.touched) {
      this.hadError.set(true);
    }
  }

  /** Formats the raw input as a credit card number and notifies the control. */
  onCardInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    let value = input.value.replace(/[^0-9]/g, '');

    if (value.length > 16) {
      value = value.substring(0, 16);
    }

    let formatted = '';
    for (let i = 0; i < value.length; i++) {
      if (i > 0 && i % 4 === 0) {
        formatted += '-';
      }
      formatted += value[i];
    }

    input.value = formatted;
    this._value.set(formatted);
    this.onChange(formatted);
  }

  /** Handles raw input: applies number/card/max-length formatting and notifies the control. */
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement | HTMLTextAreaElement;
    let newValue = input.value;

    if (this.allowDecimals()) {
      newValue = newValue.replace(/,/g, '.');

      const parts = newValue.split('.');
      if (parts.length > 2) {
        newValue = parts[0] + '.' + parts.slice(1).join('');
      }

      if (parts.length > 1 && parts[1].length > 2) {
        newValue = parts[0] + '.' + parts[1].substring(0, 2);
      }
    }

    if (this.numbersOnly()) {
      newValue = newValue.replace(/[^0-9]/g, '');
    }

    const maxLen = this.maxLength();
    if (maxLen && newValue.length > maxLen) {
      newValue = newValue.substring(0, maxLen);
      input.value = newValue;

      const ctrl = this.actualControl();
      setTimeout(() => {
        ctrl?.updateValueAndValidity();
        this.errorTracker.update((v) => v + 1);
      });
    }

    if (this.formatCard()) {
      this.onCardInput(event);
    } else {
      this._value.set(newValue);
      this.onChange(newValue);
    }
    this.fitTextArea();
  }

  /** Toggles the visibility of a password field. */
  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  /** Sets the value from the form control applying the same formatting rules. */
  writeValue(value: any): void {
    let processedValue = value;

    if (this.allowDecimals() && value) {
      processedValue = String(value).replace(/,/g, '.');
    }

    if (this.numbersOnly() && value) {
      processedValue = value.toString().replace(/[^0-9]/g, '');
    }

    const maxLen = this.maxLength();
    if (maxLen && processedValue?.length > maxLen) {
      processedValue = processedValue.substring(0, maxLen);
    }

    if (this.formatCard() && processedValue) {
      const cleaned = processedValue.replace(/[^0-9]/g, '');
      let formatted = '';
      for (let i = 0; i < cleaned.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += '-';
        formatted += cleaned[i];
      }
      this._value.set(formatted);
    } else {
      this._value.set(processedValue);
    }
  }

  /** Registers the callback invoked on value changes (ControlValueAccessor). */
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  /** Registers the callback invoked when the field is touched. */
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  /** Reflects the disabled state of the form control. */
  setDisabledState(isDisabled: boolean): void {
    this._disabledState.set(isDisabled);
    this.cdr.markForCheck();
  }
}
