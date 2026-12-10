import {
  afterRenderEffect,
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
  untracked,
  viewChild,
} from '@angular/core';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';
import { ShkDateDisplayStyle } from 'shirkasoft-ui-components/config';

import { DatePickerComponent, DateRangeValue } from './date-picker.component';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Date range picker for Signal Forms and plain signals.
 *
 * It is `<shk-date-picker [range]="true">` with a typed value:
 * `{ start, end } | null`, each end in `valueFormat` (ISO `YYYY-MM-DD` by
 * default). It implements `FormValueControl<DateRangeValue | null>`, so it
 * works with `[formField]`, and `[(value)]` binds it to a signal. Use
 * `shk-date-picker [range]="true"` with `[control]` for reactive forms.
 */
@Component({
  selector: 'shk-date-range-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePickerComponent],
  template: `
    <shk-date-picker
      [range]="true"
      [id]="id()"
      [label]="label()"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [errors]="errors()"
      [invalid]="invalid()"
      [touched]="touched()"
      [dirty]="dirty()"
      [errorMessage]="errorMessage()"
      [errorMessages]="errorMessages()"
      [minValue]="minValue()"
      [maxValue]="maxValue()"
      [locale]="locale()"
      [dateFormat]="dateFormat()"
      [displayStyle]="displayStyle()"
      [valueFormat]="valueFormat()"
      [weekStart]="weekStart()"
      [markedDates]="markedDates()"
      (valueChange)="onInnerChange($event)"
      (touch)="touch.emit()"
    />
  `,
  styles: [':host { display: block; }'],
})
export class DateRangePickerComponent implements FormValueControl<DateRangeValue | null> {
  /** Selected range, or `null`. Two-way bindable; also the Signal Forms value. */
  value = model<DateRangeValue | null>(null);

  /** Id of the input (for an external `<label for>`). */
  id = input<string>('');
  /** Floating label. */
  label = input<string>('');
  /** Placeholder of the input. */
  placeholder = input<string>('');
  /** Disables the picker (set by Signal Forms from `disabled()` rules). */
  disabled = input<boolean>(false);
  /** Validation errors (set by Signal Forms). */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Whether the field is invalid (set by Signal Forms). */
  invalid = input<boolean>(false);
  /** Whether the field was touched (set by Signal Forms). */
  touched = input<boolean>(false);
  /** Whether the field was changed (set by Signal Forms). */
  dirty = input<boolean>(false);
  /** Fixed error message shown when the field is invalid. */
  errorMessage = input<string>('');
  /** Message per error kind (e.g. `{ required: 'Pick a range' }`). */
  errorMessages = input<{ [key: string]: string }>({});
  /** First selectable date (ISO). */
  minValue = input<string>('');
  /** Last selectable date (ISO). */
  maxValue = input<string>('');
  /** Locale of the calendar (defaults to the configured one). */
  locale = input<string>('');
  /** Display format of the dates. */
  dateFormat = input<string>('');
  /** Display style preset. */
  displayStyle = input<ShkDateDisplayStyle | undefined>(undefined);
  /** Format of each end of the value (ISO by default). */
  valueFormat = input<string>('');
  /** First day of the week (0 = Sunday). */
  weekStart = input<number | null>(null);
  /** Dates highlighted in the calendar (ISO). */
  markedDates = input<string[]>([]);

  /** Emitted when the panel closes, so Signal Forms marks the field as touched. */
  touch = output<void>();

  private readonly picker = viewChild.required(DatePickerComponent);

  constructor() {
    // Outer value -> inner picker (initial value, form reset, parent signal).
    // After render: on the first pass the inner picker does not have
    // `[range]="true"` yet and would read the range as a single date.
    afterRenderEffect(() => {
      const range = this.value();
      const picker = this.picker();
      untracked(() => {
        if (!this.sameRange(range, this.currentInnerRange(picker))) picker.writeValue(range);
      });
    });
  }

  /** Inner picker changed (apply, clear, typed dates): emit the typed range. */
  onInnerChange(internal: string | null): void {
    const next = internal ? (this.picker().toOutputValue(internal) as DateRangeValue) : null;
    if (!this.sameRange(next, this.value())) this.value.set(next);
  }

  private currentInnerRange(picker: DatePickerComponent): DateRangeValue | null {
    const internal = picker.value();
    return internal ? (picker.toOutputValue(internal) as DateRangeValue) : null;
  }

  private sameRange(a: DateRangeValue | null, b: DateRangeValue | null): boolean {
    if (!a || !b) return a === b;
    return a.start === b.start && a.end === b.end;
  }
}
