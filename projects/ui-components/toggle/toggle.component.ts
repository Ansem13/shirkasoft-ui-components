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
    <div class="relative">
      <!-- El click va en el label: responde el control y tambien el texto. -->
      <label
        class="inline-flex items-center gap-3 cursor-pointer select-none"
        (click)="toggle()"
        [class.opacity-50]="isDisabled()"
        [class.cursor-not-allowed]="isDisabled()"
        [class.shk-toggle-disabled]="isDisabled()"
      >
        @if (mode() === 'toggle') {
          <div
            class="shk-toggle-control relative flex-shrink-0 rounded-full"
            role="switch"
            [attr.aria-checked]="checked()"
            [attr.aria-disabled]="isDisabled() || null"
            [attr.aria-label]="ariaLabel() || label() || null"
            [attr.tabindex]="isDisabled() ? -1 : 0"
            (keydown)="onKeydown($event)"
            (blur)="onBlur()"
          >
            <div
              class="w-10 h-6 rounded-full transition-colors duration-200"
              [class._shk-bg-primary]="checked()"
              [class._shk-bg-surface-300]="!checked()"
              [class._shk-dark-bg-surface-600]="!checked()"
            ></div>
            <div
              class="shk-toggle-thumb absolute top-0.5 left-0.5 w-5 h-5 _shk-bg-white rounded-full shadow transition-transform duration-200"
              [class.translate-x-4]="checked()"
            ></div>
          </div>
        } @else {
          <div
            class="shk-toggle-control shk-toggle-box flex-shrink-0 w-4 h-4 rounded border-2 transition-colors duration-200 flex items-center justify-center"
            role="checkbox"
            [attr.aria-checked]="checked()"
            [attr.aria-disabled]="isDisabled() || null"
            [attr.aria-label]="ariaLabel() || label() || null"
            [attr.tabindex]="isDisabled() ? -1 : 0"
            (keydown)="onKeydown($event)"
            (blur)="onBlur()"
            [class._shk-bg-primary]="checked()"
            [class._shk-border-primary]="checked()"
            [class._shk-border-surface-300]="!checked()"
            [class._shk-dark-border-surface-600]="!checked()"
          >
            @if (checked()) {
              <svg class="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            }
          </div>
        }
        @if (label()) {
          <span class="text-sm _shk-text-surface-700 _shk-dark-text-surface-300">
            {{ label() }}
            @if (isRequired()) {
              <span class="_shk-text-required font-bold ml-1">*</span>
            }
          </span>
        }
      </label>
    </div>
  `,
  styles: [
    `
      .shk-toggle-control {
        outline: none;
        transition: box-shadow 0.15s ease;
      }
      .shk-toggle-control:focus-visible {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--shk-primary-500) 30%, transparent);
      }
      .shk-toggle-box {
        border-radius: 0.3rem;
      }
      label:not(.shk-toggle-disabled):hover .shk-toggle-box[aria-checked='false'] {
        border-color: var(--shk-primary-400);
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
