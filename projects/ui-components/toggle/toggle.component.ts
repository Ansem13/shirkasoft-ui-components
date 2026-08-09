import { Component, forwardRef, input, output, signal, effect } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Switch / checkbox component that implements ControlValueAccessor so it can
 * be used with reactive and template-driven forms.
 */
@Component({
  selector: 'shk-toggle',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="relative">
      <label
        class="inline-flex items-center gap-3 cursor-pointer select-none"
        [class.opacity-50]="_disabled()"
        [class.cursor-not-allowed]="_disabled()"
      >
        @if (mode() === 'toggle') {
          <div class="relative flex-shrink-0" (click)="toggle()">
            <div
              class="w-10 h-6 rounded-full transition-colors duration-200"
              [class._shk-bg-primary]="_value()"
              [class._shk-bg-surface-300]="!_value()"
              [class._shk-dark-bg-surface-600]="!_value()"
            ></div>
            <div
              class="absolute top-0.5 left-0.5 w-5 h-5 _shk-bg-white rounded-full shadow transition-transform duration-200"
              [class.translate-x-4]="_value()"
            ></div>
          </div>
        } @else {
          <div
            class="flex-shrink-0 w-4 h-4 rounded border-2 transition-colors duration-200 flex items-center justify-center"
            [class._shk-bg-primary]="_value()"
            [class._shk-border-primary]="_value()"
            [class._shk-border-surface-300]="!_value()"
            [class._shk-dark-border-surface-600]="!_value()"
            (click)="toggle()"
          >
            @if (_value()) {
              <svg class="w-3 h-3 text-white" viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            }
          </div>
        }
        @if (label()) {
          <span class="text-sm _shk-text-surface-700 _shk-dark-text-surface-300">
            {{ label() }}
          </span>
        }
      </label>
    </div>
  `,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ToggleComponent),
      multi: true,
    },
  ],
})
export class ToggleComponent implements ControlValueAccessor {
  /** Text displayed next to the control. */
  label = input<string>('');
  /** Visual style: 'toggle' (switch) or 'checkbox'. Defaults to 'toggle'. */
  mode = input<'toggle' | 'checkbox'>('toggle');
  /** Manually controlled checked state (supports one-way binding). */
  checked = input<boolean | undefined>(undefined);
  /** Emitted with the new value when the user toggles the control. */
  checkedChange = output<boolean>();

  /** Internal controlled/reactive value. */
  _value = signal(false);
  /** Reactive disabled state. */
  _disabled = signal(false);

  /** Callback notified with the new value on change (ControlValueAccessor). */
  private onChange: (value: boolean) => void = () => {};

  /** Callback notified when the control loses focus or is touched. */
  private onTouched: () => void = () => {};

  constructor() {
    effect(() => {
      const manual = this.checked();
      if (manual !== undefined) {
        this._value.set(manual);
      }
    });
  }

  /** Sets the value from the form control. */
  writeValue(value: any): void {
    this._value.set(!!value);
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

  /**
   * Inverts the current value (unless disabled), notifies the form control,
   * marks the control as touched and emits `checkedChange`.
   */
  toggle(): void {
    if (this._disabled()) return;
    const newValue = !this._value();
    this._value.set(newValue);
    this.onChange(newValue);
    this.onTouched();
    this.checkedChange.emit(newValue);
  }
}
