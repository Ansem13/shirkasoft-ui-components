import {
  Component,
  model,
  input,
  signal,
  computed,
  effect,
  inject,
  output,
  forwardRef,
  DestroyRef,
  ChangeDetectionStrategy,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ControlValueAccessor,
  FormControl,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';
import { TranslocoService } from '@jsverse/transloco';
import {
  ShkConfigService,
  currencyDecimals,
  currencySymbol,
  formatNumber,
  numberSeparators,
} from 'shirkasoft-ui-components/config';
import {
  errorMessagesFromMap,
  signalErrorsToMap,
} from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Currency/percentage numeric input with reactive forms support.
 *
 * Binding modes (highest precedence first):
 *  - `control`: a FormControl (or use it inside a form with `formControlName`).
 *  - `value`/`valueChange` or `[(value)]`: two-way model signals.
 *
 * Text-based input (`type="text"` + `inputmode="decimal"`) with decimal
 * precision control, min/max clamping on blur and thousands formatting.
 */
@Component({
  selector: 'shk-price-input',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './price-input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .shk-price-input-label {
        margin-bottom: 0.25rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-price-input-required {
        margin-left: 0.25rem;
        font-weight: 700;
        color: var(--shk-required-color);
      }
      .shk-price-input-row {
        display: flex;
      }
      .shk-price-input-field {
        display: block;
        width: 100%;
        padding: 0.5rem 0.75rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-700);
        background-color: var(--shk-surface-50);
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.5rem 0 0 0.5rem;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease,
          background-color 0.15s ease;
      }
      .shk-price-input-field::placeholder {
        color: var(--shk-surface-400);
      }
      .shk-price-input-field:focus {
        outline: none;
        background-color: var(--shk-surface-50);
      }
      .shk-price-input-field:disabled {
        background-color: var(--shk-surface-50);
        cursor: not-allowed;
      }
      .shk-price-input-field-error {
        border-color: var(--shk-error-500);
      }
      .shk-price-input-toggle {
        flex-shrink: 0;
        padding: 0.5rem 0.75rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        color: var(--shk-surface-500);
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0 0.5rem 0.5rem 0;
        transition:
          background-color 0.15s ease,
          border-color 0.15s ease,
          color 0.15s ease;
      }
      .shk-price-input-toggle-active {
        color: var(--shk-primary-700);
        background-color: var(--shk-primary-50);
        border-color: var(--shk-primary-200);
      }
      .shk-price-input-toggle-disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .shk-price-input-error {
        margin-top: 0.25rem;
        font-size: 0.75rem;
        color: var(--shk-error-500);
      }
      :host-context(.dark) .shk-price-input-field:focus {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-price-input-field:disabled {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-price-input-toggle-active {
        background-color: var(--shk-primary-900);
        border-color: var(--shk-primary-700);
        color: var(--shk-primary-300);
      }
      :host-context(.dark) .shk-price-input-toggle:not(.shk-price-input-toggle-active) {
        background-color: var(--shk-surface-100);
        border-color: var(--shk-surface-200);
        color: var(--shk-surface-400);
      }
    `,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => PriceInputComponent),
      multi: true,
    },
  ],
})
export class PriceInputComponent implements ControlValueAccessor, FormValueControl<number | null> {
  /** Reactive control. When provided it takes precedence over `value`/`valueChange`. */
  control = input<FormControl<number | null> | undefined>(undefined);
  /** Numeric value (two-way), used when no `control` is bound. */
  value = model<number | null>(0);
  /** Whether the input works as a percentage (two-way). */
  isPercentage = model<boolean>(false);
  /** Label displayed above the field. */
  label = input<string>('');
  /** id attribute applied to the native input. */
  inputId = input<string>('');
  /** Marks the field as required. */
  required = input<boolean>(false);

  /** `true` cuando el campo es requerido, ya sea por el input o por el validador del FormControl vinculado. */
  readonly isRequired = computed(() => this.required() || this.hasRequiredValidator());

  /** Detecta si el control vinculado tiene el validador `Validators.required`. */
  private hasRequiredValidator(): boolean {
    const ctrl = this.control();
    if (!ctrl || !ctrl.validator) return false;
    const errors = ctrl.validator(new FormControl(''));
    return !!errors && 'required' in errors;
  }
  /** Disables the input. */
  disabled = input<boolean>(false);
  /** Errors bound automatically by the Signal Forms `[formField]` directive. */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Invalid status bound automatically by `[formField]`. */
  invalid = input<boolean>(false);
  /** Touched status bound automatically by `[formField]`. */
  touched = input<boolean>(false);
  /** Dirty status bound automatically by `[formField]`. */
  dirty = input<boolean>(false);
  /** Minimum allowed value (clamped on blur). */
  min = input<number | undefined>(0);
  /** Maximum allowed value (clamped on blur). */
  max = input<number | undefined>(Infinity);
  /**
   * Maximum number of decimal places (0 = integer). Unset = the `numbers.decimals`
   * option, else the digits of the `numbers.currency` option (2 for USD).
   */
  decimals = input<number | undefined>(undefined);
  /**
   * Symbol shown in the mode toggle button when not a percentage. Empty = the
   * `numbers.currencySymbol` option, else the symbol of `numbers.currency` ('$').
   */
  currency = input<string>('');
  /** Placeholder text of the native input. */
  placeholder = input<string>('');
  /** Accessible label; falls back to `label`. */
  ariaLabel = input<string>('');
  /** Blocks the minus sign from being typed. */
  preventNegative = input<boolean>(false);
  /** Shows the error styling on the field. */
  showError = input<boolean>(false);
  /** Message rendered when the field is in error state. */
  errorMessage = input<string>('');
  /** Emitted on blur so Signal Forms can mark the field as touched. */
  touch = output<void>();

  private destroyRef = inject(DestroyRef);
  private transloco = inject(TranslocoService);
  /** Library-wide options: currency, decimals and number separators. */
  private readonly config = inject(ShkConfigService);

  /** Decimal places actually used. */
  private readonly effectiveDecimals = computed(() =>
    Math.max(
      0,
      this.decimals() ??
        this.config.get('numbers.decimals')() ??
        currencyDecimals(this.config.get('numbers.currency')()),
    ),
  );
  /** Locale of the grouping/decimal separators. */
  private readonly numbersLocale = computed(() => this.config.get('numbers.locale')());
  /** Decimal separator of the locale (`.` or `,`), used while editing. */
  private readonly decimalSeparator = computed(() => numberSeparators(this.numbersLocale()).decimal);
  /** Symbol shown in the toggle: input, `numbers.currencySymbol`, or the currency's symbol. */
  readonly displaySymbol = computed(
    () =>
      this.currency() ||
      this.config.get('numbers.currencySymbol')() ||
      currencySymbol(this.config.get('numbers.currency')(), this.numbersLocale()),
  );

  /** Text currently shown in the input (raw while focused, formatted on blur). */
  displayText = signal<string>('');
  /** Whether the native input currently has focus. */
  focused = signal<boolean>(false);
  /** Disabled state coming from the reactive control. */
  private controlDisabled = signal<boolean>(false);
  /** Prevents re-subscribing to the same form control. */
  private ctrlSubscribed = false;

  /** Bumped on control status changes / blur so error computeds refresh. */
  private statusTick = signal(0);

  /**
   * True when the input is driven by Signal Forms instead of a reactive control.
   * Detected by the absence of a reactive control: `[formField]` provides the
   * state through its `errors`/`invalid`/`touched`/`dirty` inputs.
   */
  protected readonly usesSignalForms = computed(() => !this.control());

  /**
   * Whether the error state is shown: forced with `showError`, or when the
   * bound `control` is invalid and has been touched or modified.
   */
  hasError = computed(() => {
    if (this.usesSignalForms()) {
      return this.showError() || (this.invalid() && (this.touched() || this.dirty()));
    }

    this.statusTick();
    if (this.showError()) return true;
    const ctrl = this.control();
    return !!ctrl && ctrl.invalid && (ctrl.touched || ctrl.dirty);
  });

  /** Message shown under the field: `errorMessage` or one derived from the errors. */
  errorText = computed(() => {
    this.statusTick();
    const custom = this.errorMessage();
    if (custom) return custom;

    const translate = (key: string, params?: Record<string, any>) =>
      this.transloco.translate(key, params);

    if (this.usesSignalForms()) {
      return errorMessagesFromMap(signalErrorsToMap(this.errors()), {}, translate)[0] ?? '';
    }

    const errors = this.control()?.errors;
    if (!errors) return '';

    return errorMessagesFromMap(errors, {}, translate)[0] ?? '';
  });

  /** Effective disabled state combining the input and the form binding. */
  isDisabled = computed(() => this.disabled() || this.controlDisabled());

  /** Callbacks used by the ControlValueAccessor contract. */
  private onChange: (value: number | null) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    // Subscribe once to the bound control for change/status tracking.
    effect(() => {
      const ctrl = this.control();
      if (!ctrl || this.ctrlSubscribed) return;
      this.ctrlSubscribed = true;
      this.controlDisabled.set(ctrl.disabled);

      ctrl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((v) => {
        if (!this.focused()) {
          this.displayText.set(this.formatDisplay(v ?? null));
        }
      });
      ctrl.statusChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
        this.controlDisabled.set(ctrl.disabled);
        this.statusTick.update((v) => v + 1);
      });
      // Also refresh on touched/pristine changes (e.g. markAllAsTouched()).
      ctrl.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
        this.statusTick.update((v) => v + 1);
      });
    });

    // Reflect the effective value into the display (unless the user is typing).
    effect(() => {
      const ctrl = this.control();
      const v = ctrl ? (ctrl.value as number | null) : this.value();
      if (!this.focused()) {
        this.displayText.set(this.formatDisplay(v));
      }
    });
  }

  /** Toggles between amount and percentage modes (unless disabled). */
  toggleMode(): void {
    if (this.isDisabled()) return;
    this.isPercentage.update((v) => !v);
  }

  /**
   * Switches to the editable form (no grouping, locale decimal separator) and
   * selects it so the user can type over it or edit in the middle safely.
   */
  onFocus(event: FocusEvent): void {
    const input = event.target as HTMLInputElement;
    this.focused.set(true);
    this.displayText.set(this.editableNumber(this.currentValue()));
    // Select once the new text is rendered.
    setTimeout(() => {
      if (this.focused()) input.select();
    });
  }

  /** Clamps, rounds and formats the value when the field loses focus. */
  onBlur(): void {
    this.focused.set(false);
    this.onTouched();
    this.touch.emit();

    const raw = this.displayText().trim();
    let v: number | null = null;

    // Campo vacío: se guarda como null y no se aplica min/max ni se convierte a 0.
    if (raw !== '') {
      v = this.parseEditable(raw);
      if (isNaN(v)) v = null;
      else {
        const min = this.min() ?? 0;
        const max = this.max() ?? Infinity;
        if (isFinite(min) && v < min) v = min;
        if (isFinite(max) && v > max) v = max;
        v = this.roundTo(v);
      }
    }

    this.setValue(v);
    this.displayText.set(this.formatDisplay(v));
    this.control()?.markAsTouched();
    this.statusTick.update((n) => n + 1);
  }

  /** Blocks characters that would break the numeric format. */
  onKeydown(event: KeyboardEvent): void {
    const allowed = [
      'Backspace',
      'Tab',
      'End',
      'Home',
      'ArrowLeft',
      'ArrowRight',
      'Delete',
      'Enter',
      'Escape',
    ];
    if (allowed.includes(event.key)) return;
    if (/^\d$/.test(event.key)) return;

    if (event.key === '.' || event.key === ',') {
      const input = event.target as HTMLInputElement;
      if (input.value.includes('.') || input.value.includes(',')) event.preventDefault();
      return;
    }

    if (event.key === '-') {
      const input = event.target as HTMLInputElement;
      if (this.preventNegative() || (this.min() ?? 0) >= 0) {
        event.preventDefault();
      } else if (input.value.includes('-')) {
        event.preventDefault();
      }
      return;
    }

    event.preventDefault();
  }

  /** Sanitizes the raw input (digits + one separator + optional sign) and writes the value once. */
  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    const pos = input.selectionStart ?? input.value.length;

    let cleaned = input.value.replace(/[^0-9.,-]/g, '');
    if (this.preventNegative() || (this.min() ?? 0) >= 0) cleaned = cleaned.replace(/-/g, '');
    // Either `.` or `,` is accepted as the decimal separator while typing.
    cleaned = cleaned.replace(/,/g, '.');

    const dot = cleaned.indexOf('.');
    if (dot >= 0) {
      const dec = this.effectiveDecimals();
      const intPart = cleaned.slice(0, dot);
      const decPart = cleaned.slice(dot + 1, dot + 1 + dec).replace(/\./g, '');
      cleaned = dec > 0 ? intPart + '.' + decPart : intPart;
    }

    // Show the locale's decimal separator; keep `.` for parsing.
    const shown = cleaned.replace('.', this.decimalSeparator());
    input.value = shown;
    const newPos = Math.min(pos, shown.length);
    input.setSelectionRange(newPos, newPos);
    this.displayText.set(shown);

    // Texto vacío o solo separador: guardar null en lugar de forzar 0.
    if (cleaned === '' || cleaned === '.' || cleaned === '-') {
      this.setValue(null);
    } else {
      const num = parseFloat(cleaned);
      this.setValue(isNaN(num) ? null : num);
    }
  }

  /** Writes the value to the effective binding source. */
  private setValue(v: number | null): void {
    const ctrl = this.control();
    if (ctrl) {
      ctrl.setValue(v ?? null, { emitEvent: true });
    } else {
      this.value.set(v);
    }
    this.onChange(v);
  }

  private roundTo(v: number): number {
    const factor = Math.pow(10, this.effectiveDecimals());
    return Math.round(v * factor) / factor;
  }

  /** Formats a number with the locale's separators and up to `decimals` places. */
  /** Formats a number for display; empty/null renders as an empty string. */
  private formatDisplay(v: number | null): string {
    if (v == null || isNaN(v)) return '';
    return formatNumber(v, this.numbersLocale(), this.effectiveDecimals());
  }

  /** Number as edited: no grouping, locale decimal separator ("1234,5" for es-ES). */
  private editableNumber(v: number | null | undefined): string {
    if (v == null || isNaN(v)) return '';
    return String(this.roundTo(v)).replace('.', this.decimalSeparator());
  }

  /** Parses the editable text back to a number (either separator is accepted). */
  private parseEditable(text: string): number {
    return parseFloat(text.replace(/\s/g, '').replace(/,/g, '.'));
  }

  /** Value of the effective binding source (control or `value`). */
  private currentValue(): number | null {
    const ctrl = this.control();
    return ctrl ? (ctrl.value as number | null) : this.value();
  }

  // ── ControlValueAccessor ───────────────────────────────────────────────────

  writeValue(value: any): void {
    const numeric =
      value === null || value === undefined || value === '' ? null : Number(value);
    const next = numeric !== null && Number.isFinite(numeric) ? numeric : null;

    // With [formField] / ngModel the value only arrives here: store it in the
    // model read by the display effect (otherwise the initial 0 is painted back).
    if (!this.control()) {
      this.value.set(next);
    }

    if (!this.focused()) {
      this.displayText.set(this.formatDisplay(next));
    }
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.controlDisabled.set(isDisabled);
  }
}
