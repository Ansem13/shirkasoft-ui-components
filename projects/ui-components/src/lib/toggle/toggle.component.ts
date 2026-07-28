import { Component, forwardRef, input, output, signal, effect } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';
import { CommonModule } from '@angular/common';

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
  label = input<string>('');
  mode = input<'toggle' | 'checkbox'>('toggle');
  checked = input<boolean | undefined>(undefined);
  checkedChange = output<boolean>();

  _value = signal(false);
  _disabled = signal(false);

  private onChange: (value: boolean) => void = () => {};
  private onTouched: () => void = () => {};

  constructor() {
    effect(() => {
      const manual = this.checked();
      if (manual !== undefined) {
        this._value.set(manual);
      }
    });
  }

  writeValue(value: any): void {
    this._value.set(!!value);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabled.set(isDisabled);
  }

  toggle(): void {
    if (this._disabled()) return;
    const newValue = !this._value();
    this._value.set(newValue);
    this.onChange(newValue);
    this.onTouched();
    this.checkedChange.emit(newValue);
  }
}
