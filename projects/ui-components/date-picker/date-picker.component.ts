import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  DestroyRef,
  HostListener,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  computed,
  forwardRef,
  inject,
  input,
  signal,
  effect,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  FormGroup,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoService } from '@jsverse/transloco';

/** Which granularity the picker edits: a day, a month or a year. */
export type DatePickerView = 'date' | 'month' | 'year';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Date/time picker implemented as a ControlValueAccessor. Supports choosing a
 * day, month or year, optional time selection (with seconds/12-hour format),
 * min/max constraints and locale-aware labels.
 */
@Component({
  selector: 'shk-date-picker',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './date-picker.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true,
    },
  ],
})
export class DatePickerComponent implements ControlValueAccessor {
  private elementRef = inject(ElementRef);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);
  private transloco = inject(TranslocoService);

  /** HTML id for the input (for label/for pairing). */
  id = input<string>('');
  /** Granularity of the picker ('date' | 'month' | 'year'). */
  view = input<DatePickerView>('date');
  /** Label shown above the input. */
  label = input<string>('');
  /** Placeholder of the input. */
  placeholder = input<string>('');
  /** FormGroup used to resolve the control from `label`. */
  formGroup = input<FormGroup | undefined>(undefined);
  /** Directly bound FormControl. */
  control = input<FormControl | undefined>(undefined);
  /** Disables the picker. */
  disabled = input<boolean>(false);
  /** Custom error message displayed (overrides translated ones). */
  errorMessage = input<string>('');
  /** Per-validation-key custom error messages. */
  errorMessages = input<{ [key: string]: string }>({});
  /** Minimum allowed date (YYYY-MM-DD) or year/month string. */
  minValue = input<string>('');
  /** Maximum allowed date (YYYY-MM-DD) or year/month string. */
  maxValue = input<string>('');
  /** Locale used for month/day names and formatted labels. */
  locale = input<string>('es');
  /** Edits only the time portion of the value. */
  timeOnly = input<boolean>(false);
  /** Shows the time selectors alongside the date. */
  showTime = input<boolean>(false);
  /** Hour format: '12' or '24'. */
  hourFormat = input<'12' | '24'>('24');
  /** Whether the seconds selector is shown. */
  showSeconds = input<boolean>(false);
  /** Step (in minutes) for the minute selector. */
  minuteStep = input<number>(1);

  /** Whether the dropdown calendar is open. */
  isOpen = signal(false);
  /** Year currently displayed in the calendar. */
  viewYear = signal(new Date().getFullYear());
  /** Month currently displayed in the calendar (0-based). */
  viewMonth = signal(new Date().getMonth());
  /** Starting year of the decade shown in year view. */
  viewDecade = signal(Math.floor(new Date().getFullYear() / 10) * 10);
  /** Hour selected in the time selectors. */
  viewHour = signal(0);
  /** Minute selected in the time selectors. */
  viewMinute = signal(0);
  /** Second selected in the time selectors. */
  viewSecond = signal(0);
  /** Meridiem selected in 12-hour format. */
  viewMeridiem = signal<'AM' | 'PM'>('AM');
  /** Date part selected but not yet committed until the time is confirmed. */
  private pendingDate = signal<string | null>(null);

  /** Underlying value (mirrors the reactive control). */
  private _value = signal<string | null>(null);
  /** Disabled state coming from the reactive form infrastructure. */
  private _disabledState = signal<boolean>(false);
  /** Whether status subscriptions have been attached to the control. */
  private subscribed = signal(false);
  private valueSubscribed = signal(false);
  /** Counter used to recompute the error helpers reactively. */
  private errorTracker = signal(0);
  /** Whether an error was displayed at some point. */
  hadError = signal(false);

  /** ControlValueAccessor callbacks. */
  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  /** Current value of the picker. */
  value = computed(() => this._value());

  /** Whether the picker is disabled (input or reactive form). */
  isDisabled = computed(() => this.disabled() || this._disabledState());

  /** Resolves the control from `control` input or `formGroup`+`label`. */
  actualControl = computed(() => {
    const ctrl = this.control();
    if (ctrl) return ctrl;
    const fg = this.formGroup();
    const lbl = this.label();
    if (fg && lbl) return fg.get(lbl) as FormControl;
    return undefined;
  });

  /** Whether the bound control should show its error message. */
  shouldShowError = computed(() => {
    this.errorTracker();
    const ctrl = this.actualControl();
    return ctrl?.invalid && (ctrl?.dirty || ctrl?.touched);
  });

  /** Whether an error was fixed (invalid before, now valid and touched). */
  wasFixedError = computed(() => {
    this.errorTracker();
    const ctrl = this.actualControl();
    return this.hadError() && ctrl?.valid && ctrl?.touched;
  });

  /** Validation error messages to display, custom or translated. */
  getErrorMessages = computed(() => {
    this.errorTracker();
    const customError = this.errorMessage();
    if (customError) return [customError];

    const ctrl = this.actualControl();
    if (!ctrl?.errors) return [];

    const customErrors = this.errorMessages();
    const t = this.transloco;

    return Object.keys(ctrl.errors).map((key) => {
      if (customErrors[key]) return customErrors[key];
      switch (key) {
        case 'required':
          return t.translate('validation.required');
        default:
          return t.translate('validation.invalid');
      }
    });
  });

  /** Date part displayed in the calendar (pending date or committed value). */
  displayedDate = computed(() => {
    if (this.timeOnly()) return null;
    const value = this.pendingDate();
    if (value) return value;
    const current = this._value();
    if (!current) return null;
    return this.datePartOf(current);
  });

  /** Human-readable label for the selected value in the input. */
  displayLabel = computed(() => {
    const value = this._value();
    if (!value) return '';

    if (this.timeOnly()) {
      return this.formatTimeFromValue(value);
    }

    const datePart = this.datePartOf(value);
    const timePart = value.includes('T') ? value.split('T')[1] : null;
    const v = this.view();

    let label: string;
    if (v === 'year') {
      label = datePart;
    } else if (v === 'month') {
      const [y, m] = datePart.split('-').map(Number);
      const fmt = new Intl.DateTimeFormat(this.locale(), {
        month: 'long',
        year: 'numeric',
      });
      label = fmt.format(new Date(y, m - 1, 1));
      label = label.charAt(0).toUpperCase() + label.slice(1);
    } else {
      const fmt = new Intl.DateTimeFormat(this.locale(), {
        dateStyle: 'long',
      });
      label = fmt.format(new Date(datePart + 'T12:00:00'));
    }

    if (this.showTime() && timePart) {
      label += ' ' + this.formatTimeFromValue(timePart);
    }
    return label;
  });

  /** Localized short month names for the year view. */
  monthNames = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.locale(), { month: 'short' });
    return Array.from({ length: 12 }, (_, i) => {
      const name = fmt.format(new Date(2000, i, 1)).replace('.', '');
      return name.charAt(0).toUpperCase() + name.slice(1);
    });
  });

  /** Localized short weekday names for the calendar header. */
  dayNames = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.locale(), { weekday: 'short' });
    return Array.from({ length: 7 }, (_, i) => {
      const name = fmt.format(new Date(2024, 0, i + 1));
      return name.charAt(0).toUpperCase() + name.slice(1, 3);
    });
  });

  /** Number of days in the currently viewed month. */
  daysInMonth = computed(() => {
    return new Date(this.viewYear(), this.viewMonth() + 1, 0).getDate();
  });

  /** Weekday index (0=Sunday) of the first day of the viewed month. */
  firstDayOfMonth = computed(() => {
    return new Date(this.viewYear(), this.viewMonth(), 1).getDay();
  });

  /** Calendar grid: nulls for leading blanks then the days of the month. */
  calendarDays = computed(() => {
    const totalDays = this.daysInMonth();
    const firstDay = this.firstDayOfMonth();
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= totalDays; i++) days.push(i);
    return days;
  });

  /** Whether the prev navigation button is allowed by `minValue`. */
  canGoPrev = computed(() => {
    const v = this.view();
    const min = this.minValue();
    if (v === 'date') {
      if (!min) return true;
      const prev = new Date(this.viewYear(), this.viewMonth() - 1, 1);
      return prev >= new Date(min + 'T12:00:00');
    }
    if (v === 'month') {
      const minY = min ? Number(min.split('-')[0]) : undefined;
      return minY === undefined || this.viewYear() > minY;
    }
    const minY = min ? Number(min) : undefined;
    return minY === undefined || this.viewYear() > minY;
  });

  /** Whether the next navigation button is allowed by `maxValue`. */
  canGoNext = computed(() => {
    const v = this.view();
    const max = this.maxValue();
    if (v === 'date') {
      if (!max) return true;
      const next = new Date(this.viewYear(), this.viewMonth() + 1, 1);
      return next <= new Date(max + 'T12:00:00');
    }
    if (v === 'month') {
      const maxY = max ? Number(max.split('-')[0]) : undefined;
      return maxY === undefined || this.viewYear() < maxY;
    }
    const maxY = max ? Number(max) : undefined;
    return maxY === undefined || this.viewYear() < maxY;
  });

  /** Year of the displayed date, if any. */
  selectedYear = computed(() => {
    const value = this.displayedDate();
    return value ? Number(value.split('-')[0]) : null;
  });

  /** Month index (0-based) of the displayed date, if any. */
  selectedMonth = computed(() => {
    const value = this.displayedDate();
    return value ? Number(value.split('-')[1]) - 1 : null;
  });

  /** Day of the displayed date, if any (date view only). */
  selectedDay = computed(() => {
    const value = this.displayedDate();
    return value && this.view() === 'date' ? Number(value.split('-')[2]) : null;
  });

  /** 12 years of the viewed decade for the year view. */
  decadeYears = computed(() => {
    const start = this.viewDecade();
    return Array.from({ length: 12 }, (_, i) => start + i);
  });

  /** (Unused legacy placeholder) plain year list. */
  years: number[] = [];

  constructor() {
    // Attach error-state subscriptions to the validated control once found.
    effect(() => {
      const ctrl = this.actualControl();
      if (!ctrl) {
        this.subscribed.set(false);
        return;
      }
      if (this.subscribed()) return;

      if (ctrl.invalid && ctrl.touched) this.hadError.set(true);

      ctrl.statusChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.errorTracker.update((v) => v + 1);
          if (ctrl.invalid && ctrl.touched) this.hadError.set(true);
        });

      this.subscribed.set(true);
    });

    // One-way sync from the reactive control to the internal value signal.
    effect(() => {
      const ctrl = this.actualControl();
      if (!ctrl) return;

      if (!this.valueSubscribed()) {
        this.writeValue(ctrl.value);

        ctrl.valueChanges
          .pipe(takeUntilDestroyed(this.destroyRef))
          .subscribe((value) => {
            this.writeValue(value);
          });

        this.valueSubscribed.set(true);
      }
    });
  }

  /** Closes the dropdown when clicking outside the component. */
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) return;
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.close();
    }
  }

  /** Closes the dropdown on Escape. */
  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  /** Opens/closes the dropdown, syncing the calendar to the current value. */
  toggle(): void {
    if (this.isDisabled()) return;
    if (this.isOpen()) {
      this.close();
    } else {
      this.syncViewToValue();
      this.isOpen.set(true);
    }
  }

  /** Aligns the calendar view signals with the current value (or today). */
  private syncViewToValue(): void {
    const val = this._value();
    const v = this.view();
    if (!val) {
      const now = new Date();
      this.viewYear.set(now.getFullYear());
      this.viewMonth.set(now.getMonth());
      this.viewDecade.set(Math.floor(now.getFullYear() / 10) * 10);
      this.viewHour.set(now.getHours());
      this.viewMinute.set(now.getMinutes());
      this.viewSecond.set(now.getSeconds());
      this.pendingDate.set(this.toISODate(now));
      return;
    }
    const datePart = this.datePartOf(val);
    const timePart = val.includes('T') ? val.split('T')[1] : undefined;
    if (v === 'year') {
      this.viewYear.set(Number(datePart));
    } else if (v === 'month') {
      this.viewYear.set(Number(datePart.split('-')[0]));
    } else {
      const d = new Date(datePart + 'T12:00:00');
      this.viewYear.set(d.getFullYear());
      this.viewMonth.set(d.getMonth());
    }
    const time = timePart ?? (this.timeOnly() ? val : undefined);
    if (time) {
      const [h, m, ss] = time.split(':').map(Number);
      this.viewHour.set(h || 0);
      this.viewMinute.set(m || 0);
      this.viewSecond.set(ss || 0);
      if (this.hourFormat() === '12') {
        this.viewMeridiem.set(h >= 12 ? 'PM' : 'AM');
      }
    }
    this.pendingDate.set(datePart);
  }

  /** Closes the dropdown, marks the control as touched and refreshes errors. */
  close(): void {
    if (!this.isOpen()) return;
    this.isOpen.set(false);
    this.onTouched();
    const ctrl = this.actualControl();
    if (ctrl) ctrl.markAsTouched();
    this.errorTracker.update((v) => v + 1);
    if (ctrl?.invalid && ctrl?.touched) this.hadError.set(true);
  }

  /** Navigates the calendar to the previous year/month/decade. */
  prev(): void {
    const v = this.view();
    if (v === 'year') {
      this.viewDecade.update((d) => d - 12);
      this.viewYear.update((y) => y - 12);
    } else if (v === 'month') {
      this.viewYear.update((y) => y - 1);
    } else {
      this.viewMonth.update((m) => {
        if (m === 0) {
          this.viewYear.update((y) => y - 1);
          return 11;
        }
        return m - 1;
      });
    }
  }

  /** Navigates the calendar to the next year/month/decade. */
  next(): void {
    const v = this.view();
    if (v === 'year') {
      this.viewDecade.update((d) => d + 12);
      this.viewYear.update((y) => y + 12);
    } else if (v === 'month') {
      this.viewYear.update((y) => y + 1);
    } else {
      this.viewMonth.update((m) => {
        if (m === 11) {
          this.viewYear.update((y) => y + 1);
          return 0;
        }
        return m + 1;
      });
    }
  }

  /** Selects a day of the month (pending if time is shown). */
  selectDay(day: number): void {
    const y = this.viewYear();
    const m = String(this.viewMonth() + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    const value = `${y}-${m}-${d}`;
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }

  /** Selects a month of the year (pending if time is shown). */
  selectMonth(monthIndex: number): void {
    const value = `${this.viewYear()}-${String(monthIndex + 1).padStart(2, '0')}`;
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }

  /** Selects a year (pending if time is shown). */
  selectYear(year: number): void {
    const value = String(year);
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }

  /** Commits a value, updates the component, the control and the outputs. */
  private setValue(value: string, close = true): void {
    this._value.set(value);
    this.onChange(value);
    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.setValue(value);
      ctrl.markAsDirty();
    }
    if (close) this.close();
  }

  /** Confirms the selected time and commits the combined date+time value. */
  confirmTime(): void {
    const h = this.viewHour();
    const m = this.viewMinute();
    const s = this.viewSecond();
    let time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    if (this.showSeconds()) time += `:${String(s).padStart(2, '0')}`;

    if (this.timeOnly()) {
      this.setValue(time);
      return;
    }

    const datePart =
      this.pendingDate() ??
      `${this.viewYear()}-${String(this.viewMonth() + 1).padStart(2, '0')}-01`;
    this.setValue(`${datePart}T${time}`);
  }

  /** Reads the hour selected in the time selector. */
  onHourChange(event: Event): void {
    this.viewHour.set(Number((event.target as HTMLSelectElement).value));
  }

  /** Reads the minute selected in the time selector. */
  onMinuteChange(event: Event): void {
    this.viewMinute.set(Number((event.target as HTMLSelectElement).value));
  }

  /** Reads the second selected in the time selector. */
  onSecondChange(event: Event): void {
    this.viewSecond.set(Number((event.target as HTMLSelectElement).value));
  }

  /** Current meridiem ("AM"/"PM") for the 12-hour format. */
  meridiem(): 'AM' | 'PM' {
    return this.viewMeridiem();
  }

  /** Reads the meridiem selected in the time selector. */
  onMeridiemChange(event: Event): void {
    this.viewMeridiem.set((event.target as HTMLSelectElement).value as 'AM' | 'PM');
  }

  /** Splits the date part from a full ISO "date" or "dateTtime" value. */
  private datePartOf(value: string): string {
    const i = value.indexOf('T');
    return i >= 0 ? value.slice(0, i) : value;
  }

  /** Formats a raw time string ("HH:mm[:ss]") using the configured format. */
  private formatTimeFromValue(time: string): string {
    const [h, m, ss] = time.split(':').map(Number);
    return this.formatTime(h || 0, m || 0, ss || 0);
  }

  /** Formats hour/minute/second according to hour format and seconds option. */
  private formatTime(h: number, m: number, s: number): string {
    if (this.hourFormat() === '12') {
      const h12 = h % 12 || 12;
      const suffix = h < 12 ? ' AM' : ' PM';
      return `${String(h12).padStart(2, '0')}:${String(m).padStart(2, '0')}${suffix}`;
    }
    let label = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    if (this.showSeconds()) label += `:${String(s).padStart(2, '0')}`;
    return label;
  }

  /** Formats a Date as a YYYY-MM-DD ISO string. */
  private toISODate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      '0',
    )}-${String(date.getDate()).padStart(2, '0')}`;
  }

  /** Whether the given day matches the currently selected date. */
  isSelectedDay(day: number): boolean {
    return (
      this.selectedYear() === this.viewYear() &&
      this.selectedMonth() === this.viewMonth() &&
      this.selectedDay() === day
    );
  }

  /** Hours available in the time selector ('12' maps to 0..11 or 12..23). */
  hoursRange(): number[] {
    if (this.hourFormat() === '12') {
      const oneToTwelve = Array.from({ length: 12 }, (_, i) => i + 1);
      return this.viewMeridiem() === 'PM'
        ? oneToTwelve.map((h) => (h === 12 ? 12 : h + 12))
        : oneToTwelve.map((h) => (h === 12 ? 0 : h));
    }
    return Array.from({ length: 24 }, (_, i) => i);
  }

  /** Minutes available in the time selector, stepped by `minuteStep`. */
  minutesRange(): number[] {
    const step = this.minuteStep();
    return Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);
  }

  /** Seconds available in the time selector (0..59). */
  secondsRange(): number[] {
    return Array.from({ length: 60 }, (_, i) => i);
  }

  /** Formats an hour for display in the selector (12-hour aware). */
  hourDisplay(hour: number): string {
    if (this.hourFormat() === '12') {
      return String(hour % 12 || 12).padStart(2, '0');
    }
    return String(hour).padStart(2, '0');
  }

  /** Pads a minute value with a leading zero. */
  minutesLabel(value: number): string {
    return String(value).padStart(2, '0');
  }

  /** Whether the given day is today's date. */
  isToday(day: number): boolean {
    const now = new Date();
    return (
      this.viewYear() === now.getFullYear() &&
      this.viewMonth() === now.getMonth() &&
      day === now.getDate()
    );
  }

  /** Whether the given month matches the selected month and year. */
  isSelectedMonth(monthIndex: number): boolean {
    return (
      this.selectedYear() === this.viewYear() &&
      this.selectedMonth() === monthIndex
    );
  }

  isCurrentMonth(monthIndex: number): boolean {
    const now = new Date();
    return (
      this.viewYear() === now.getFullYear() && monthIndex === now.getMonth()
    );
  }

  isSelectedYear(year: number): boolean {
    return this.selectedYear() === year;
  }

  isCurrentYear(year: number): boolean {
    return new Date().getFullYear() === year;
  }

  writeValue(value: any): void {
    this._value.set(value || null);
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabledState.set(isDisabled);
    this.cdr.markForCheck();
  }
}
