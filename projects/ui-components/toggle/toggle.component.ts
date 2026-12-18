import { Component, ChangeDetectionStrategy, forwardRef, input, model, output, signal, computed } from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  FormGroup,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import type { FormCheckboxControl } from '@angular/forms/signals';
import { CommonModule } from '@angular/common';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Switch / checkbox component that implements ControlValueAccessor so it can
 * be used with reactive and template-driven forms.
 *
 * It also implements the Angular Signal Forms `FormCheckboxControl` contract
 * through its `checked` model, so it works with `[formField]` as well.
 */
@Component({
  selector: 'shk-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="shk-toggle">
      <!-- El click va en el label: responde el control y tambien el texto. -->
      <label
        class="shk-toggle-label"
        (click)="toggle()"
        [class.shk-toggle-disabled]="isDisabled()"
      >
        @if (mode() === 'toggle') {
          <div
            class="shk-toggle-control"
            role="switch"
            [attr.aria-checked]="checked()"
            [attr.aria-disabled]="isDisabled() || null"
            [attr.aria-label]="ariaLabel() || label() || null"
            [attr.tabindex]="isDisabled() ? -1 : 0"
            (keydown)="onKeydown($event)"
            (blur)="onBlur()"
          >
            <div class="shk-toggle-track"></div>
            <div class="shk-toggle-thumb"></div>
          </div>
        } @else {
          <div
            class="shk-toggle-control shk-toggle-box"
            role="checkbox"
            [attr.aria-checked]="checked()"
            [attr.aria-disabled]="isDisabled() || null"
            [attr.aria-label]="ariaLabel() || label() || null"
            [attr.tabindex]="isDisabled() ? -1 : 0"
            (keydown)="onKeydown($event)"
            (blur)="onBlur()"
          >
            @if (checked()) {
              <svg class="shk-toggle-check" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            }
          </div>
        }
        @if (label()) {
          <span class="shk-toggle-label-text">
            {{ label() }}
            @if (isRequired()) {
              <span class="shk-toggle-required">*</span>
            }
          </span>
        }
      </label>
    </div>
  `,
  styles: [
    `
      .shk-toggle {
        position: relative;
      }
      .shk-toggle-label {
        display: inline-flex;
        align-items: center;
        gap: 0.75rem;
        cursor: pointer;
        user-select: none;
      }
      .shk-toggle-label.shk-toggle-disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .shk-toggle-control {
        position: relative;
        flex-shrink: 0;
        border-radius: 9999px;
        outline: none;
        transition: box-shadow 0.15s ease;
      }
      .shk-toggle-control:focus-visible {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--shk-primary-500) 30%, transparent);
      }
      .shk-toggle-track {
        width: 2.5rem;
        height: 1.5rem;
        border-radius: 9999px;
        background-color: var(--shk-surface-300);
        transition: background-color 0.2s ease;
      }
      .shk-toggle-control[aria-checked='true'] .shk-toggle-track {
        background-color: var(--shk-primary-600);
      }
      :host-context(.dark) .shk-toggle-control[aria-checked='false'] .shk-toggle-track {
        background-color: var(--shk-surface-600);
      }
      .shk-toggle-thumb {
        position: absolute;
        top: 0.125rem;
        left: 0.125rem;
        width: 1.25rem;
        height: 1.25rem;
        border-radius: 9999px;
        background-color: #fff;
        box-shadow:
          0 1px 3px 0 rgb(0 0 0 / 0.1),
          0 1px 2px -1px rgb(0 0 0 / 0.1);
        transition: transform 0.2s ease;
      }
      .shk-toggle-control[aria-checked='true'] .shk-toggle-thumb {
        transform: translateX(1rem);
      }
      .shk-toggle-box {
        width: 1rem;
        height: 1rem;
        border-radius: 0.3rem;
        border: 2px solid var(--shk-surface-300);
        display: flex;
        align-items: center;
        justify-content: center;
        transition:
          background-color 0.2s ease,
          border-color 0.2s ease;
      }
      .shk-toggle-box[aria-checked='true'] {
        background-color: var(--shk-primary-600);
        border-color: var(--shk-primary-600);
      }
      :host-context(.dark) .shk-toggle-box[aria-checked='false'] {
        border-color: var(--shk-surface-600);
      }
      label:not(.shk-toggle-disabled):hover .shk-toggle-box[aria-checked='false'] {
        border-color: var(--shk-primary-400);
      }
      .shk-toggle-check {
        width: 0.75rem;
        height: 0.75rem;
        color: #fff;
      }
      .shk-toggle-label-text {
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-700);
      }
      :host-context(.dark) .shk-toggle-label-text {
        color: var(--shk-surface-300);
      }
      .shk-toggle-required {
        color: var(--shk-required-color);
        font-weight: 700;
        margin-left: 0.25rem;
      }
    `,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleComponent),
      multi: true,
    },
  ],
})
export class ToggleComponent implements ControlValueAccessor, FormCheckboxControl {
  /** Text displayed next to the control. */
  label = input<string>('');
  /** Marca el campo como requerido. */
  required = input<boolean>(false);

  /** Reactive control (optional). Used to auto-detect `required` validator. */
  control = input<FormControl<boolean | null> | undefined>(undefined);

  /** Parent form group to resolve the control from `label`. */
  formGroup = input<FormGroup | undefined>(undefined);

  /** `true` cuando el campo es requerido, ya sea por el input o por el validador del FormControl vinculado. */
  readonly isRequired = computed(() => this.required() || this.hasRequiredValidator());

  /** Resolves the reactive control: explicit `control`, or `formGroup.get(label)`, or undefined. */
  readonly actualControl = computed<FormControl<boolean | null> | undefined>(() => {
    const ctrl = this.control();
    if (ctrl) return ctrl;
    const fg = this.formGroup();
    const lbl = this.label();
    if (fg && lbl) {
      return (fg.get(lbl) as FormControl<boolean> | null) ?? undefined;
    }
    return undefined;
  });

  /** Detecta si el control vinculado tiene el validador `Validators.required`. */
  private hasRequiredValidator(): boolean {
    const ctrl = this.actualControl();
    if (!ctrl || !ctrl.validator) return false;
    const errors = ctrl.validator(new FormControl(''));
    return !!errors && 'required' in errors;
  }
  /**
   * Accessible name when there is no visible label (e.g. a checkbox in a
   * table row). Takes precedence over `label` for screen readers.
   */
  ariaLabel = input<string>('');
  /** Visual style: 'toggle' (switch) or 'checkbox'. Defaults to 'toggle'. */
  mode = input<'toggle' | 'checkbox'>('toggle');
  /**
   * Checked state. Two-way bindable with `[(checked)]`; also the model that
   * Signal Forms binds to. The implicit `checkedChange` output fires with the
   * new value whenever the user toggles the control.
   */
  checked = model<boolean>(false);
  /** Disables the control (also settable through reactive forms). */
  disabled = input<boolean>(false);
  /** Emitted on blur so Signal Forms can mark the field as touched. */
  touch = output<void>();

  /** Reactive disabled state. */
  _disabled = signal(false);
  /** Disabled through the `disabled` input or the form control. */
  isDisabled = computed(() => this.disabled() || this._disabled());

  /** Callback notified with the new value on change (ControlValueAccessor). */
  private onChange: (value: boolean) => void = () => {};

  /** Callback notified when the control loses focus or is touched. */
  private onTouched: () => void = () => {};

  /** Sets the value from the form control. */
  writeValue(value: any): void {
    this.checked.set(!!value);
  }

  /** Registers the callback invoked on value changes (ControlValueAccessor). */
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  /** Registers the callback invoked when the control is touched. */
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  /** Reflects the disabled state of the form control. */
  setDisabledState(isDisabled: boolean): void {
    this._disabled.set(isDisabled);
  }

  /** Marks the control as touched when focus leaves it. */
  onBlur(): void {
    this.onTouched();
    this.touch.emit();
  }

  /** Space/Enter toggles the focused switch or checkbox. */
  onKeydown(event: KeyboardEvent): void {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      this.toggle();
    }
  }

  /**
   * Inverts the current value (unless disabled), notifies the form control and
   * marks the control as touched. The `checked` model emits `checkedChange`.
   */
  toggle(): void {
    if (this.isDisabled()) return;
    const newValue = !this.checked();
    this.checked.set(newValue);
    this.onChange(newValue);
    this.onTouched();
  }
}
