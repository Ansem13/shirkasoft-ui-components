/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Directive, ModelSignal, computed, input, output, signal } from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';
import type { FormValueControl, ValidationError } from '@angular/forms/signals';

/**
 * Shared plumbing of the form controls: works with Signal Forms
 * (`[formField]`, through the `FormValueControl` inputs) and with reactive or
 * template forms (`ControlValueAccessor`; the subclass provides
 * `NG_VALUE_ACCESSOR`).
 *
 * Subclasses declare `value = model<T>(…)` and call `commit(v)` when the user
 * changes it, and `markTouched()` when the focus leaves the control.
 */
@Directive()
export abstract class ShkValueControl<T> implements ControlValueAccessor, FormValueControl<T> {
  abstract readonly value: ModelSignal<T>;

  /** Visible label (also the accessible name). */
  label = input<string>('');
  /** Accessible name when there is no visible label. */
  ariaLabel = input<string>('');
  /** Help text under the control. */
  hint = input<string>('');
  /** Shows the required marker (set by Signal Forms from `required()`). */
  required = input<boolean>(false);
  /** Disabled state (set by Signal Forms from `disabled()` rules). */
  disabled = input<boolean>(false);
  readonly = input<boolean>(false);
  /** Validation errors (set by Signal Forms). */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Whether the field is invalid (set by Signal Forms). */
  invalid = input<boolean>(false);
  /** Whether the field was touched (set by Signal Forms). */
  touched = input<boolean>(false);
  /** Message per error kind (e.g. `{ required: 'Enter a phone' }`); falls back to the error's message. */
  errorMessages = input<{ [key: string]: string }>({});

  /** Emitted when the focus leaves the control (Signal Forms marks it touched). */
  touch = output<void>();

  /** Disabled by a reactive form (`setDisabledState`). */
  private readonly formDisabled = signal(false);
  /** Touched outside Signal Forms (reactive forms, standalone use). */
  protected readonly localTouched = signal(false);

  readonly isDisabled = computed(() => this.disabled() || this.formDisabled());
  protected readonly wasTouched = computed(() => this.touched() || this.localTouched());

  /** Error from Signal Forms, shown once touched. */
  protected readonly errorText = computed(() => {
    if (!this.invalid() || !this.wasTouched()) return '';
    const first = this.errors()[0];
    if (!first) return '';
    return this.errorMessages()[first.kind] ?? first.message ?? '';
  });

  private onChange: (value: T) => void = () => {};
  private onTouched: () => void = () => {};

  /** Sets the value from a user action and tells the form. */
  protected commit(value: T): void {
    this.value.set(value);
    this.onChange(value);
  }

  /** Marks the control as touched in every kind of form. */
  protected markTouched(): void {
    this.localTouched.set(true);
    this.onTouched();
    this.touch.emit();
  }

  writeValue(value: T): void {
    this.value.set(value);
  }
  registerOnChange(fn: (value: T) => void): void {
    this.onChange = fn;
  }
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }
  setDisabledState(isDisabled: boolean): void {
    this.formDisabled.set(isDisabled);
  }
}

/** Label, hint and error styles shared by the controls built on `ShkValueControl`. */
export const SHK_FIELD_STYLES = `
  .shk-field-label {
    display: block;
    margin-bottom: 0.25rem;
    font-size: 0.875rem;
    line-height: 1.25rem;
    font-weight: 500;
    color: var(--shk-surface-700);
  }
  .shk-field-required {
    margin-left: 0.25rem;
    font-weight: 700;
    color: var(--shk-required-color);
  }
  .shk-field-hint {
    margin: 0.25rem 0 0;
    font-size: 0.75rem;
    color: var(--shk-surface-500);
  }
  .shk-field-error {
    margin: 0.25rem 0 0;
    font-size: 0.75rem;
    line-height: 1rem;
    color: var(--shk-error-500);
  }
  .shk-field-box {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 2.5rem;
    box-sizing: border-box;
    font-size: 0.875rem;
    line-height: 1.25rem;
    color: var(--shk-surface-700);
    background-color: var(--shk-surface-50);
    border: 1px solid var(--shk-surface-200);
    border-radius: 0.5rem;
  }
  .shk-field-input {
    flex: 1;
    min-width: 0;
    padding: 0.5rem 0.75rem;
    border: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    outline: none;
  }
  .shk-field-input::placeholder {
    color: var(--shk-surface-500);
  }
`;
