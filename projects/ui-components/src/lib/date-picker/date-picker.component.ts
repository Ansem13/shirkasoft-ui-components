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

export type DatePickerView = 'date' | 'month' | 'year';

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

  id = input<string>('');
  view = input<DatePickerView>('date');
  label = input<string>('');
  placeholder = input<string>('');
  formGroup = input<FormGroup | undefined>(undefined);
  control = input<FormControl | undefined>(undefined);
  disabled = input<boolean>(false);
  errorMessage = input<string>('');
  errorMessages = input<{ [key: string]: string }>({});
  minValue = input<string>('');
  maxValue = input<string>('');
  locale = input<string>('es');
  timeOnly = input<boolean>(false);
  showTime = input<boolean>(false);
  hourFormat = input<'12' | '24'>('24');
  showSeconds = input<boolean>(false);
  minuteStep = input<number>(1);

  isOpen = signal(false);
  viewYear = signal(new Date().getFullYear());
  viewMonth = signal(new Date().getMonth());
  viewDecade = signal(Math.floor(new Date().getFullYear() / 10) * 10);
  viewHour = signal(0);
  viewMinute = signal(0);
  viewSecond = signal(0);
  viewMeridiem = signal<'AM' | 'PM'>('AM');
  private pendingDate = signal<string | null>(null);

  private _value = signal<string | null>(null);
  private _disabledState = signal<boolean>(false);
  private subscribed = signal(false);
  private valueSubscribed = signal(false);
  private errorTracker = signal(0);
  hadError = signal(false);

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  value = computed(() => this._value());

  isDisabled = computed(() => this.disabled() || this._disabledState());

  actualControl = computed(() => {
    const ctrl = this.control();
    if (ctrl) return ctrl;
    const fg = this.formGroup();
    const lbl = this.label();
    if (fg && lbl) return fg.get(lbl) as FormControl;
    return undefined;
  });

  shouldShowError = computed(() => {
    this.errorTracker();
    const ctrl = this.actualControl();
    return ctrl?.invalid && (ctrl?.dirty || ctrl?.touched);
  });

  wasFixedError = computed(() => {
    this.errorTracker();
    const ctrl = this.actualControl();
    return this.hadError() && ctrl?.valid && ctrl?.touched;
  });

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

  displayedDate = computed(() => {
    if (this.timeOnly()) return null;
    const value = this.pendingDate();
    if (value) return value;
    const current = this._value();
    if (!current) return null;
    return this.datePartOf(current);
  });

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

  monthNames = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.locale(), { month: 'short' });
    return Array.from({ length: 12 }, (_, i) => {
      const name = fmt.format(new Date(2000, i, 1)).replace('.', '');
      return name.charAt(0).toUpperCase() + name.slice(1);
    });
  });

  dayNames = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.locale(), { weekday: 'short' });
    return Array.from({ length: 7 }, (_, i) => {
      const name = fmt.format(new Date(2024, 0, i + 1));
      return name.charAt(0).toUpperCase() + name.slice(1, 3);
    });
  });

  daysInMonth = computed(() => {
    return new Date(this.viewYear(), this.viewMonth() + 1, 0).getDate();
  });

  firstDayOfMonth = computed(() => {
    return new Date(this.viewYear(), this.viewMonth(), 1).getDay();
  });

  calendarDays = computed(() => {
    const totalDays = this.daysInMonth();
    const firstDay = this.firstDayOfMonth();
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let i = 1; i <= totalDays; i++) days.push(i);
    return days;
  });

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

  selectedYear = computed(() => {
    const value = this.displayedDate();
    return value ? Number(value.split('-')[0]) : null;
  });

  selectedMonth = computed(() => {
    const value = this.displayedDate();
    return value ? Number(value.split('-')[1]) - 1 : null;
  });

  selectedDay = computed(() => {
    const value = this.displayedDate();
    return value && this.view() === 'date' ? Number(value.split('-')[2]) : null;
  });

  decadeYears = computed(() => {
    const start = this.viewDecade();
    return Array.from({ length: 12 }, (_, i) => start + i);
  });

  years: number[] = [];

  constructor() {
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

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) return;
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.close();
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.close();
  }

  toggle(): void {
    if (this.isDisabled()) return;
    if (this.isOpen()) {
      this.close();
    } else {
      this.syncViewToValue();
      this.isOpen.set(true);
    }
  }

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

  close(): void {
    if (!this.isOpen()) return;
    this.isOpen.set(false);
    this.onTouched();
    const ctrl = this.actualControl();
    if (ctrl) ctrl.markAsTouched();
    this.errorTracker.update((v) => v + 1);
    if (ctrl?.invalid && ctrl?.touched) this.hadError.set(true);
  }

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

  selectMonth(monthIndex: number): void {
    const value = `${this.viewYear()}-${String(monthIndex + 1).padStart(2, '0')}`;
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }

  selectYear(year: number): void {
    const value = String(year);
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }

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

  onHourChange(event: Event): void {
    this.viewHour.set(Number((event.target as HTMLSelectElement).value));
  }

  onMinuteChange(event: Event): void {
    this.viewMinute.set(Number((event.target as HTMLSelectElement).value));
  }

  onSecondChange(event: Event): void {
    this.viewSecond.set(Number((event.target as HTMLSelectElement).value));
  }

  meridiem(): 'AM' | 'PM' {
    return this.viewMeridiem();
  }

  onMeridiemChange(event: Event): void {
    this.viewMeridiem.set((event.target as HTMLSelectElement).value as 'AM' | 'PM');
  }

  private datePartOf(value: string): string {
    const i = value.indexOf('T');
    return i >= 0 ? value.slice(0, i) : value;
  }

  private formatTimeFromValue(time: string): string {
    const [h, m, ss] = time.split(':').map(Number);
    return this.formatTime(h || 0, m || 0, ss || 0);
  }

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

  private toISODate(date: Date): string {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
      2,
      '0',
    )}-${String(date.getDate()).padStart(2, '0')}`;
  }

  isSelectedDay(day: number): boolean {
    return (
      this.selectedYear() === this.viewYear() &&
      this.selectedMonth() === this.viewMonth() &&
      this.selectedDay() === day
    );
  }

  hoursRange(): number[] {
    if (this.hourFormat() === '12') {
      const oneToTwelve = Array.from({ length: 12 }, (_, i) => i + 1);
      return this.viewMeridiem() === 'PM'
        ? oneToTwelve.map((h) => (h === 12 ? 12 : h + 12))
        : oneToTwelve.map((h) => (h === 12 ? 0 : h));
    }
    return Array.from({ length: 24 }, (_, i) => i);
  }

  minutesRange(): number[] {
    const step = this.minuteStep();
    return Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);
  }

  secondsRange(): number[] {
    return Array.from({ length: 60 }, (_, i) => i);
  }

  hourDisplay(hour: number): string {
    if (this.hourFormat() === '12') {
      return String(hour % 12 || 12).padStart(2, '0');
    }
    return String(hour).padStart(2, '0');
  }

  minutesLabel(value: number): string {
    return String(value).padStart(2, '0');
  }

  isToday(day: number): boolean {
    const now = new Date();
    return (
      this.viewYear() === now.getFullYear() &&
      this.viewMonth() === now.getMonth() &&
      day === now.getDate()
    );
  }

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
