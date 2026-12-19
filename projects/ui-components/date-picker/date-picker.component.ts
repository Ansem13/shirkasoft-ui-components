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
  model,
  output,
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
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';
import {
  errorMessagesFromMap,
  PortalDirective,
  signalErrorsToMap,
} from 'shirkasoft-ui-components/utils';
import {
  ShkConfigService,
  ShkDateDisplayStyle,
  ShkLabels,
  formatDate,
  formatDateStyle,
  resolveDateFormat,
  typedDateLayout,
} from 'shirkasoft-ui-components/config';

/** Which granularity the picker edits: a day, a week, a month or a year. */
export type DatePickerView = 'date' | 'week' | 'month' | 'year';

/** @deprecated The analog clock was replaced by time columns; kept for compatibility. */
export type ClockMode = 'hours' | 'minutes';

/** Value of a range picker (each end uses `valueFormat`, ISO by default). */
export interface DateRangeValue {
  start: string;
  end: string;
}

/** One cell of the 6x7 day grid. */
export interface CalendarCell {
  /** ISO date (YYYY-MM-DD). */
  iso: string;
  /** Day of the month. */
  day: number;
  /** Whether the day belongs to the month being shown. */
  inMonth: boolean;
}

/** A month rendered in the panel (one in single mode, two in range mode). */
export interface CalendarMonth {
  year: number;
  month: number;
  cells: CalendarCell[];
}

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

let nextDatePickerId = 0;

/**
 * Date/time picker implemented as a ControlValueAccessor.
 *
 * - `view="date"` (default): opens straight on the day grid; ‹ › move month by
 *   month, clicking the title jumps to months/years, days of the neighbouring
 *   months are clickable, "Today" button and Cancel / Apply footer.
 * - `[range]="true"`: two months side by side to pick a start and end date.
 * - `view="week" | "month" | "year"`, `showTime`, `timeOnly`, `valueFormat`,
 *   min/max constraints and locale-aware labels.
 */
@Component({
  selector: 'shk-date-picker',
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
      /* ---------- Layout / wrapper ---------- */
      .shk-date-picker {
        position: relative;
        margin-bottom: 1rem;
      }
      .shk-date-picker-label {
        display: block;
        margin-bottom: 0.25rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-date-picker-required {
        margin-left: 0.25rem;
        font-weight: 700;
        color: var(--shk-required-color);
      }
      .shk-date-picker-control {
        position: relative;
      }
      .shk-date-picker-anchor {
        position: relative;
      }
      .shk-date-picker-toggle {
        position: absolute;
        right: 0.5rem;
        top: 50%;
        transform: translateY(-50%);
        padding: 0.25rem;
        color: var(--shk-surface-500);
        transition: color 0.15s ease;
      }
      .shk-date-picker-toggle:hover {
        color: var(--shk-surface-600);
      }
      .shk-date-picker-toggle:disabled {
        cursor: not-allowed;
      }
      .shk-date-picker-toggle svg {
        width: 1rem;
        height: 1rem;
      }
      .shk-date-picker-overlay {
        display: block;
      }
      .shk-date-picker-backdrop {
        position: fixed;
        inset: 0;
        z-index: 40;
      }
      .shk-date-picker-panel {
        position: fixed;
        z-index: 50;
        padding: 1rem;
      }
      .shk-dp-row {
        display: flex;
        align-items: stretch;
      }
      .shk-dp-months {
        display: flex;
        gap: 1.5rem;
      }
      .shk-dp-month {
        width: 16rem;
      }
      .shk-dp-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-bottom: 0.75rem;
      }
      .dp-nav svg {
        width: 1rem;
        height: 1rem;
      }
      .shk-dp-spacer {
        width: 2rem;
      }
      .shk-dp-mini-row {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.75rem;
      }
      .shk-dp-weekday-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
      }
      .shk-dp-days-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
      }
      .shk-dp-week-list > * + * {
        margin-top: 0.25rem;
      }
      .shk-dp-week-chip {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        padding-left: 0.75rem;
        padding-right: 0.75rem;
      }
      .shk-dp-week-label {
        font-weight: 500;
      }
      .shk-dp-week-range {
        font-size: 0.75rem;
        line-height: 1rem;
        opacity: 0.8;
      }
      .shk-dp-chips-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 0.25rem;
      }
      .shk-dp-time {
        display: flex;
        flex-direction: column;
      }
      .shk-dp-time-only {
        width: 16rem;
      }
      .shk-dp-time-side {
        width: 10rem;
        margin-left: 1.5rem;
      }
      .shk-dp-mini-input-center {
        text-align: center;
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .shk-dp-time-titles {
        display: flex;
      }
      .shk-dp-time-title {
        flex: 1;
      }
      .shk-dp-time-body {
        position: relative;
      }
      .shk-dp-time-body-only {
        height: 14rem;
      }
      .shk-dp-time-body-side {
        flex: 1;
        min-height: 12rem;
      }
      .shk-dp-time-cols {
        position: absolute;
        inset: 0;
        display: flex;
      }
      .shk-dp-footer {
        margin-top: 1rem;
        padding-top: 1rem;
        border-top: 1px solid var(--shk-surface-200);
      }
      .shk-dp-footer-range {
        display: flex;
        align-items: center;
        gap: 0.75rem;
      }
      .shk-dp-spacer-grow {
        flex: 1;
      }
      .shk-dp-mini-input-sm {
        width: 8rem !important;
      }
      .shk-dp-dash {
        color: var(--shk-surface-500);
      }
      .shk-dp-footer-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 0.75rem;
        width: 16rem;
        margin-left: auto;
      }
      .shk-date-picker-errors {
        margin-top: 0.25rem;
        max-height: 5rem;
        overflow-y: auto;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-error-500);
        scrollbar-width: thin;
        scrollbar-color: var(--shk-scrollbar-thumb) transparent;
      }
      .shk-date-picker-errors::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }
      .shk-date-picker-errors::-webkit-scrollbar-thumb {
        background: var(--shk-scrollbar-thumb);
        border-radius: 9999px;
        border: 2px solid transparent;
        background-clip: content-box;
      }
      .shk-date-picker-error-list {
        margin: 0;
        padding-left: 1rem;
        list-style: disc;
      }
      .shk-date-picker-error-list > li + li {
        margin-top: 0.25rem;
      }

      /* ---------- Panel ---------- */
      .dp-panel {
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.75rem;
        box-shadow: 0 12px 32px -8px rgb(0 0 0 / 0.18), 0 2px 6px rgb(0 0 0 / 0.06);
        color: var(--shk-surface-700);
      }
      .dark .dp-panel {
        background-color: var(--shk-surface-100);
      }
      .dp-nav {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        border-radius: 9999px;
        color: var(--shk-surface-500);
        transition: background-color 0.15s, color 0.15s;
      }
      .dp-nav:hover:not(:disabled) {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-800);
      }
      .dark .dp-nav:hover:not(:disabled) {
        background-color: var(--shk-surface-200);
      }
      .dp-nav:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      .dp-title {
        font-size: 0.875rem;
        font-weight: 600;
        padding: 0.25rem 0.5rem;
        border-radius: 0.375rem;
        color: var(--shk-surface-800);
        transition: background-color 0.15s;
      }
      button.dp-title:hover {
        background-color: var(--shk-surface-100);
      }
      .dark button.dp-title:hover {
        background-color: var(--shk-surface-200);
      }
      .dp-month-divider {
        position: relative;
      }
      .dp-month-divider::before {
        content: '';
        position: absolute;
        top: -1rem;
        bottom: 0;
        left: -0.75rem;
        border-left: 1px solid var(--shk-surface-200);
      }
      .dp-weekday {
        text-align: center;
        font-size: 0.75rem;
        font-weight: 500;
        color: var(--shk-surface-500);
        padding: 0.25rem 0;
      }

      /* ---------- Day cells ---------- */
      .dp-cell {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        height: 2.25rem;
      }
      /* Range band behind the days */
      .dp-cell.in-range::before,
      .dp-cell.range-start::before,
      .dp-cell.range-end::before {
        content: '';
        position: absolute;
        inset: 0.125rem 0;
        background-color: color-mix(in srgb, var(--shk-primary-500) 12%, transparent);
      }
      .dp-cell.range-start::before {
        left: 50%;
      }
      .dp-cell.range-end::before {
        right: 50%;
      }
      .dp-cell.range-start.range-end::before {
        display: none;
      }
      .dp-day {
        position: relative;
        z-index: 1;
        width: 2.125rem;
        height: 2.125rem;
        border-radius: 9999px;
        font-size: 0.8125rem;
        color: var(--shk-surface-700);
        transition: background-color 0.12s, color 0.12s;
      }
      .dp-day:hover:not(:disabled):not(.is-selected) {
        background-color: var(--shk-surface-100);
      }
      .dark .dp-day:hover:not(:disabled):not(.is-selected) {
        background-color: var(--shk-surface-200);
      }
      .dp-day.is-outside {
        color: var(--shk-surface-500);
      }
      .dp-day.is-today {
        font-weight: 700;
        color: var(--shk-primary-700);
        background-color: color-mix(in srgb, var(--shk-primary-500) 10%, transparent);
      }
      .dp-day.is-selected {
        background-color: var(--shk-primary-500);
        color: #fff;
        font-weight: 600;
      }
      .dp-day:disabled {
        opacity: 0.3;
        cursor: not-allowed;
        text-decoration: line-through;
      }
      .dp-dot {
        position: absolute;
        left: 50%;
        bottom: 0.25rem;
        width: 0.25rem;
        height: 0.25rem;
        border-radius: 9999px;
        transform: translateX(-50%);
        background-color: var(--shk-primary-500);
      }
      .dp-day.is-selected .dp-dot {
        background-color: #fff;
      }

      /* ---------- Month / year grid ---------- */
      .dp-chip {
        padding: 0.5rem 0;
        font-size: 0.8125rem;
        border-radius: 0.5rem;
        color: var(--shk-surface-700);
        transition: background-color 0.12s, color 0.12s;
      }
      .dp-chip:hover:not(.is-selected) {
        background-color: var(--shk-surface-100);
      }
      .dark .dp-chip:hover:not(.is-selected) {
        background-color: var(--shk-surface-200);
      }
      .dp-chip.is-current {
        font-weight: 700;
        color: var(--shk-primary-700);
      }
      .dp-chip.is-selected {
        background-color: var(--shk-primary-500);
        color: #fff;
        font-weight: 600;
      }

      /* ---------- Buttons / small inputs in the panel ---------- */
      .dp-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.4375rem 0.875rem;
        font-size: 0.8125rem;
        font-weight: 500;
        border-radius: 0.5rem;
        border: 1px solid var(--shk-surface-200);
        color: var(--shk-surface-700);
        background-color: transparent;
        transition: background-color 0.15s, border-color 0.15s;
        white-space: nowrap;
      }
      .dp-btn:hover:not(:disabled) {
        background-color: var(--shk-surface-100);
      }
      .dark .dp-btn:hover:not(:disabled) {
        background-color: var(--shk-surface-200);
      }
      .dp-btn-primary {
        border-color: var(--shk-primary-500);
        background-color: var(--shk-primary-500);
        color: #fff;
      }
      .dp-btn-primary:hover:not(:disabled) {
        background-color: var(--shk-primary-700) !important;
        border-color: var(--shk-primary-700);
      }
      .dp-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .dp-mini-input {
        width: 100%;
        min-width: 0;
        padding: 0.4375rem 0.625rem;
        font-size: 0.8125rem;
        border-radius: 0.5rem;
        border: 1px solid var(--shk-surface-200);
        background-color: transparent;
        color: var(--shk-surface-700);
        outline: none;
        transition: border-color 0.15s, box-shadow 0.15s;
      }
      .dp-mini-input:focus {
        border-color: var(--shk-primary-500);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--shk-primary-500) 22%, transparent);
      }
      .dp-mini-input.input-error {
        border-color: var(--shk-error-500);
      }
      .dp-divider {
        border-color: var(--shk-surface-200);
      }

      /* ---------- Time columns ---------- */
      .dp-time-col {
        position: relative;
        flex: 1 1 0;
        min-width: 0;
        overflow-y: auto;
        scrollbar-width: thin;
        scroll-behavior: smooth;
        padding: 0 0.125rem;
      }
      .dp-time-col + .dp-time-col {
        border-left: 1px solid var(--shk-surface-200);
      }
      .dp-time-item {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 2rem;
        margin: 0.125rem 0;
        border-radius: 0.5rem;
        font-size: 0.8125rem;
        font-variant-numeric: tabular-nums;
        color: var(--shk-surface-700);
        transition: background-color 0.12s, color 0.12s;
      }
      .dp-time-item:hover:not(.is-selected) {
        background-color: var(--shk-surface-100);
      }
      .dark .dp-time-item:hover:not(.is-selected) {
        background-color: var(--shk-surface-200);
      }
      .dp-time-item.is-current {
        font-weight: 700;
        color: var(--shk-primary-700);
      }
      .dp-time-item.is-selected {
        background-color: var(--shk-primary-500);
        color: #fff;
        font-weight: 600;
      }

      /* ---------- Main field ---------- */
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
        text-overflow: ellipsis;
      }
      :host-context(.dark) .date-input-field,
      .dark .date-input-field {
        background-color: var(--shk-surface-100);
      }
      .date-input-field::placeholder {
        color: var(--shk-surface-500);
      }
      .date-input-field:focus {
        border-color: var(--shk-primary-500);
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--shk-primary-500) 22%, transparent);
      }
      .date-input-field:disabled {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-500);
        cursor: not-allowed;
      }
      :host-context(.dark) .date-input-field:disabled,
      .dark .date-input-field:disabled {
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-400);
      }
      .date-input-field.input-error,
      :host-context(.dark) .date-input-field.input-error,
      .dark .date-input-field.input-error {
        border-color: var(--shk-error-500);
      }
      .date-input-field.input-error:focus,
      :host-context(.dark) .date-input-field.input-error:focus,
      .dark .date-input-field.input-error:focus {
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
        box-shadow: 0 0 0 3px rgba(34, 197, 94, 0.2);
      }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .dp-day.is-today,
      .dark .dp-day.is-today,
      :host-context(.dark) .dp-chip.is-current,
      .dark .dp-chip.is-current,
      :host-context(.dark) .dp-time-item.is-current,
      .dark .dp-time-item.is-current {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class DatePickerComponent implements ControlValueAccessor, FormValueControl<string | null> {
  private elementRef = inject(ElementRef);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);
  private injector = inject(Injector);
  private readonly labels = inject(ShkLabels);
  /** HTML id for the input (for label/for pairing). */
  id = input<string>('');
  private readonly uid = ++nextDatePickerId;
  /** Id of the input: `id`, or a generated one so the label and errors can point to it. */
  protected readonly inputId = computed(() => this.id() || `shk-date-picker-${this.uid}`);
  /** Granularity of the picker ('date' | 'week' | 'month' | 'year'). */
  view = input<DatePickerView>('date');
  /**
   * First day of the week (0=Sunday ... 6=Saturday). When not set it uses the
   * `dates.weekStart` option, else the locale: Sunday for 'en', Monday otherwise.
   */
  weekStart = input<number | null>(null);
  /** Selects a date range (start + end) showing two months side by side. */
  range = input<boolean>(false);
  /** ISO dates (YYYY-MM-DD) marked with a dot under the day number. */
  markedDates = input<string[]>([]);
  /** Label shown above the input. */
  label = input<string>('');
  /** Marca el campo como requerido. Se puede pasar a mano o se auto-detecta del validador del control vinculado. */
  required = input<boolean>(false);

  /** `true` cuando el campo es requerido, ya sea por el input o por el validador del FormControl vinculado. */
  readonly isRequired = computed(() => this.required() || this.hasRequiredValidator());

  /** Detecta si el control vinculado tiene el validador `Validators.required`. */
  private hasRequiredValidator(): boolean {
    const ctrl = this.actualControl();
    if (!ctrl || !ctrl.validator) return false;
    const errors = ctrl.validator(new FormControl(''));
    return !!errors && 'required' in errors;
  }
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
  /** Errors bound automatically by the Signal Forms `[formField]` directive. */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Invalid status bound automatically by `[formField]`. */
  invalid = input<boolean>(false);
  /** Touched status bound automatically by `[formField]`. */
  touched = input<boolean>(false);
  /** Dirty status bound automatically by `[formField]`. */
  dirty = input<boolean>(false);
  /** Custom error message displayed (overrides translated ones). */
  errorMessage = input<string>('');
  /** Per-validation-key custom error messages. */
  errorMessages = input<{ [key: string]: string }>({});
  /** Minimum allowed date (YYYY-MM-DD) or year/month string. */
  minValue = input<string>('');
  /** Maximum allowed date (YYYY-MM-DD) or year/month string. */
  maxValue = input<string>('');
  /** Locale for month/day names and labels. Empty = the `dates.locale` option ('es'). */
  locale = input<string>('');
  /**
   * Date pattern for typing and for `displayStyle: 'format'` (e.g. 'dd/MM/yyyy',
   * 'yyyy-MM-dd'). Empty = the `dates.format` option (automatic by locale).
   */
  dateFormat = input<string>('');
  /** How the selected date is shown. Unset = the `dates.displayStyle` option ('long'). */
  displayStyle = input<ShkDateDisplayStyle | undefined>(undefined);
  /** Edits only the time portion of the value. */
  timeOnly = input<boolean>(false);
  /** Shows the time selectors alongside the date. */
  showTime = input<boolean>(false);
  /** Hour format: '12' or '24'. Unset = the `dates.hourFormat` option ('24'). */
  hourFormat = input<'12' | '24' | undefined>(undefined);
  /** Whether the seconds selector is shown. */
  showSeconds = input<boolean>(false);
  /** Step (in minutes) for the minute selector. */
  minuteStep = input<number>(1);
  /**
   * Format of the value received from and emitted to the form control.
   * Tokens: YYYY, MM, DD, HH, mm, ss (e.g. 'DD-MM-YYYY', 'DD/MM/YYYY HH:mm').
   * Empty (default) keeps the ISO format ('YYYY-MM-DD', 'YYYY-MM', 'YYYY',
   * 'YYYY-MM-DDTHH:mm', 'HH:mm'). In range mode it applies to each end.
   */
  valueFormat = input<string>('');

  /** Library-wide options (dates.*), used when the matching input is not set. */
  private readonly config = inject(ShkConfigService);
  /** Locale actually used: `locale` input, else the `dates.locale` option. */
  readonly effectiveLocale = computed(() => this.locale() || this.config.get('dates.locale')());
  /** Hour format actually used: `hourFormat` input, else the `dates.hourFormat` option. */
  readonly effectiveHourFormat = computed(
    () => this.hourFormat() ?? this.config.get('dates.hourFormat')(),
  );
  /** Date pattern actually used (input, option, or automatic by locale). */
  private readonly effectiveDateFormat = computed(() =>
    resolveDateFormat(this.dateFormat() || this.config.get('dates.format')(), this.effectiveLocale()),
  );
  /** Field order and separator for typing dates, derived from the pattern. */
  private readonly typedLayout = computed(() => typedDateLayout(this.effectiveDateFormat()));
  /** Display style actually used. */
  private readonly effectiveDisplayStyle = computed(
    () => this.displayStyle() ?? this.config.get('dates.displayStyle')(),
  );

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
  /** Panel being shown right now (the user can jump from days to months/years). */
  currentView = signal<DatePickerView>('date');
  /** Year currently displayed (first month in range mode). */
  viewYear = signal(new Date().getFullYear());
  /** Month currently displayed, 0-based (first month in range mode). */
  viewMonth = signal(new Date().getMonth());
  /** First year of the 12-year page shown in year view. */
  viewDecade = signal(Math.floor(new Date().getFullYear() / 12) * 12);
  /** Hour selected on the clock. */
  viewHour = signal(0);
  /** Minute selected on the clock. */
  viewMinute = signal(0);
  /** Second selected in the seconds selector. */
  viewSecond = signal(0);
  /** AM/PM of the hour being edited, derived from `viewHour`. */
  viewMeridiem = computed<'AM' | 'PM'>(() => (this.viewHour() >= 12 ? 'PM' : 'AM'));

  /** Date picked in the panel but not applied yet (single mode). */
  pendingDate = signal<string | null>(null);
  /** Range start picked in the panel but not applied yet. */
  rangeStart = signal<string | null>(null);
  /** Range end picked in the panel but not applied yet. */
  rangeEnd = signal<string | null>(null);
  /** Day under the mouse while choosing the range end (live preview). */
  hoverDate = signal<string | null>(null);
  /** Text edited in the small input(s) inside the panel. */
  panelText = signal('');
  rangeStartText = signal('');
  rangeEndText = signal('');
  /** Which panel input holds an unparseable date. */
  panelTextError = signal<'single' | 'start' | 'end' | null>(null);

  /** Whether the user is typing in the main input field. */
  isTyping = signal(false);
  /** The raw text being typed by the user. */
  typedValue = signal('');
  /** Whether the typed value is valid. */
  typingValid = signal<boolean | null>(null);

  /** Value: ISO string, or "start|end" ISO pair in range mode. */
  value = model<string | null>(null);
  /** Internal alias kept for the existing implementation. */
  private get _value() {
    return this.value;
  }
  /** Disabled state coming from the reactive form infrastructure. */
  private _disabledState = signal<boolean>(false);
  private subscribed = signal(false);
  private valueSubscribed = signal(false);
  /** Counter used to recompute the error helpers reactively. */
  private errorTracker = signal(0);
  /** Whether an error was displayed at some point. */
  hadError = signal(false);

  private onChange: (value: any) => void = () => {};
  private onTouched: () => void = () => {};

  /** Whether the picker is disabled (input or reactive form). */
  isDisabled = computed(() => this.disabled() || this._disabledState());

  /** Resolves the control from `control` input or `formGroup`+`controlName`. */
  actualControl = computed(() => {
    const ctrl = this.control();
    if (ctrl) return ctrl;
    const fg = this.formGroup();
    if (!fg) return undefined;
    const name = this.controlName() || this.label();
    if (!name) return undefined;
    return (fg.get(name) as FormControl) ?? undefined;
  });

  /**
   * True when the picker is driven by Signal Forms instead of a reactive control.
   * Detected by the absence of a reactive control: `[formField]` provides the
   * state through its `errors`/`invalid`/`touched`/`dirty` inputs.
   */
  protected readonly usesSignalForms = computed(() => !this.actualControl());

  shouldShowError = computed(() => {
    if (this.usesSignalForms()) {
      return this.invalid() && (this.touched() || this.dirty());
    }

    this.errorTracker();
    const ctrl = this.actualControl();
    return ctrl?.invalid && (ctrl?.dirty || ctrl?.touched);
  });

  wasFixedError = computed(() => {
    if (this.usesSignalForms()) {
      return this.hadError() && !this.invalid() && this.touched();
    }

    this.errorTracker();
    const ctrl = this.actualControl();
    return this.hadError() && ctrl?.valid && ctrl?.touched;
  });

  getErrorMessages = computed(() => {
    this.errorTracker();
    const customError = this.errorMessage();
    if (customError) return [customError];

    const customErrors = this.errorMessages();
    const translate = (key: string, params?: Record<string, any>) =>
      this.labels.t(key, params);

    if (this.usesSignalForms()) {
      return errorMessagesFromMap(signalErrorsToMap(this.errors()), customErrors, translate);
    }

    const ctrl = this.actualControl();
    if (!ctrl?.errors) return [];

    return errorMessagesFromMap(ctrl.errors, customErrors, translate);
  });

  /** Short UI texts in the picker's locale. */
  texts = computed(() =>
    this.effectiveLocale().startsWith('en')
      ? {
          today: 'Today', now: 'Now', cancel: 'Cancel', apply: 'Apply', hour: 'Hour', minute: 'Min', second: 'Sec', week: 'Week',
          open: 'Open calendar', prevMonth: 'Previous month', nextMonth: 'Next month', prevYear: 'Previous year',
          nextYear: 'Next year', prevYears: 'Previous years', nextYears: 'Next years',
        }
      : {
          today: 'Hoy', now: 'Ahora', cancel: 'Cancelar', apply: 'Aplicar', hour: 'Hora', minute: 'Min', second: 'Seg', week: 'Semana',
          open: 'Abrir calendario', prevMonth: 'Mes anterior', nextMonth: 'Mes siguiente', prevYear: 'Año anterior',
          nextYear: 'Año siguiente', prevYears: 'Años anteriores', nextYears: 'Años siguientes',
        },
  );

  /** Today (ISO) and the current hour, refreshed every time the panel opens. */
  todayISO = signal(this.toISODate(new Date()));
  currentHour = signal(new Date().getHours());

  /** Minute step actually used (1-30), shared by the column and "Now". */
  private effectiveStep = computed(() => Math.max(1, Math.min(30, this.minuteStep() || 1)));

  /** Whether the time columns are shown (not in range mode: a range has no time). */
  showTimeColumns = computed(() => this.timeOnly() || (this.showTime() && !this.range()));

  /** Pending month change after clicking a neighbouring-month day (lets dblclick through). */
  private outsideNavTimer: ReturnType<typeof setTimeout> | null = null;
  /** Timestamp of the last wheel navigation (throttles trackpads). */
  private lastWheelNav = 0;

  /** First day of the week actually used by the grids. */
  firstDayOfWeek = computed(() => {
    const ws = this.weekStart() ?? this.config.get('dates.weekStart')();
    if (ws !== null && ws !== undefined) return ((ws % 7) + 7) % 7;
    return this.effectiveLocale().startsWith('en') ? 0 : 1;
  });

  /** Date the calendar highlights (pending selection or committed value). */
  displayedDate = computed(() => {
    if (this.timeOnly() || this.range()) return null;
    const pending = this.pendingDate();
    if (pending) return pending;
    const current = this._value();
    return current ? this.datePartOf(current) : null;
  });

  /** Human-readable label for the selected value in the main input. */
  displayLabel = computed(() => {
    const value = this._value();
    if (!value) return '';
    if (this.timeOnly()) return this.formatTimeFromValue(value);

    if (this.range()) {
      const [start, end] = value.split('|');
      return `${this.formatMedium(start)} – ${this.formatMedium(end)}`;
    }

    const datePart = this.datePartOf(value);
    const timePart = value.includes('T') ? value.split('T')[1] : null;
    const v = this.view();

    let label: string;
    if (v === 'year') {
      label = datePart;
    } else if (v === 'month') {
      const [y, m] = datePart.split('-').map(Number);
      label = this.capitalize(
        new Intl.DateTimeFormat(this.effectiveLocale(), { month: 'long', year: 'numeric' }).format(
          new Date(y, m - 1, 1),
        ),
      );
    } else if (v === 'week') {
      const start = this.parseISO(datePart);
      label = this.formatWeekRange(start, this.addDays(start, 6));
    } else {
      label = this.formatDisplay(datePart);
    }

    if (this.showTime() && timePart) label += ' ' + this.formatTimeFromValue(timePart);
    return label;
  });

  /** Localized short month names (Ene, Feb...). */
  monthNames = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.effectiveLocale(), { month: 'short' });
    return Array.from({ length: 12 }, (_, i) =>
      this.capitalize(fmt.format(new Date(2000, i, 1)).replace('.', '')),
    );
  });

  /** Localized long month names (Enero, Febrero...) for the headers. */
  monthLongNames = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.effectiveLocale(), { month: 'long' });
    return Array.from({ length: 12 }, (_, i) => this.capitalize(fmt.format(new Date(2000, i, 1))));
  });

  /** Localized short weekday names, starting at `firstDayOfWeek`. */
  dayNames = computed(() => {
    const fmt = new Intl.DateTimeFormat(this.effectiveLocale(), { weekday: 'short' });
    const first = this.firstDayOfWeek();
    // 2024-01-07 is a Sunday.
    return Array.from({ length: 7 }, (_, i) => {
      const name = fmt.format(new Date(2024, 0, 7 + ((first + i) % 7))).replace('.', '');
      return this.capitalize(name.slice(0, 2));
    });
  });

  /** Months rendered in the day view: one, or two consecutive in range mode. */
  visibleMonths = computed<CalendarMonth[]>(() => {
    const y = this.viewYear();
    const m = this.viewMonth();
    const months = [this.buildMonth(y, m)];
    if (this.range()) {
      const next = new Date(y, m + 1, 1);
      months.push(this.buildMonth(next.getFullYear(), next.getMonth()));
    }
    return months;
  });

  /** Set of marked ISO dates for O(1) lookups in the grid. */
  private markedSet = computed(() => new Set(this.markedDates()));

  /** Weeks of the viewed month (rows aligned to the first weekday), for week view. */
  monthWeeks = computed(() => {
    const year = this.viewYear();
    const month = this.viewMonth();
    const first = new Date(year, month, 1);
    const last = new Date(year, month + 1, 0);
    let cursor = this.startOfWeek(first);
    const weeks: { index: number; start: Date; end: Date; range: string }[] = [];
    let index = 0;
    while (cursor.getTime() <= last.getTime()) {
      index++;
      const start = cursor;
      const end = this.addDays(start, 6);
      weeks.push({ index, start, end, range: this.formatWeekRange(start, end) });
      cursor = this.addDays(start, 7);
    }
    return weeks;
  });

  /** 12 years of the page shown in year view. */
  decadeYears = computed(() => {
    const start = this.viewDecade();
    return Array.from({ length: 12 }, (_, i) => start + i);
  });

  /** Title of the header for the current view. */
  headerTitle = computed(() => {
    const v = this.currentView();
    if (v === 'year') return `${this.viewDecade()} – ${this.viewDecade() + 11}`;
    if (v === 'month') return String(this.viewYear());
    return `${this.monthLongNames()[this.viewMonth()]} ${this.viewYear()}`;
  });

  /** Whether ‹ is allowed by `minValue`. */
  canGoPrev = computed(() => {
    const min = this.minValue();
    if (!min) return true;
    const minY = Number(min.slice(0, 4));
    const v = this.currentView();
    if (v === 'date' || v === 'week') {
      // Last day of the previous month must still be >= min.
      const lastPrev = this.toISODate(new Date(this.viewYear(), this.viewMonth(), 0));
      return lastPrev.slice(0, min.length) >= min.slice(0, 10);
    }
    if (v === 'month') return this.viewYear() > minY;
    return this.viewDecade() > minY;
  });

  /** Whether › is allowed by `maxValue`. */
  canGoNext = computed(() => {
    const max = this.maxValue();
    if (!max) return true;
    const maxY = Number(max.slice(0, 4));
    const v = this.currentView();
    if (v === 'date' || v === 'week') {
      // First day after the last visible month must still be <= max.
      const extra = this.range() ? 2 : 1;
      const firstNext = this.toISODate(new Date(this.viewYear(), this.viewMonth() + extra, 1));
      return firstNext.slice(0, max.length) <= max.slice(0, 10);
    }
    if (v === 'month') return this.viewYear() < maxY;
    return this.viewDecade() + 11 < maxY;
  });

  /** Whether the Cancel / Apply footer is shown. */
  showFooter = computed(
    () => this.timeOnly() || this.range() || this.view() === 'date' || this.showTime(),
  );

  /** Whether "Apply" has something to apply. */
  canApply = computed(() => {
    if (this.timeOnly()) return true;
    if (this.range()) return !!this.rangeStart();
    return !!this.pendingDate();
  });

  /** Input format for typing (placeholder), from the date pattern: 'DD/MM/YYYY', 'YYYY-MM-DD'… */
  inputFormat = computed(() => {
    const { order, separator } = this.typedLayout();
    const names = { d: 'DD', m: 'MM', y: 'YYYY' } as const;
    return order.map((field) => names[field]).join(separator);
  });

  constructor() {
    // Signal Forms: remember when the picker entered the error state so the
    // "fixed" (green) state can be shown once the user corrects it.
    effect(() => {
      if (!this.usesSignalForms()) return;

      if (this.invalid() && (this.touched() || this.dirty())) {
        this.hadError.set(true);
      }
    });

    // Page or container scroll: keep the calendar next to its field.
    const doc = this.elementRef.nativeElement.ownerDocument as Document;
    const onScroll = () => this.onViewportChange();
    doc.addEventListener('scroll', onScroll, true);
    this.destroyRef.onDestroy(() => {
      doc.removeEventListener('scroll', onScroll, true);
      this.cancelOutsideNav();
    });

    // Every view has a different height: re-position when it changes.
    effect(() => {
      this.currentView();
      if (untracked(() => this.isOpen())) this.schedulePosition();
    });

    // Keep the small inputs in the panel in sync with the picked dates.
    effect(() => {
      const pending = this.pendingDate();
      const start = this.rangeStart();
      const end = this.rangeEnd();
      untracked(() => {
        this.panelText.set(pending ? this.formatTyped(pending) : '');
        this.rangeStartText.set(start ? this.formatTyped(start) : '');
        this.rangeEndText.set(end ? this.formatTyped(end) : '');
        this.panelTextError.set(null);
      });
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
      ctrl.statusChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => {
        this.errorTracker.update((v) => v + 1);
        if (ctrl.invalid && ctrl.touched) this.hadError.set(true);
      });
      this.subscribed.set(true);
    });

    // One-way sync from the reactive control to the internal value signal.
    effect(() => {
      const ctrl = this.actualControl();
      if (!ctrl || this.valueSubscribed()) return;
      this.writeValue(ctrl.value);
      ctrl.valueChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe((value) => this.writeValue(value));
      this.valueSubscribed.set(true);
    });
  }

  // ---------------------------------------------------------------------------
  // Overlay
  // ---------------------------------------------------------------------------

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent): void {
    if (!this.isOpen()) return;
    const target = event.target as Node | null;
    const overlay = this.overlay()?.nativeElement as HTMLElement | undefined;
    if (!this.elementRef.nativeElement.contains(target) && !overlay?.contains(target)) {
      this.close();
    }
  }

  @HostListener('window:resize')
  onViewportChange(): void {
    if (this.isOpen()) this.positionPanel();
  }

  /** Closes the calendar; marks the event as handled so a modal around it stays open. */
  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event?: Event): void {
    if (!this.isOpen() || event?.defaultPrevented) return;
    event?.preventDefault();
    this.close();
  }

  private schedulePosition(): void {
    afterNextRender(() => this.positionPanel(), { injector: this.injector });
  }

  /** Places the calendar below the field (above if no room), inside the viewport. */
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

  /** Opens/closes the dropdown, syncing the calendar to the current value. */
  toggle(): void {
    if (this.isDisabled()) return;
    if (this.isOpen()) {
      this.close();
      return;
    }
    const now = new Date();
    this.todayISO.set(this.toISODate(now));
    this.currentHour.set(now.getHours());
    this.syncViewToValue();
    this.currentView.set(this.view());
    this.isTyping.set(false);
    this.panelPosition.set(null);
    this.isOpen.set(true);
    this.timeTextError.set(false);
    this.schedulePosition();
    if (this.showTimeColumns()) this.scheduleTimeScroll();
  }

  /** Emitted on close/blur so Signal Forms can mark the field as touched. */
  touch = output<void>();

  /**
   * Arrow Down (or Alt+Arrow Down) on the field: opens the calendar and moves
   * the focus to the selected day (else today, else the first day), so the
   * calendar is usable without a mouse. Mouse opening keeps the focus in the
   * field for typing.
   */
  openFromKeyboard(event: Event): void {
    if (this.isDisabled()) return;
    event.preventDefault();
    if (!this.isOpen()) this.toggle();
    // Two renders: the panel stays hidden until it has been positioned.
    afterNextRender(() => afterNextRender(() => this.focusCalendarDay(), { injector: this.injector }), {
      injector: this.injector,
    });
  }

  private focusCalendarDay(): void {
    const panel = this.panel()?.nativeElement as HTMLElement | undefined;
    const target =
      panel?.querySelector<HTMLElement>('.dp-day.is-selected:not(:disabled)') ??
      panel?.querySelector<HTMLElement>('.dp-day.is-today:not(:disabled)') ??
      panel?.querySelector<HTMLElement>('.dp-day:not(:disabled), button:not(:disabled)');
    target?.focus();
  }

  /** Full date read by screen readers on a day button (the button only shows the number). */
  dayLabel(iso: string): string {
    const [y, m, d] = iso.split('-').map(Number);
    return this.fullDateFormat().format(new Date(y, m - 1, d));
  }
  private readonly fullDateFormat = computed(
    () => new Intl.DateTimeFormat(this.effectiveLocale(), { dateStyle: 'full' }),
  );

  /** Closes the dropdown (discarding unapplied changes) and marks as touched. */
  close(): void {
    if (!this.isOpen()) return;
    // The focus was in the calendar (keyboard use): give it back to the field
    // instead of losing it with the panel.
    const panel = this.panel()?.nativeElement as HTMLElement | undefined;
    if (panel?.contains(document.activeElement)) {
      (this.anchor()?.nativeElement as HTMLElement | undefined)?.querySelector('input')?.focus();
    }
    this.touch.emit();
    this.cancelOutsideNav();
    this.isOpen.set(false);
    this.hoverDate.set(null);
    this.onTouched();
    const ctrl = this.actualControl();
    if (ctrl) ctrl.markAsTouched();
    this.errorTracker.update((v) => v + 1);
    if (ctrl?.invalid && ctrl?.touched) this.hadError.set(true);
  }

  /** Aligns the calendar and the pending selection with the current value. */
  private syncViewToValue(): void {
    const val = this._value();
    const now = new Date();
    this.pendingDate.set(null);
    this.rangeStart.set(null);
    this.rangeEnd.set(null);
    this.hoverDate.set(null);

    if (!val) {
      this.goToDate(now);
      this.setNowTime(now);
      return;
    }

    if (this.range()) {
      const [start, end] = val.split('|');
      this.rangeStart.set(start);
      this.rangeEnd.set(end);
      this.goToDate(this.parseISO(start));
      return;
    }

    if (this.timeOnly()) {
      this.setClockFrom(val);
      return;
    }

    const datePart = this.datePartOf(val);
    const v = this.view();
    if (v === 'year') {
      this.viewYear.set(Number(datePart));
      this.viewDecade.set(this.decadeOf(Number(datePart)));
    } else if (v === 'month') {
      this.viewYear.set(Number(datePart.slice(0, 4)));
      this.viewMonth.set(Number(datePart.slice(5, 7)) - 1);
    } else {
      this.goToDate(this.parseISO(datePart));
    }
    if (val.includes('T')) this.setClockFrom(val.split('T')[1]);
    this.pendingDate.set(datePart);
  }

  // ---------------------------------------------------------------------------
  // Navigation
  // ---------------------------------------------------------------------------

  /** ‹ : previous month (days/weeks), year (months) or 12 years (years). */
  prev(): void {
    this.shift(-1);
  }

  /** › : next month (days/weeks), year (months) or 12 years (years). */
  next(): void {
    this.shift(1);
  }

  private shift(dir: 1 | -1): void {
    const v = this.currentView();
    if (v === 'year') {
      this.viewDecade.update((d) => d + 12 * dir);
    } else if (v === 'month') {
      this.viewYear.update((y) => y + dir);
    } else {
      this.goToDate(new Date(this.viewYear(), this.viewMonth() + dir, 1));
    }
  }

  /** Clicking the title zooms out: days → months → years. */
  zoomOut(): void {
    const v = this.currentView();
    if (v === 'date' || v === 'week') {
      this.currentView.set('month');
    } else if (v === 'month') {
      this.viewDecade.set(this.decadeOf(this.viewYear()));
      this.currentView.set('year');
    }
  }

  /** Whether the title can be clicked to zoom out. */
  canZoomOut = computed(() => this.currentView() !== 'year');

  /** Mouse wheel over the grid moves back/forward (quick browsing). */
  onWheel(event: WheelEvent): void {
    if (Math.abs(event.deltaY) < 20) return;
    event.preventDefault();
    // One step per gesture: trackpads fire dozens of events per flick.
    const now = Date.now();
    if (now - this.lastWheelNav < DatePickerComponent.WHEEL_THROTTLE_MS) return;
    this.lastWheelNav = now;
    if (event.deltaY > 0 ? this.canGoNext() : this.canGoPrev()) {
      this.shift(event.deltaY > 0 ? 1 : -1);
    }
  }

  /** Keyboard shortcuts inside the panel: PageUp/PageDown change month. */
  onPanelKeydown(event: KeyboardEvent): void {
    if (event.key === 'PageUp' && this.canGoPrev()) {
      event.preventDefault();
      this.prev();
    } else if (event.key === 'PageDown' && this.canGoNext()) {
      event.preventDefault();
      this.next();
    }
  }

  /** "Today": jumps to today's month and, in single mode, picks today. */
  goToday(): void {
    const today = new Date();
    this.currentView.set(this.view() === 'week' ? 'week' : 'date');
    this.goToDate(today);
    if (!this.range() && !this.isDisabledDate(this.toISODate(today))) {
      this.pendingDate.set(this.toISODate(today));
    }
  }

  // ---------------------------------------------------------------------------
  // Selection
  // ---------------------------------------------------------------------------

  /** Click on a day cell. */
  selectDay(cell: CalendarCell): void {
    if (this.isDisabledDate(cell.iso)) return;

    if (this.range()) {
      const start = this.rangeStart();
      const end = this.rangeEnd();
      if (!start || end || cell.iso < start) {
        this.rangeStart.set(cell.iso);
        this.rangeEnd.set(null);
      } else {
        this.rangeEnd.set(cell.iso);
        this.hoverDate.set(null);
      }
      return;
    }

    this.pendingDate.set(cell.iso);
    // A day of the neighbouring month also brings that month into view. It is
    // delayed so a double click can still reach the same cell (quickApply).
    this.cancelOutsideNav();
    if (!cell.inMonth) {
      this.outsideNavTimer = setTimeout(() => {
        this.outsideNavTimer = null;
        this.goToDate(this.parseISO(cell.iso));
        this.cdr.markForCheck();
      }, DatePickerComponent.DBLCLICK_DELAY_MS);
    }
  }

  private cancelOutsideNav(): void {
    if (this.outsideNavTimer !== null) {
      clearTimeout(this.outsideNavTimer);
      this.outsideNavTimer = null;
    }
  }

  /** Double click on a day: pick it and apply in one go. */
  quickApply(cell: CalendarCell): void {
    if (this.range() || this.showTime() || this.isDisabledDate(cell.iso)) return;
    this.cancelOutsideNav();
    this.pendingDate.set(cell.iso);
    this.apply();
  }

  /** Hover on a day while choosing the range end (live band preview). */
  onDayHover(cell: CalendarCell | null): void {
    if (!this.range() || !this.rangeStart() || this.rangeEnd()) return;
    this.hoverDate.set(cell?.iso ?? null);
  }

  /** Selects a month in the month grid. */
  selectMonth(monthIndex: number): void {
    this.viewMonth.set(monthIndex);
    if (this.view() === 'month') {
      this.setValue(`${this.viewYear()}-${String(monthIndex + 1).padStart(2, '0')}`);
      return;
    }
    // Zoomed out from the day/week grid: go back to it on that month.
    this.currentView.set(this.view() === 'week' ? 'week' : 'date');
  }

  /** Selects a year in the year grid. */
  selectYear(year: number): void {
    this.viewYear.set(year);
    if (this.view() === 'year') {
      this.setValue(String(year));
      return;
    }
    this.currentView.set('month');
  }

  /** Selects a week (emits its start date YYYY-MM-DD). */
  selectWeek(start: Date): void {
    const value = this.toISODate(start);
    if (this.showTime()) {
      this.pendingDate.set(value);
      return;
    }
    this.setValue(value);
  }

  /** Commits what is picked in the panel (date, date+time, time or range). */
  apply(): void {
    if (!this.canApply()) return;
    const time = this.buildTime(this.viewHour(), this.viewMinute(), this.viewSecond());

    if (this.timeOnly()) {
      this.setValue(time);
      return;
    }
    if (this.range()) {
      const start = this.rangeStart()!;
      this.setValue(`${start}|${this.rangeEnd() ?? start}`);
      return;
    }
    const date = this.pendingDate()!;
    this.setValue(this.showTime() ? `${date}T${time}` : date);
  }

  /** Clears the value. */
  clear(): void {
    this._value.set(null);
    this.onChange(null);
    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.setValue(null);
      ctrl.markAsDirty();
    }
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

  // ---------------------------------------------------------------------------
  // Panel inputs (typing inside the calendar)
  // ---------------------------------------------------------------------------

  /** Commits the date typed in a panel input (Enter / blur). */
  commitPanelText(which: 'single' | 'start' | 'end', event: Event): void {
    const text = (event.target as HTMLInputElement).value.trim();
    const current = which === 'single' ? this.pendingDate() : which === 'start' ? this.rangeStart() : this.rangeEnd();
    if (!text) {
      this.panelTextError.set(null);
      return;
    }
    const iso = this.parseDateText(text);
    if (!iso || this.isDisabledDate(iso)) {
      this.panelTextError.set(which);
      return;
    }
    this.panelTextError.set(null);
    if (iso === current) return;

    if (which === 'single') {
      this.pendingDate.set(iso);
    } else if (which === 'start') {
      this.rangeStart.set(iso);
      if (this.rangeEnd() && this.rangeEnd()! < iso) this.rangeEnd.set(null);
    } else {
      if (!this.rangeStart() || iso < this.rangeStart()!) {
        this.rangeStart.set(iso);
        this.rangeEnd.set(null);
      } else {
        this.rangeEnd.set(iso);
      }
    }
    this.currentView.set('date');
    this.goToDate(this.parseISO(iso));
  }

  // ---------------------------------------------------------------------------
  // Cell state helpers (used by the template)
  // ---------------------------------------------------------------------------

  isSelectedDate(iso: string): boolean {
    if (this.range()) return iso === this.rangeStart() || iso === this.rangeEnd();
    return this.displayedDate() === iso;
  }

  /** Effective range end: the picked one or, while choosing, the hovered day. */
  private effectiveEnd = computed(() => {
    const start = this.rangeStart();
    const end = this.rangeEnd();
    if (end) return end;
    const hover = this.hoverDate();
    return start && hover && hover > start ? hover : null;
  });

  isInRange(iso: string): boolean {
    const start = this.rangeStart();
    const end = this.effectiveEnd();
    return !!start && !!end && iso > start && iso < end;
  }

  isRangeStart(iso: string): boolean {
    return !!this.effectiveEnd() && iso === this.rangeStart();
  }

  isRangeEnd(iso: string): boolean {
    return !!this.rangeStart() && iso === this.effectiveEnd();
  }

  isTodayDate(iso: string): boolean {
    return iso === this.todayISO();
  }

  isMarked(iso: string): boolean {
    return this.markedSet().has(iso);
  }

  /** Whether a day falls outside minValue / maxValue. */
  isDisabledDate(iso: string): boolean {
    const min = this.minValue();
    const max = this.maxValue();
    if (min && iso.slice(0, min.length) < min.slice(0, 10)) return true;
    if (max && iso.slice(0, max.length) > max.slice(0, 10)) return true;
    return false;
  }

  isSelectedMonth(monthIndex: number): boolean {
    const d = this.displayedDate() ?? this.rangeStart();
    if (!d || d.length < 7) return false;
    return Number(d.slice(0, 4)) === this.viewYear() && Number(d.slice(5, 7)) - 1 === monthIndex;
  }

  isCurrentMonth(monthIndex: number): boolean {
    const now = new Date();
    return this.viewYear() === now.getFullYear() && monthIndex === now.getMonth();
  }

  isSelectedYear(year: number): boolean {
    const d = this.displayedDate() ?? this.rangeStart();
    return !!d && Number(d.slice(0, 4)) === year;
  }

  isCurrentYear(year: number): boolean {
    return new Date().getFullYear() === year;
  }

  isSelectedWeek(start: Date): boolean {
    const date = this.displayedDate();
    if (!date) return false;
    return this.toISODate(this.startOfWeek(this.parseISO(date))) === this.toISODate(start);
  }

  isCurrentWeek(start: Date): boolean {
    return this.toISODate(this.startOfWeek(new Date())) === this.toISODate(start);
  }

  weekLabel(index: number): string {
    return `${this.texts().week} ${index}`;
  }

  /** Localized range label for a week (e.g. '2 — 8 feb'). */
  formatWeekRange(start: Date, end: Date): string {
    const loc = this.effectiveLocale();
    const dayFmt = new Intl.DateTimeFormat(loc, { day: 'numeric' });
    const monthFmt = new Intl.DateTimeFormat(loc, { month: 'short' });
    const startLabel = `${dayFmt.format(start)} ${monthFmt.format(start).replace('.', '')}`;
    if (start.getMonth() !== end.getMonth() || start.getFullYear() !== end.getFullYear()) {
      const year = start.getFullYear() !== end.getFullYear() ? ` ${end.getFullYear()}` : '';
      return `${startLabel} — ${dayFmt.format(end)} ${monthFmt.format(end).replace('.', '')}${year}`;
    }
    return `${startLabel} — ${dayFmt.format(end)}`;
  }

  // ---------------------------------------------------------------------------
  // Time columns (Hour | Min | Sec | AM/PM)
  // ---------------------------------------------------------------------------

  /** Hour options: 00-23, or 12,01..11 of the current half in 12-hour format. */
  hourOptions = computed(() => {
    if (this.effectiveHourFormat() === '12') {
      const pm = this.viewMeridiem() === 'PM' ? 12 : 0;
      return [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((h) => ({
        value: (h % 12) + pm,
        label: this.pad2(h),
      }));
    }
    return Array.from({ length: 24 }, (_, h) => ({ value: h, label: this.pad2(h) }));
  });

  /** Minute options, stepped by `minuteStep`. */
  minuteOptions = computed(() => {
    const step = this.effectiveStep();
    return Array.from({ length: Math.ceil(60 / step) }, (_, i) => i * step);
  });

  /** Second options (0-59). */
  secondOptions = Array.from({ length: 60 }, (_, i) => i);

  /** Time being edited, formatted for the time input. */
  timeText = computed(() => this.formatTime(this.viewHour(), this.viewMinute(), this.viewSecond()));

  /** Whether the time typed in the panel could not be read. */
  timeTextError = signal(false);

  /** Current hour, highlighted like "today" in the calendar. */
  isCurrentHour(hour: number): boolean {
    return this.currentHour() === hour;
  }

  selectHour(hour: number): void {
    this.viewHour.set(hour);
  }

  selectMinute(minute: number): void {
    this.viewMinute.set(minute);
  }

  selectSecond(second: number): void {
    this.viewSecond.set(second);
  }

  /** Switches the hour to AM or PM keeping its 1-12 position. */
  setMeridiem(meridiem: 'AM' | 'PM'): void {
    const h = this.viewHour();
    if (meridiem === 'PM' && h < 12) this.viewHour.set(h + 12);
    else if (meridiem === 'AM' && h >= 12) this.viewHour.set(h - 12);
  }

  /** "Now": sets the current time (minutes rounded to `minuteStep`). */
  setNow(): void {
    this.setNowTime(new Date());
    this.timeTextError.set(false);
    this.scheduleTimeScroll();
  }

  /**
   * Puts `date`'s time in the columns, minutes rounded to the step so the
   * value is always one of the listed options.
   */
  private setNowTime(date: Date): void {
    const step = this.effectiveStep();
    let minute = Math.round(date.getMinutes() / step) * step;
    let hour = date.getHours();
    if (minute >= 60) {
      minute = 0;
      hour = (hour + 1) % 24;
    }
    this.viewHour.set(hour);
    this.viewMinute.set(minute);
    this.viewSecond.set(this.showSeconds() && step === 1 ? date.getSeconds() : 0);
  }

  /** Commits the time typed in the panel (Enter / blur). */
  commitTimeText(event: Event): void {
    const input = event.target as HTMLInputElement;
    const text = input.value.trim();
    if (!text || text === this.timeText()) {
      this.timeTextError.set(false);
      input.value = this.timeText();
      return;
    }
    const time = this.parseTimeOnly(text);
    if (!time) {
      this.timeTextError.set(true);
      return;
    }
    this.timeTextError.set(false);
    this.setClockFrom(time);
    input.value = this.timeText();
    this.scheduleTimeScroll();
  }

  /** Centers the selected item of every time column (after the next render). */
  private scheduleTimeScroll(): void {
    afterNextRender(
      () => {
        const panel = this.panel()?.nativeElement as HTMLElement | undefined;
        panel?.querySelectorAll<HTMLElement>('.dp-time-col').forEach((col) => {
          const sel = col.querySelector<HTMLElement>('.is-selected');
          if (sel) col.scrollTop = sel.offsetTop - col.clientHeight / 2 + sel.offsetHeight / 2;
        });
      },
      { injector: this.injector },
    );
  }

  pad2(value: number): string {
    return String(value).padStart(2, '0');
  }

  // ---------------------------------------------------------------------------
  // Main input typing
  // ---------------------------------------------------------------------------

  inputPlaceholder(): string {
    if (this.placeholder()) return this.placeholder();
    if (this.timeOnly()) return this.effectiveHourFormat() === '12' ? 'hh:mm AM' : 'HH:mm';
    if (this.range()) return `${this.inputFormat()} – ${this.inputFormat()}`;
    if (this.view() === 'year') return 'YYYY';
    if (this.view() === 'month') return 'MM/YYYY';
    if (this.view() === 'week') return `${this.texts().week} · MM/YYYY`;
    return this.inputFormat();
  }

  onInputText(event: Event): void {
    this.typedValue.set((event.target as HTMLInputElement).value);
    this.typingValid.set(null);
  }

  onInputFocus(): void {
    this.isTyping.set(true);
    this.typedValue.set(this.typedFormOfValue());
    this.typingValid.set(null);
  }

  /** Validates and commits the typed value on blur or Enter. */
  onInputBlur(): void {
    this.onTouched();
    this.touch.emit();
    this.errorTracker.update((v) => v + 1);

    const text = this.typedValue().trim();
    this.isTyping.set(false);
    if (!text || text === this.typedFormOfValue()) return;
    const parsed = this.parseTypedValue(text);
    if (parsed) {
      this.setValue(parsed, false);
      this.typingValid.set(true);
      if (this.isOpen()) this.syncViewToValue();
    } else {
      this.typingValid.set(false);
      setTimeout(() => this.typingValid.set(null), 1500);
    }
  }

  cancelTyping(event?: Event): void {
    // Escape that only discards the typed text must not close a modal around.
    if (event && this.isTyping()) event.preventDefault();
    this.isTyping.set(false);
    this.typedValue.set('');
    this.typingValid.set(null);
  }

  /** Current value written the way the user would type it. */
  private typedFormOfValue(): string {
    const val = this._value();
    if (!val) return '';
    if (this.timeOnly()) return this.formatTimeFromValue(val);
    if (this.range()) {
      const [s, e] = val.split('|');
      return `${this.formatTyped(s)} - ${this.formatTyped(e)}`;
    }
    const v = this.view();
    if (v === 'year') return val;
    if (v === 'month') return `${val.slice(5, 7)}/${val.slice(0, 4)}`;
    let text = this.formatTyped(this.datePartOf(val));
    if (val.includes('T')) text += ' ' + this.formatTimeFromValue(val.split('T')[1]);
    return text;
  }

  private parseTypedValue(text: string): string | null {
    if (this.timeOnly()) return this.parseTimeOnly(text);

    if (this.range()) {
      const parts = text.split(/\s+[-–]\s+|\s*–\s*/).filter(Boolean);
      if (parts.length !== 2) return null;
      const a = this.parseDateText(parts[0]);
      const b = this.parseDateText(parts[1]);
      if (!a || !b) return null;
      return a <= b ? `${a}|${b}` : `${b}|${a}`;
    }

    const v = this.view();
    if (v === 'week') return null;
    if (v === 'year') {
      const y = Number(text);
      return /^\d{4}$/.test(text) && y >= 1900 && y <= 2100 ? String(y) : null;
    }
    if (v === 'month') {
      const parts = text.split(/[\/\-.\s]+/).filter(Boolean);
      if (parts.length !== 2) return null;
      const [a, b] = parts.map(Number);
      const [m, y] = parts[0].length === 4 ? [b, a] : [a, b];
      return m >= 1 && m <= 12 && y >= 1900 && y <= 2100 ? `${y}-${this.pad2(m)}` : null;
    }

    const [datePart, ...timeParts] = text.split(/\s+/);
    const iso = this.parseDateText(datePart);
    if (!iso) return null;
    if (!this.showTime()) return iso;
    const time = timeParts.length ? this.parseTimeOnly(timeParts.join(' ')) : null;
    return `${iso}T${time ?? this.buildTime(this.viewHour(), this.viewMinute(), this.viewSecond())}`;
  }

  /** Parses a typed date in the pattern's field order (or ISO "YYYY-MM-DD") into ISO. */
  private parseDateText(text: string): string | null {
    const parts = text.trim().split(/[\/\-.\s]+/).filter(Boolean);
    if (parts.length !== 3) return null;
    const nums = parts.map(Number);
    // A leading 4-digit part is always read as ISO year-month-day.
    const order = parts[0].length === 4 ? (['y', 'm', 'd'] as const) : this.typedLayout().order;
    const field = (f: 'd' | 'm' | 'y') => nums[order.indexOf(f)];
    const d = field('d');
    const m = field('m');
    let y = field('y');
    if (y < 100) y += 2000;
    if (!(y >= 1900 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null;
    const date = new Date(y, m - 1, d);
    if (date.getMonth() !== m - 1 || date.getDate() !== d) return null;
    return this.toISODate(date);
  }

  private parseTimeOnly(text: string): string | null {
    const match = /^(\d{1,2})[:.](\d{2})(?:[:.](\d{2}))?\s*(am|pm)?$/i.exec(text.trim());
    if (!match) return null;
    let h = Number(match[1]);
    const m = Number(match[2]);
    const s = Number(match[3] ?? 0);
    const suffix = match[4]?.toLowerCase();
    if (suffix === 'pm' && h < 12) h += 12;
    if (suffix === 'am' && h === 12) h = 0;
    if (h > 23 || m > 59 || s > 59) return null;
    return this.buildTime(h, m, s);
  }

  // ---------------------------------------------------------------------------
  // Date utilities
  // ---------------------------------------------------------------------------

  /** Builds the 6x7 grid of a month, including days of the neighbouring months. */
  private buildMonth(year: number, month: number): CalendarMonth {
    const first = new Date(year, month, 1);
    const start = this.startOfWeek(first);
    const cells: CalendarCell[] = [];
    for (let i = 0; i < 42; i++) {
      const d = this.addDays(start, i);
      cells.push({ iso: this.toISODate(d), day: d.getDate(), inMonth: d.getMonth() === month });
    }
    return { year, month, cells };
  }

  private startOfWeek(date: Date): Date {
    const offset = (date.getDay() - this.firstDayOfWeek() + 7) % 7;
    return this.addDays(date, -offset);
  }

  private addDays(date: Date, days: number): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
  }

  private goToDate(date: Date): void {
    this.viewYear.set(date.getFullYear());
    this.viewMonth.set(date.getMonth());
    this.viewDecade.set(this.decadeOf(date.getFullYear()));
  }

  private decadeOf(year: number): number {
    return Math.floor(year / 12) * 12;
  }

  private setClockFrom(time: string): void {
    const [h, m, s] = time.split(':').map(Number);
    this.viewHour.set(h || 0);
    this.viewMinute.set(m || 0);
    this.viewSecond.set(s || 0);
  }

  /** "YYYY-MM-DD" → local Date at noon (DST-safe). */
  private parseISO(iso: string): Date {
    return new Date(iso.slice(0, 10) + 'T12:00:00');
  }

  private datePartOf(value: string): string {
    const i = value.indexOf('T');
    return i >= 0 ? value.slice(0, i) : value;
  }

  private toISODate(date: Date): string {
    return `${date.getFullYear()}-${this.pad2(date.getMonth() + 1)}-${this.pad2(date.getDate())}`;
  }

  /** ISO date → how the user types it, in the pattern's field order ("31/12/2026"). */
  private formatTyped(iso: string): string {
    const [y, m, d] = iso.split('-');
    const parts = { d, m, y };
    const { order, separator } = this.typedLayout();
    return order.map((field) => parts[field]).join(separator);
  }

  /** ISO date → label of a range end ("6 ene 2026", or the pattern with 'format'). */
  private formatMedium(iso: string): string {
    return this.effectiveDisplayStyle() === 'format'
      ? formatDate(iso, this.effectiveDateFormat(), this.effectiveLocale())
      : formatDateStyle(iso, 'medium', this.effectiveLocale());
  }

  /** ISO date → label of the selected day, per the display style. */
  private formatDisplay(iso: string): string {
    const style = this.effectiveDisplayStyle();
    return style === 'format'
      ? formatDate(iso, this.effectiveDateFormat(), this.effectiveLocale())
      : formatDateStyle(iso, style, this.effectiveLocale());
  }

  private capitalize(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  private formatTimeFromValue(time: string): string {
    const [h, m, s] = time.split(':').map(Number);
    return this.formatTime(h || 0, m || 0, s || 0);
  }

  private formatTime(h: number, m: number, s: number): string {
    const secs = this.showSeconds() ? `:${this.pad2(s)}` : '';
    if (this.effectiveHourFormat() === '12') {
      return `${this.pad2(h % 12 || 12)}:${this.pad2(m)}${secs} ${h < 12 ? 'AM' : 'PM'}`;
    }
    return `${this.pad2(h)}:${this.pad2(m)}${secs}`;
  }

  private buildTime(h: number, m: number, s: number): string {
    let time = `${this.pad2(h)}:${this.pad2(m)}`;
    if (this.showSeconds()) time += `:${this.pad2(s)}`;
    return time;
  }

  // ---------------------------------------------------------------------------
  // Value conversion (ControlValueAccessor)
  // ---------------------------------------------------------------------------

  writeValue(value: any): void {
    this._value.set(this.range() ? this.normalizeRange(value) : this.normalizeValue(value));
  }

  /**
   * Range values: `{ start, end }` or `[start, end]`, each end parsed like a
   * single date. Stored internally as "startISO|endISO".
   */
  private normalizeRange(value: any): string | null {
    if (value === null || value === undefined || value === '') return null;
    let start: unknown;
    let end: unknown;
    if (Array.isArray(value)) [start, end] = value;
    else if (typeof value === 'object') ({ start, end } = value);
    else return this.invalidValue(value);
    const s = this.normalizeValue(start);
    const e = this.normalizeValue(end ?? start);
    if (!s) return null;
    const a = this.datePartOf(s);
    const b = e ? this.datePartOf(e) : a;
    return a <= b ? `${a}|${b}` : `${b}|${a}`;
  }

  /**
   * Normalizes an incoming value to the internal ISO string:
   * date/week "YYYY-MM-DD" (+ "THH:mm[:ss]" with showTime), month "YYYY-MM",
   * year "YYYY", timeOnly "HH:mm[:ss]". Accepts ISO strings, Date objects,
   * timestamps, `valueFormat` strings and day-first strings (month-first for 'en').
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
      y = Number(parts[0]);
    } else if (parts.length === 2) {
      if (parts[0].length === 4) [y, mo] = parts.map(Number);
      else [mo, y] = parts.map(Number);
    } else if (parts.length === 3) {
      if (parts[0].length === 4) [y, mo, d] = parts.map(Number);
      else if (this.effectiveLocale().startsWith('en')) [mo, d, y] = parts.map(Number);
      else [d, mo, y] = parts.map(Number);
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
    if (t) date.setHours(Number(t[1]), Number(t[2]), Number(t[3] ?? 0));
    return this.fromDate(date, !!t);
  }

  private static readonly FORMAT_TOKENS = /YYYY|MM|DD|HH|mm|ss/g;
  /** Minimum time between two wheel navigations. */
  private static readonly WHEEL_THROTTLE_MS = 150;
  /** How long a neighbouring-month click waits for a possible double click. */
  private static readonly DBLCLICK_DELAY_MS = 250;

  /** Parses a string with the `valueFormat` pattern into the internal ISO value. */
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
    const y = get('YYYY', new Date().getFullYear());
    const mo = get('MM', 1);
    const d = get('DD', 1);
    const h = get('HH', 0);
    const mi = get('mm', 0);
    const s = get('ss', 0);

    if (h > 23 || mi > 59 || s > 59) return null;
    const date = new Date(y, mo - 1, d, h, mi, s);
    if (date.getFullYear() !== y || date.getMonth() !== mo - 1 || date.getDate() !== d) return null;
    return this.fromDate(date, tokens.includes('HH'));
  }

  /** Converts the internal value to what the form control receives. */
  /** @internal Internal ISO value -> emitted value (also used by `shk-date-range-picker`). */
  toOutputValue(value: string): string | DateRangeValue {
    if (this.range()) {
      const [start, end] = value.split('|');
      return { start: this.formatOutput(start), end: this.formatOutput(end) };
    }
    return this.formatOutput(value);
  }

  /** Applies `valueFormat` to one internal ISO value. */
  private formatOutput(value: string): string {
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
    const map: Record<string, string> = { YYYY: y, MM: mo, DD: d, HH: h, mm: mi, ss: s };
    return format.replace(DatePickerComponent.FORMAT_TOKENS, (tok) => map[tok]);
  }

  /** Builds the internal value from a Date according to the configuration. */
  private fromDate(date: Date, hasTime = true): string {
    if (this.timeOnly()) return this.buildTime(date.getHours(), date.getMinutes(), date.getSeconds());
    const iso = this.toISODate(date);
    const v = this.view();
    if (!this.range()) {
      if (v === 'year') return iso.slice(0, 4);
      if (v === 'month') return iso.slice(0, 7);
      if (this.showTime() && hasTime) {
        return `${iso}T${this.buildTime(date.getHours(), date.getMinutes(), date.getSeconds())}`;
      }
    }
    return iso;
  }

  private invalidValue(value: unknown): null {
    console.warn('[shk-date-picker] Invalid date value, ignored:', value);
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
