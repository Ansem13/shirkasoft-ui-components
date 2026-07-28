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

  isOpen = signal(false);
  viewYear = signal(new Date().getFullYear());
  viewMonth = signal(new Date().getMonth());
  viewDecade = signal(Math.floor(new Date().getFullYear() / 10) * 10);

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

  displayLabel = computed(() => {
    const value = this._value();
    if (!value) return '';
    const v = this.view();

    if (v === 'year') {
      return value;
    }

    if (v === 'month') {
      const [y, m] = value.split('-').map(Number);
      const fmt = new Intl.DateTimeFormat(this.locale(), {
        month: 'long',
        year: 'numeric',
      });
      const label = fmt.format(new Date(y, m - 1, 1));
      return label.charAt(0).toUpperCase() + label.slice(1);
    }

    const fmt = new Intl.DateTimeFormat(this.locale(), {
      dateStyle: 'long',
    });
    return fmt.format(new Date(value + 'T12:00:00'));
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
    const value = this._value();
    return value ? Number(value.split('-')[0]) : null;
  });

  selectedMonth = computed(() => {
    const value = this._value();
    return value ? Number(value.split('-')[1]) - 1 : null;
  });

  selectedDay = computed(() => {
    const value = this._value();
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
      return;
    }
    if (v === 'year') {
      this.viewYear.set(Number(val));
    } else if (v === 'month') {
      this.viewYear.set(Number(val.split('-')[0]));
    } else {
      const d = new Date(val + 'T12:00:00');
      this.viewYear.set(d.getFullYear());
      this.viewMonth.set(d.getMonth());
    }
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
    this.setValue(value);
  }

  selectMonth(monthIndex: number): void {
    const value = `${this.viewYear()}-${String(monthIndex + 1).padStart(2, '0')}`;
    this.setValue(value);
  }

  selectYear(year: number): void {
    const value = String(year);
    this.setValue(value);
  }

  private setValue(value: string): void {
    this._value.set(value);
    this.onChange(value);
    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.setValue(value);
      ctrl.markAsDirty();
    }
    this.close();
  }

  isSelectedDay(day: number): boolean {
    return (
      this.selectedYear() === this.viewYear() &&
      this.selectedMonth() === this.viewMonth() &&
      this.selectedDay() === day
    );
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
