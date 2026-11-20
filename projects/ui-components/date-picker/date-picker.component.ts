import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  Injector,
  afterNextRender,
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
  untracked,
  viewChild,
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
import { PortalDirective } from 'shirkasoft-ui-components/utils';

/** Which granularity the picker edits: a day, a month or a year. */
export type DatePickerView = 'date' | 'week' | 'month' | 'year';

/** Which time selection mode the analog clock is in. */
export type ClockMode = 'hours' | 'minutes';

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
  imports: [CommonModule, ReactiveFormsModule, PortalDirective],
  templateUrl: './date-picker.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true,
    },
  ],
  styles: [
    `
      .clock-container {
        position: relative;
        width: 200px;
        height: 200px;
        margin: 0 auto;
      }
      .clock-face {
        width: 100%;
        height: 100%;
        border-radius: 50%;
        border: 2px solid var(--shk-surface-200);
        position: relative;
        background-color: var(--shk-surface-50);
      }
      :host-context(.dark) .clock-face,
      .dark .clock-face {
        border-color: var(--shk-surface-200);
        background-color: var(--shk-surface-100);
      }
      .clock-number {
        position: absolute;
        width: 32px;
        height: 32px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 12px;
        font-weight: 500;
        border-radius: 50%;
        transform: translate(-50%, -50%);
        cursor: pointer;
        transition: background-color 0.15s, color 0.15s;
        user-select: none;
        color: var(--shk-surface-700);
      }
      :host-context(.dark) .clock-number,
      .dark .clock-number {
        color: var(--shk-surface-700);
      }
      .clock-number:hover {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .clock-number:hover,
      .dark .clock-number:hover {
        background-color: var(--shk-surface-200);
      }
      .clock-number.selected {
        background-color: var(--shk-primary-500);
        color: white;
      }
      .clock-number.current {
        font-weight: 700;
      }
      .clock-hand {
        position: absolute;
        bottom: 50%;
        left: 50%;
        width: 2px;
        background-color: var(--shk-primary-500);
        transform-origin: bottom center;
        border-radius: 1px;
        pointer-events: none;
        transition: transform 0.2s ease-out;
      }
      .clock-center {
        position: absolute;
        top: 50%;
        left: 50%;
        width: 8px;
        height: 8px;
        border-radius: 50%;
        background-color: var(--shk-primary-500);
        transform: translate(-50%, -50%);
        pointer-events: none;
        z-index: 2;
      }
      .clock-minute-marker {
        position: absolute;
        width: 1px;
        height: 8px;
        background-color: var(--shk-surface-300);
        top: 6px;
        left: 50%;
        transform-origin: center 94px;
      }
      :host-context(.dark) .clock-minute-marker,
      .dark .clock-minute-marker {
        background-color: var(--shk-surface-400);
      }
      .clock-minute-marker.major {
        width: 2px;
        height: 12px;
        background-color: var(--shk-surface-400);
      }
      :host-context(.dark) .clock-minute-marker.major,
      .dark .clock-minute-marker.major {
        background-color: var(--shk-surface-500);
      }
      .clock-mode-toggle {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        margin-top: 0.75rem;
      }
      .clock-mode-btn {
        padding: 0.25rem 0.75rem;
        font-size: 0.75rem;
        font-weight: 500;
        border-radius: 9999px;
        cursor: pointer;
        transition: background-color 0.15s, color 0.15s;
        border: none;
        background: transparent;
        color: var(--shk-surface-500);
      }
      :host-context(.dark) .clock-mode-btn,
      .dark .clock-mode-btn {
        color: var(--shk-surface-400);
      }
      .clock-mode-btn.active {
        background-color: var(--shk-primary-500);
        color: white;
      }
      .clock-mode-btn:hover:not(.active) {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .clock-mode-btn:hover:not(.active),
      .dark .clock-mode-btn:hover:not(.active) {
        background-color: var(--shk-surface-200);
      }
      .date-input-field {
        width: 100%;
        padding: 0.5rem 0.75rem;
        padding-right: 2.5rem;
        font-size: 0.875rem;
        border-radius: 0.5rem;
        outline: none;
        transition: border-color 0.15s, box-shadow 0.15s;
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-700);
        border: 1px solid var(--shk-surface-200);
      }
      :host-context(.dark) .date-input-field,
      .dark .date-input-field {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-700);
        border-color: var(--shk-surface-200);
      }
      .date-input-field::placeholder {
        color: var(--shk-surface-400);
      }
      :host-context(.dark) .date-input-field::placeholder,
      .dark .date-input-field::placeholder {
        color: var(--shk-surface-400);
      }
      .date-input-field:focus {
        border-color: var(--shk-primary-500);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--shk-primary-500) 22%, transparent);
      }
      .date-input-field:disabled {
        background-color: var(--shk-surface-100);
        border-color: var(--shk-surface-200);
        color: var(--shk-surface-500);
        cursor: not-allowed;
      }
      :host-context(.dark) .date-input-field:disabled,
      .dark .date-input-field:disabled {
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-400);
      }
      /* Also qualified with the dark selectors so the red border wins over
         the dark-theme border color (same specificity, declared later). */
      .date-input-field.input-error,
      :host-context(.dark) .date-input-field.input-error,
      .dark .date-input-field.input-error {
        border-color: var(--shk-error-500);
      }
      .date-input-field.input-error:focus,
      :host-context(.dark) .date-input-field.input-error:focus,
      .dark .date-input-field.input-error:focus {
        border-color: var(--shk-error-500);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--shk-error-500) 22%, transparent);
      }
      .date-input-field.input-valid,
      :host-context(.dark) .date-input-field.input-valid,
      .dark .date-input-field.input-valid {
        border-color: #22c55e;
      }
      .date-input-field.input-valid:focus,
      :host-context(.dark) .date-input-field.input-valid:focus,
      .dark .date-input-field.input-valid:focus {
        border-color: #22c55e;
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
      }
      .date-input-field {
        text-overflow: ellipsis;
      }
    `,
  ],
})
export class DatePickerComponent implements ControlValueAccessor {
  private elementRef = inject(ElementRef);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);
  private injector = inject(Injector);
  private transloco = inject(TranslocoService);

  /** HTML id for the input (for label/for pairing). */
  id = input<string>('');
  /** Granularity of the picker ('date' | 'week' | 'month' | 'year'). */
  view = input<DatePickerView>('date');
  /** First day of the week (0=Sunday ... 6=Saturday), used by week view. */
  weekStart = input<number>(0);
  /** Label shown above the input. */
  label = input<string>('');
  /** Placeholder of the input. */
  placeholder = input<string>('');
  /** FormGroup used to resolve the control from `controlName` (or `label`). */
  formGroup = input<FormGroup | undefined>(undefined);
  /** Name of the control inside `formGroup`. Takes precedence over `label`. */
  controlName = input<string>('');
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
  /**
   * Format of the value received from and emitted to the form control.
   * Tokens: YYYY, MM, DD, HH, mm, ss (e.g. 'DD-MM-YYYY', 'DD/MM/YYYY HH:mm').
   * Empty (default) keeps the ISO format ('YYYY-MM-DD', 'YYYY-MM', 'YYYY',
   * 'YYYY-MM-DDTHH:mm', 'HH:mm').
   */
  valueFormat = input<string>('');

  /** Overlay (backdrop + calendar), rendered in <body> while open (shkPortal). */
  private overlay = viewChild<ElementRef>('overlay');
  /** Field the calendar is anchored to. */
  private anchor = viewChild<ElementRef>('anchor');
  /** Calendar panel, measured to place it below or above the field. */
  private panel = viewChild<ElementRef>('panel');
  /** Fixed position of the calendar next to its field (null until measured). */
  panelPosition = signal<{ top: number; left: number } | null>(null);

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
  /**
   * AM/PM of the hour being edited. Derived from `viewHour` so it can never
   * drift from it; use `setMeridiem()` to switch halves of the day.
   */
  viewMeridiem = computed<'AM' | 'PM'>(() => (this.viewHour() >= 12 ? 'PM' : 'AM'));
  /** Date part selected but not yet committed until the time is confirmed. */
  private pendingDate = signal<string | null>(null);
  /** Selected year during the selection flow (year -> month -> day). */
  selectedYearValue = signal<number | null>(null);
  /** Selected month during the selection flow. */
  selectedMonthValue = signal<number | null>(null);

  /** Analog clock mode: 'hours' or 'minutes'. */
  clockMode = signal<ClockMode>('hours');
  /** Internal view state for drill-down navigation (separates from input `view`). */
  currentView = signal<DatePickerView>('year');
  /** Whether the user is typing in the input field. */
  isTyping = signal(false);
  /** The raw text being typed by the user. */
  typedValue = signal('');
  /** Whether the typed value is valid. */
  typingValid = signal<boolean | null>(null);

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
    if (!fg) return undefined;
    const name = this.controlName() || this.label();
    if (!name) return undefined;
    return (fg.get(name) as FormControl) ?? undefined;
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
    } else if (v === 'week') {
      const start = new Date(datePart + 'T12:00:00');
      label = this.formatWeekRange(
        start,
        new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6),
      );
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

  /** Weeks of the viewed month (rows aligned to `weekStart`), for week view. */
  monthWeeks = computed(() => {
    const year = this.viewYear();
    const month = this.viewMonth();
    const ws = this.weekStart();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    const anchor = new Date(
      first.getFullYear(),
      first.getMonth(),
      first.getDate() - ((first.getDay() - ws + 7) % 7),
    );
    const weeks: { index: number; start: Date; end: Date; range: string }[] = [];
    let cursor = anchor;
    let index = 0;
    while (cursor.getTime() <= last.getTime()) {
      index++;
      const start = cursor;
      const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6);
      weeks.push({ index, start, end, range: this.formatWeekRange(start, end) });
      cursor = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7);
    }
    return weeks;
  });

  /** Localized range label for a week (e.g. '2 — 8 feb'). */
  formatWeekRange(start: Date, end: Date): string {
    const loc = this.locale();
    const dayFmt = new Intl.DateTimeFormat(loc, { day: 'numeric' });
    const monthFmt = new Intl.DateTimeFormat(loc, { month: 'short' });
    const startLabel = `${dayFmt.format(start)} ${monthFmt.format(start).replace('.', '')}`;
    if (start.getMonth() !== end.getMonth() || start.getFullYear() !== end.getFullYear()) {
      const year = start.getFullYear() !== end.getFullYear() ? ` ${end.getFullYear()}` : '';
      return `${startLabel} — ${dayFmt.format(end)} ${monthFmt.format(end).replace('.', '')}${year}`;
    }
    return `${startLabel} — ${dayFmt.format(end)}`;
  }

  /** Localized label for a week row ('Semana N' / 'Week N'). */
  weekLabel(index: number): string {
    return this.locale() === 'en' ? `Week ${index}` : `Semana ${index}`;
  }

  /** Whether the prev navigation button is allowed by `minValue`. */
  canGoPrev = computed(() => {
    const v = this.currentView();
    const min = this.minValue();
    if (v === 'date' || v === 'week') {
      if (!min) return true;
      const prev = new Date(this.viewYear(), this.viewMonth() - 1, 1);
      return prev >= new Date(min + 'T12:00:00');
    }
    if (v === 'month') {
      const minY = min ? Number(min.split('-')[0]) : undefined;
      return minY === undefined || this.viewYear() > minY;
    }
    // year view
    const minY = min ? Number(min.split('-')[0]) : undefined;
    return minY === undefined || this.viewYear() > minY;
  });

  /** Whether the next navigation button is allowed by `maxValue`. */
  canGoNext = computed(() => {
    const v = this.currentView();
    const max = this.maxValue();
    if (v === 'date' || v === 'week') {
      if (!max) return true;
      const next = new Date(this.viewYear(), this.viewMonth() + 1, 1);
      return next <= new Date(max + 'T12:00:00');
    }
    if (v === 'month') {
      const maxY = max ? Number(max.split('-')[0]) : undefined;
      return maxY === undefined || this.viewYear() < maxY;
    }
    // year view
    const maxY = max ? Number(max.split('-')[0]) : undefined;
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

  /** Angle (in degrees) of the analog clock hand based on current mode. */
  clockHandAngle = computed(() => {
    if (this.clockMode() === 'hours') {
      const h = this.viewHour();
      const display = this.hourFormat() === '12' ? h % 12 || 12 : h % 12 || 12;
      return (display % 12) * 30;
    }
    return this.viewMinute() * 6;
  });

  /** Hours to display on the analog clock face (1-12). */
  clockHours = computed(() => Array.from({ length: 12 }, (_, i) => i + 1));

  /** Minutes to display on the analog clock face (0-55, step 5). */
  clockMinutes = computed(() => Array.from({ length: 12 }, (_, i) => i * 5));

  /** The input format string based on locale. */
  inputFormat = computed(() => {
    const loc = this.locale();
    return loc === 'en' ? 'MM/DD/YYYY' : 'DD/MM/YYYY';
  });

  /** (Unused legacy placeholder) plain year list. */
  years: number[] = [];

  constructor() {
    // Scroll de la pagina o de cualquier contenedor (modal, tabla...): el
    // calendario sigue a su campo. En captura porque el scroll no burbujea.
    const doc = this.elementRef.nativeElement.ownerDocument as Document;
    const onScroll = () => this.onViewportChange();
    doc.addEventListener('scroll', onScroll, true);
    this.destroyRef.onDestroy(() => doc.removeEventListener('scroll', onScroll, true));

    // Cada vista (anio, mes, dia, hora) tiene otro alto: se recoloca al cambiar.
    effect(() => {
      this.currentView();
      this.clockMode();
      if (untracked(() => this.isOpen())) this.schedulePosition();
    });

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
    const target = event.target as Node | null;
    const overlay = this.overlay()?.nativeElement as HTMLElement | undefined;
    if (!this.elementRef.nativeElement.contains(target) && !overlay?.contains(target)) {
      this.close();
    }
  }

  /** Keeps the calendar next to its field when the page scrolls or resizes. */
  @HostListener('window:resize')
  onViewportChange(): void {
    if (this.isOpen()) this.positionPanel();
  }

  /**
   * Positions the panel right after Angular renders it. A bare
   * requestAnimationFrame can run before the render (e.g. with eventCoalescing),
   * find no panel and leave the calendar hidden forever.
   */
  private schedulePosition(): void {
    afterNextRender(() => this.positionPanel(), { injector: this.injector });
  }

  /**
   * Places the calendar right below the field; above it when there is no room
   * below, and always inside the viewport (8px margin).
   */
  private positionPanel(): void {
    const anchor = this.anchor()?.nativeElement as HTMLElement | undefined;
    const panel = this.panel()?.nativeElement as HTMLElement | undefined;
    if (!anchor || !panel) return;
    const margin = 8;
    const gap = 4;
    const rect = anchor.getBoundingClientRect();
    const height = panel.offsetHeight;
    const width = panel.offsetWidth;
    let top = rect.bottom + gap;
    if (top + height > window.innerHeight - margin && rect.top - gap - height >= margin) {
      top = rect.top - gap - height;
    }
    top = Math.max(margin, Math.min(top, window.innerHeight - height - margin));
    const left = Math.max(margin, Math.min(rect.left, window.innerWidth - width - margin));
    this.panelPosition.set({ top, left });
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
      this.currentView.set(this.view() === 'week' ? 'week' : 'year');
      this.selectedYearValue.set(null);
      this.selectedMonthValue.set(null);
      this.clockMode.set('hours');
      this.isTyping.set(false);
      this.panelPosition.set(null);
      this.isOpen.set(true);
      // Se mide cuando el panel ya esta en el DOM (oculto hasta entonces).
      this.schedulePosition();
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
      this.viewDecade.set(Math.floor(Number(datePart) / 10) * 10);
    } else if (v === 'month') {
      this.viewYear.set(Number(datePart.split('-')[0]));
    } else if (v === 'week') {
      const d = new Date(datePart + 'T12:00:00');
      this.viewYear.set(d.getFullYear());
      this.viewMonth.set(d.getMonth());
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
    const v = this.currentView();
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
    const v = this.currentView();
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

  /** Selects a year - stores it and navigates to month selection. */
  selectYear(year: number): void {
    this.selectedYearValue.set(year);
    this.viewYear.set(year);
    this.currentView.set('month');
  }

  /** Selects a month - stores it and navigates to day selection. */
  selectMonth(monthIndex: number): void {
    this.selectedMonthValue.set(monthIndex);
    this.viewMonth.set(monthIndex);
    this.currentView.set('date');
  }

  /** Selects a day - completes the date selection. */
  selectDay(day: number): void {
    const year = this.selectedYearValue() ?? this.viewYear();
    const month = this.selectedMonthValue() ?? this.viewMonth();
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    const value = `${year}-${m}-${d}`;
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }

  /** Selects a week - emits its start date (YYYY-MM-DD). */
  selectWeek(start: Date): void {
    const value =
      `${start.getFullYear()}-` +
      `${String(start.getMonth() + 1).padStart(2, '0')}-` +
      `${String(start.getDate()).padStart(2, '0')}`;
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }
  private setValue(value: string, close = true): void {
    this._value.set(value);
    const output = this.toOutputValue(value);
    this.onChange(output);
    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.setValue(output);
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
    this.setMeridiem((event.target as HTMLSelectElement).value as 'AM' | 'PM');
  }

  /**
   * Switches the hour being edited to AM or PM keeping its 1-12 position
   * (e.g. 03:30 -> PM -> 15:30). Works for both hour formats: the clock face
   * only shows 12 positions, so this is how afternoon hours are reached.
   */
  setMeridiem(meridiem: 'AM' | 'PM'): void {
    const h = this.viewHour();
    if (meridiem === 'PM' && h < 12) this.viewHour.set(h + 12);
    else if (meridiem === 'AM' && h >= 12) this.viewHour.set(h - 12);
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

  /** Returns the position (x, y) for a clock number at the given index (0-11). */
  getClockNumberPosition(index: number): { x: number; y: number } {
    const angle = (index * 30 - 90) * (Math.PI / 180);
    const radius = 76;
    const x = 100 + radius * Math.cos(angle);
    const y = 100 + radius * Math.sin(angle);
    return { x, y };
  }

  /** Returns the position (x, y) for a minute marker at the given index (0-59). */
  getMinuteMarkerPosition(index: number): { x: number; y: number; rotation: number } {
    const angle = (index * 6 - 90) * (Math.PI / 180);
    const radius = 88;
    const x = 100 + radius * Math.cos(angle);
    const y = 100 + radius * Math.sin(angle);
    return { x, y, rotation: index * 6 };
  }

  /** Handles click on the analog clock face. */
  onClockClick(event: MouseEvent, mode: 'hours' | 'minutes'): void {
    const target = event.currentTarget as HTMLElement;
    const rect = target.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = event.clientX - centerX;
    const dy = event.clientY - centerY;
    let angle = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
    if (angle < 0) angle += 360;

    if (mode === 'hours') {
      let hour = Math.round(angle / 30) % 12;
      if (hour === 0) hour = 12;
      // Same rule for both formats: the face has 12 positions and the AM/PM
      // toggle picks the half of the day (12 AM = 00, 12 PM = 12).
      const actualHour = (hour % 12) + (this.viewMeridiem() === 'PM' ? 12 : 0);
      this.viewHour.set(actualHour);
      this.clockMode.set('minutes');
    } else {
      const minute = Math.round(angle / 6) % 60;
      const stepped = Math.round(minute / this.minuteStep()) * this.minuteStep();
      this.viewMinute.set(stepped % 60);
    }
  }

  /** Switches the clock mode between hours and minutes. */
  toggleClockMode(): void {
    this.clockMode.update((m) => (m === 'hours' ? 'minutes' : 'hours'));
  }

  /** Whether the given hour number matches the current selection on the clock face. */
  isClockHourSelected(hour12: number): boolean {
    const h = this.viewHour();
    if (this.hourFormat() === '12') {
      const display = h % 12 || 12;
      return display === hour12;
    }
    const display = h % 12 || 12;
    return display === hour12;
  }

  /** Whether the given minute value matches the current selection. */
  isClockMinuteSelected(minute: number): boolean {
    return this.viewMinute() === minute;
  }

  /** Formats the clock display time for the header above the clock. */
  clockDisplayTime(): string {
    return this.formatTime(this.viewHour(), this.viewMinute(), this.viewSecond());
  }

  /** Returns SVG line coordinates for a clock hand from center to angle. */
  clockHandLine(length: number = 60): { x2: number; y2: number } {
    const angle = this.clockHandAngle();
    // clockHandAngle: 0=12h, 90=3h, 180=6h, 270=9h
    // SVG cos/sin: 0=3h, 90=6h, 180=9h, 270=12h → offset -90°
    const rad = ((angle - 90) * Math.PI) / 180;
    return {
      x2: 100 + length * Math.cos(rad),
      y2: 100 + length * Math.sin(rad),
    };
  }

  /** Returns SVG text position for a clock number at the given index (0-11). */
  clockNumberPos(index: number): { x: number; y: number } {
    const angle = ((index % 12) * 30 - 90) * (Math.PI / 180);
    return {
      x: 100 + 68 * Math.cos(angle),
      y: 100 + 68 * Math.sin(angle),
    };
  }

  /** Returns SVG text position for a minute label at the given minute (0-55). */
  clockMinutePos(minute: number): { x: number; y: number } {
    const angle = (minute * 6 - 90) * (Math.PI / 180);
    return {
      x: 100 + 68 * Math.cos(angle),
      y: 100 + 68 * Math.sin(angle),
    };
  }

  /** Returns SVG line coordinates for a minute marker. */
  clockMinuteMarker(i: number): { x1: number; y1: number; x2: number; y2: number } {
    const angle = (i * 6 - 90) * (Math.PI / 180);
    const outerR = 84;
    const innerR = i % 5 === 0 ? 78 : 82;
    return {
      x1: 100 + outerR * Math.cos(angle),
      y1: 100 + outerR * Math.sin(angle),
      x2: 100 + innerR * Math.cos(angle),
      y2: 100 + innerR * Math.sin(angle),
    };
  }

  /** Drills down from year view to month view for the selected year. */
  drillDownToMonth(year: number): void {
    this.selectedYearValue.set(year);
    this.viewYear.set(year);
    this.currentView.set('month');
  }

  /** Drills down from month view to date view for the selected month. */
  drillDownToDate(monthIndex: number): void {
    this.selectedMonthValue.set(monthIndex);
    this.viewMonth.set(monthIndex);
    this.currentView.set('date');
  }

  /** Goes back one level in drill-down navigation. */
  drillUp(): void {
    const v = this.currentView();
    if (v === 'date') {
      this.selectedMonthValue.set(null);
      this.currentView.set('month');
    } else if (v === 'month') {
      this.selectedYearValue.set(null);
      this.currentView.set('year');
    }
  }

  /** Returns to the initial view (year selection). */
  drillToInitial(): void {
    this.selectedYearValue.set(null);
    this.selectedMonthValue.set(null);
    this.currentView.set('year');
  }

  /** Formats input placeholder based on locale. */
  inputPlaceholder(): string {
    if (this.timeOnly()) return this.inputFormat();
    if (this.view() === 'year') return 'YYYY';
    if (this.view() === 'month') return 'MM/YYYY';
    if (this.view() === 'week') {
      return this.locale() === 'en' ? 'Week · MM/YYYY' : 'Semana · MM/YYYY';
    }
    return this.inputFormat();
  }

  /** Handles text input in the date field. */
  onInputText(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.typedValue.set(value);
    this.typingValid.set(null);
  }

  /** Handles focus on the input field. */
  onInputFocus(): void {
    this.isTyping.set(true);
    const val = this._value();
    if (val) {
      if (this.timeOnly()) {
        this.typedValue.set(val);
      } else {
        this.typedValue.set(val);
      }
    } else {
      this.typedValue.set('');
    }
    this.typingValid.set(null);
  }

  /** Validates and commits the typed value on blur or Enter. */
  onInputBlur(): void {
    const text = this.typedValue().trim();
    if (!text) {
      this.isTyping.set(false);
      return;
    }
    const parsed = this.parseTypedDate(text);
    if (parsed) {
      this.setValue(parsed);
      this.typingValid.set(true);
    } else {
      this.typingValid.set(false);
      setTimeout(() => this.typingValid.set(null), 1500);
    }
    this.isTyping.set(false);
  }

  /** Cancels typing and reverts to the previous value. */
  cancelTyping(): void {
    this.isTyping.set(false);
    this.typedValue.set('');
    this.typingValid.set(null);
  }

  /** Parses a typed date string according to the locale format. */
  private parseTypedDate(text: string): string | null {
    const clean = text.replace(/[\/\-\.\s]/g, '/').trim();
    const parts = clean.split('/').filter(Boolean);

    if (this.timeOnly()) {
      return this.parseTimeOnly(clean);
    }

    if (this.view() === 'week') return null;

    if (this.view() === 'year') {
      const y = Number(parts[0]);
      if (parts.length === 1 && y >= 1900 && y <= 2100) return String(y);
      return null;
    }

    if (this.view() === 'month') {
      if (parts.length === 2) {
        let m: number, y: number;
        if (this.locale() === 'en') {
          m = Number(parts[0]);
          y = Number(parts[1]);
        } else {
          m = Number(parts[0]);
          y = Number(parts[1]);
        }
        if (m >= 1 && m <= 12 && y >= 1900 && y <= 2100) {
          return `${y}-${String(m).padStart(2, '0')}`;
        }
      }
      return null;
    }

    // date view
    if (parts.length >= 3) {
      let d: number, m: number, y: number;
      if (this.locale() === 'en') {
        m = Number(parts[0]);
        d = Number(parts[1]);
        y = Number(parts[2]);
      } else {
        d = Number(parts[0]);
        m = Number(parts[1]);
        y = Number(parts[2]);
      }
      if (y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31) {
        const date = new Date(y, m - 1, d);
        if (date.getMonth() === m - 1 && date.getDate() === d) {
          let result = `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          if (this.showTime()) {
            const time = `${String(this.viewHour()).padStart(2, '0')}:${String(this.viewMinute()).padStart(2, '0')}`;
            result += `T${time}`;
          }
          return result;
        }
      }
    }
    return null;
  }

  /** Parses time-only input. */
  private parseTimeOnly(text: string): string | null {
    const clean = text.replace(/[\.]/g, ':').trim();
    const parts = clean.split(':').filter(Boolean);
    if (parts.length >= 2) {
      let h = Number(parts[0]);
      const m = Number(parts[1]);
      const s = parts.length >= 3 ? Number(parts[2]) : 0;
      if (this.hourFormat() === '12') {
        const isPM = /pm/i.test(text);
        const isAM = /am/i.test(text);
        if (isPM && h < 12) h += 12;
        if (isAM && h === 12) h = 0;
      }
      if (h >= 0 && h <= 23 && m >= 0 && m <= 59 && s >= 0 && s <= 59) {
        let result = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
        if (this.showSeconds()) result += `:${String(s).padStart(2, '0')}`;
        return result;
      }
    }
    return null;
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

  /** ISO date (YYYY-MM-DD) of the week start containing the given date. */
  private weekStartISO(date: Date): string {
    const ws = this.weekStart();
    const start = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate() - ((date.getDay() - ws + 7) % 7),
    );
    return (
      `${start.getFullYear()}-` +
      `${String(start.getMonth() + 1).padStart(2, '0')}-` +
      `${String(start.getDate()).padStart(2, '0')}`
    );
  }

  /** Whether the given week row contains the displayed/selected date. */
  isSelectedWeek(start: Date): boolean {
    const date = this.displayedDate();
    if (!date) return false;
    return this.weekStartISO(new Date(date + 'T12:00:00')) === this.weekStartISO(start);
  }

  /** Whether the given week row contains today's date. */
  isCurrentWeek(start: Date): boolean {
    return this.weekStartISO(new Date()) === this.weekStartISO(start);
  }

  /** Whether the given month matches the selected month and year. */
  isSelectedMonth(monthIndex: number): boolean {
    return this.selectedMonthValue() === monthIndex;
  }

  isCurrentMonth(monthIndex: number): boolean {
    const now = new Date();
    return this.viewYear() === now.getFullYear() && monthIndex === now.getMonth();
  }

  isSelectedYear(year: number): boolean {
    return this.selectedYearValue() === year;
  }

  isCurrentYear(year: number): boolean {
    return new Date().getFullYear() === year;
  }

  writeValue(value: any): void {
    this._value.set(this.normalizeValue(value));
  }

  /**
   * Normalizes an incoming value to the internal ISO string format expected
   * for the current configuration:
   * - date/week: "YYYY-MM-DD" (or "YYYY-MM-DDTHH:mm[:ss]" with showTime)
   * - month: "YYYY-MM"
   * - year: "YYYY"
   * - timeOnly: "HH:mm[:ss]"
   *
   * Accepts ISO strings, `Date` objects, timestamps and day-first strings
   * ("DD-MM-YYYY", "DD/MM/YYYY", "DD.MM.YYYY"; month-first when locale is
   * 'en'). Values that cannot be interpreted are discarded (returns null)
   * instead of breaking the formatted label.
   */
  private normalizeValue(value: any): string | null {
    if (value === null || value === undefined || value === '') return null;

    if (value instanceof Date || typeof value === 'number') {
      const d = new Date(value);
      return isNaN(d.getTime()) ? this.invalidValue(value) : this.fromDate(d);
    }

    if (typeof value !== 'string') return this.invalidValue(value);

    const str = value.trim();
    if (!str) return null;

    if (this.valueFormat()) {
      const parsed = this.parseWithFormat(str, this.valueFormat());
      if (parsed) return parsed;
    }

    if (this.timeOnly()) {
      const time = str.includes('T') ? str.split('T')[1] : str;
      const m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(time);
      if (!m) return this.invalidValue(value);
      return this.buildTime(Number(m[1]), Number(m[2]), Number(m[3] ?? 0));
    }

    const [rawDate, rawTime] = str.split(/[T\s]/);
    const parts = rawDate.split(/[-\/.]/).filter(Boolean);
    let y: number;
    let mo = 1;
    let d = 1;

    if (parts.length === 1 && /^\d{4}$/.test(parts[0])) {
      // "YYYY"
      y = Number(parts[0]);
    } else if (parts.length === 2) {
      // "YYYY-MM" or "MM-YYYY"
      if (parts[0].length === 4) {
        y = Number(parts[0]);
        mo = Number(parts[1]);
      } else {
        mo = Number(parts[0]);
        y = Number(parts[1]);
      }
    } else if (parts.length === 3) {
      if (parts[0].length === 4) {
        // "YYYY-MM-DD"
        [y, mo, d] = parts.map(Number);
      } else if (this.locale() === 'en') {
        // "MM-DD-YYYY"
        [mo, d, y] = parts.map(Number);
      } else {
        // "DD-MM-YYYY"
        [d, mo, y] = parts.map(Number);
      }
    } else {
      return this.invalidValue(value);
    }

    const date = new Date(y, mo - 1, d);
    if (
      isNaN(date.getTime()) ||
      date.getFullYear() !== y ||
      date.getMonth() !== mo - 1 ||
      date.getDate() !== d
    ) {
      return this.invalidValue(value);
    }

    const t = rawTime ? /^(\d{1,2}):(\d{2})(?::(\d{2}))?/.exec(rawTime) : null;
    if (t) {
      date.setHours(Number(t[1]), Number(t[2]), Number(t[3] ?? 0));
    }
    return this.fromDate(date, !!t);
  }

  /** Matches the tokens supported by `valueFormat`. */
  private static readonly FORMAT_TOKENS = /YYYY|MM|DD|HH|mm|ss/g;

  /**
   * Parses a string using the `valueFormat` pattern and returns the internal
   * ISO value, or null if it does not match.
   */
  private parseWithFormat(str: string, format: string): string | null {
    const tokens: string[] = [];
    const pattern = format
      .split(DatePickerComponent.FORMAT_TOKENS)
      .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const found = format.match(DatePickerComponent.FORMAT_TOKENS) ?? [];
    let source = pattern[0];
    found.forEach((tok, i) => {
      tokens.push(tok);
      source += (tok === 'YYYY' ? '(\\d{4})' : '(\\d{1,2})') + pattern[i + 1];
    });

    const match = new RegExp(`^${source}$`).exec(str);
    if (!match) return null;

    const get = (tok: string, def: number) => {
      const i = tokens.indexOf(tok);
      return i >= 0 ? Number(match[i + 1]) : def;
    };
    const now = new Date();
    const y = get('YYYY', now.getFullYear());
    const mo = get('MM', 1);
    const d = get('DD', 1);
    const h = get('HH', 0);
    const mi = get('mm', 0);
    const s = get('ss', 0);

    if (h > 23 || mi > 59 || s > 59) return null;
    const date = new Date(y, mo - 1, d, h, mi, s);
    if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) {
      return null;
    }
    return this.fromDate(date, tokens.includes('HH'));
  }

  /** Converts the internal ISO value to the configured `valueFormat`. */
  private toOutputValue(value: string): string {
    const format = this.valueFormat();
    if (!format || !value) return value;

    let y = '', mo = '01', d = '01', h = '00', mi = '00', s = '00';
    if (this.timeOnly()) {
      [h, mi, s = '00'] = value.split(':');
    } else {
      const [datePart, timePart] = value.split('T');
      [y, mo = '01', d = '01'] = datePart.split('-');
      if (timePart) [h, mi, s = '00'] = timePart.split(':');
    }
    const map: Record<string, string> = {
      YYYY: y, MM: mo, DD: d, HH: h, mm: mi, ss: s,
    };
    return format.replace(DatePickerComponent.FORMAT_TOKENS, (tok) => map[tok]);
  }

  /** Builds the internal value from a Date according to the configuration. */
  private fromDate(date: Date, hasTime = true): string {
    if (this.timeOnly()) {
      return this.buildTime(date.getHours(), date.getMinutes(), date.getSeconds());
    }
    const iso = this.toISODate(date);
    const v = this.view();
    if (v === 'year') return iso.slice(0, 4);
    if (v === 'month') return iso.slice(0, 7);
    if (this.showTime() && hasTime) {
      return `${iso}T${this.buildTime(date.getHours(), date.getMinutes(), date.getSeconds())}`;
    }
    return iso;
  }

  /** Formats "HH:mm[:ss]" honoring the showSeconds option. */
  private buildTime(h: number, m: number, s: number): string {
    let time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    if (this.showSeconds()) time += `:${String(s).padStart(2, '0')}`;
    return time;
  }

  /** Warns about an unparseable value and discards it. */
  private invalidValue(value: unknown): null {
    console.warn('[shk-date-picker] Valor de fecha no válido, se ignora:', value);
    return null;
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
