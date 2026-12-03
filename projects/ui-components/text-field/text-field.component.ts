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
} from '@angular/core';
import {
  ControlValueAccessor,
  FormGroup,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { merge, Subscription } from 'rxjs';
import type { FormValueControl } from '@angular/forms/signals';
import { TranslocoService } from '@jsverse/transloco';
import {
  ShkIconDirective,
  LucideEye,
} from 'shirkasoft-ui-components/icons';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Text input (or textarea) that implements ControlValueAccessor with built-in
 * validation messages, card/number formatting, password reveal and search mode.
 */
@Component({
  selector: 'shk-text-field',
  imports: [CommonModule, ReactiveFormsModule, ShkIconDirective],
  templateUrl: './text-field.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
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

  /** id attribute applied to the native input. */
  id = input<string>('');
  /** Formats the value as a credit card number (XXXX-XXXX-XXXX-XXXX). */
  formatCard = input<boolean>(false);
  /** Blocks the minus sign from being typed. */
  preventNegative = input<boolean>(false);
  /** Label rendered above the field. */
  label = input<string>('');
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
  /** Custom error message shown regardless of validation errors. */
  errorMessage = input<string>('');
  /** Renders a textarea instead of an input. */
  isTextArea = input<boolean>(false);
  /** Height classes applied when `isTextArea` is true. */
  textAreaHeight = input<string>('h-28');
  /** Renders the field as a read-only search trigger. */
  searchMode = input<boolean>(false);
  /** Value shown when `searchMode` is enabled. */
  displayValue = input<string>('');
  /** Native autocomplete attribute. */
  autocomplete = input<string>('');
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

  /** True when the field is driven by its internal control (no reactive control given). */
  private usesInnerControl = computed(() => !this.externalControl());

  /** Resolves the reactive control: external one if any, otherwise the internal one. */
  actualControl = computed<FormControl>(() => this.externalControl() ?? this.innerControl);

  /** True when the resolved control is invalid and dirty or touched. */
  shouldShowError = computed(() => {
    this.errorTracker();

    const ctrl = this.actualControl();
    return ctrl?.invalid && (ctrl?.dirty || ctrl?.touched);
  });

  /** True when the control had an error before and is now valid (success state). */
  wasFixedError = computed(() => {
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

    const ctrl = this.actualControl();
    if (!ctrl?.errors) return [];

    const customErrors = this.errorMessages();
    const t = this.transloco;

    return Object.keys(ctrl.errors).map((errorKey) => {
      if (customErrors[errorKey]) return customErrors[errorKey];

      switch (errorKey) {
        case 'required':
          return t.translate('validation.required');
        case 'email':
          return t.translate('validation.email');
        case 'minlength':
          return t.translate('validation.minlength', {
            min: ctrl.errors!['minlength'].requiredLength,
          });
        case 'maxlength':
          return t.translate('validation.maxlength', {
            max: ctrl.errors!['maxlength'].requiredLength,
          });
        case 'pattern':
          return t.translate('validation.pattern');
        default:
          return t.translate('validation.invalid');
      }
    });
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

  constructor() {
    // Internal-control mode: mirror the value model and disabled state into it
    // so the native input shows what the form (CVA / Signal Forms) writes.
    effect(() => {
      if (!this.usesInnerControl()) return;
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
