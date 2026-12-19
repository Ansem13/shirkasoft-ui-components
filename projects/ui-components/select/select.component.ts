import { CommonModule } from '@angular/common';
import {
  Component,
  input,
  model,
  output,
  viewChild,
  forwardRef,
  signal,
  computed,
  effect,
  HostListener,
  ElementRef,
  ChangeDetectionStrategy,
  inject,
  DestroyRef,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  FormGroup,
  FormsModule,
  NG_VALUE_ACCESSOR,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective, LucideChevronDown } from 'shirkasoft-ui-components/icons';
import {
  errorMessagesFromMap,
  getIcon as getIconFromCentral,
  PortalDirective,
  signalErrorsToMap,
} from 'shirkasoft-ui-components/utils';

/** Option rendered by the select, optionally prefixed with a "new entry" badge. */
export interface SelectOption {
  label: string;
  value: any;
  custom?: boolean;
}

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Custom select that works as a ControlValueAccessor: single/multiple
 * selection, searchable, keyboard navigation, pagination, custom entries and
 * reactive-form integration.
 */
@Component({
  selector: 'shk-select',
  imports: [
    PortalDirective,
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ShkIconDirective,
  ],
  templateUrl: './select.component.html',
  styles: [`
    .shk-select {
      position: relative;
      width: 100%;
      font-family: var(--shk-font-sans);
      outline: none;
    }
    .shk-select-label {
      margin-bottom: 0.25rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
      font-weight: 500;
      color: var(--shk-surface-700);
    }
    .shk-select-required {
      margin-left: 0.25rem;
      font-weight: 700;
      color: var(--shk-required-color);
    }
    .shk-select-trigger {
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      min-height: 2.5rem;
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: var(--shk-surface-700);
      background-color: var(--shk-surface-50);
      border: 1px solid var(--shk-surface-200);
      border-radius: 0.5rem;
      transition:
        border-color 0.15s ease,
        box-shadow 0.15s ease,
        background-color 0.15s ease;
      cursor: pointer;
    }
    .shk-select-trigger-error {
      border-color: var(--shk-error-500);
    }
    .shk-select-trigger-disabled {
      cursor: not-allowed;
    }
    .shk-select-value {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .shk-select-placeholder {
      color: var(--shk-surface-500);
    }
    .shk-select-value-text {
      color: var(--shk-surface-800);
    }
    .shk-select-search-input {
      width: 100%;
      padding: 0;
      background: transparent;
      border: 0;
      outline: none;
      color: var(--shk-surface-700);
    }
    .shk-select-chevron {
      flex-shrink: 0;
      margin-left: 0.5rem;
      font-size: 0.75rem;
      transition: transform 0.2s ease;
    }
    .shk-select-chevron-open {
      transform: rotate(180deg);
    }
    .shk-select-chevron-icon {
      width: 1rem;
      height: 1rem;
      color: var(--shk-surface-500);
    }
    .shk-select-panel {
      padding: 0.25rem;
      border-radius: 0.625rem;
      box-shadow:
        0 10px 24px -6px rgba(0, 0, 0, 0.12),
        0 4px 8px -4px rgba(0, 0, 0, 0.06);
      animation: shk-select-in 0.12s ease-out;
    }
    .shk-select-dropdown {
      position: fixed;
      z-index: 9999;
      max-height: 240px;
      overflow-y: auto;
      background-color: var(--shk-surface-50);
      border: 1px solid var(--shk-surface-200);
      scrollbar-width: thin;
      scrollbar-color: var(--shk-scrollbar-thumb) transparent;
    }
    .shk-select-dropdown::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    .shk-select-dropdown::-webkit-scrollbar-thumb {
      background: var(--shk-scrollbar-thumb);
      border-radius: 9999px;
      border: 2px solid transparent;
      background-clip: content-box;
    }
    @keyframes shk-select-in {
      from {
        opacity: 0;
        transform: translateY(-4px) scale(0.98);
      }
    }
    @keyframes shk-spin {
      to {
        transform: rotate(360deg);
      }
    }
    .shk-select-option {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 0.75rem;
      border-radius: 0.375rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: var(--shk-surface-700);
      cursor: pointer;
      transition: background-color 0.1s ease;
    }
    .shk-select-option:hover:not(.shk-select-option-disabled) {
      background-color: var(--shk-surface-100);
    }
    :host-context(.dark) .shk-select-option:hover:not(.shk-select-option-disabled),
    .dark .shk-select-option:hover:not(.shk-select-option-disabled) {
      background-color: var(--shk-surface-200);
    }
    .shk-select-create-label {
      font-weight: 600;
      color: var(--shk-primary-700);
    }
    .shk-select-create-term {
      margin-left: 0.25rem;
      color: var(--shk-surface-700);
    }
    .shk-select-option-null {
      color: var(--shk-surface-500);
    }
    .shk-select-checkbox {
      flex-shrink: 0;
      accent-color: var(--shk-primary-600);
    }
    .shk-select-option-label {
      flex: 1;
      min-width: 0;
      overflow-wrap: anywhere;
    }
    .shk-select-status {
      padding: 0.5rem 0.75rem;
      text-align: center;
    }
    .shk-select-loading {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: var(--shk-surface-500);
    }
    .shk-select-empty {
      font-size: 0.875rem;
      line-height: 1.25rem;
      font-style: italic;
      color: var(--shk-surface-500);
    }
    .shk-select-pagination {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.5rem 0.75rem;
      border-top: 1px solid var(--shk-surface-200);
    }
    .shk-select-page-btn {
      padding: 0.25rem 0.5rem;
      background: transparent;
      border: 0;
      border-radius: 0.25rem;
      color: var(--shk-surface-600);
      cursor: pointer;
    }
    .shk-select-page-btn:hover:not(:disabled) {
      background-color: var(--shk-surface-100);
    }
    :host-context(.dark) .shk-select-page-btn:hover:not(:disabled) {
      background-color: var(--shk-surface-200);
    }
    .shk-select-page-btn:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    .shk-select-page-btn svg {
      width: 1rem;
      height: 1rem;
    }
    .shk-select-page-info {
      font-size: 0.875rem;
      line-height: 1.25rem;
      color: var(--shk-surface-600);
    }
    .shk-select-errors {
      margin-top: 0.25rem;
      max-height: 5rem;
      overflow-y: auto;
      font-size: 0.75rem;
      line-height: 1rem;
      color: var(--shk-error-500);
      scrollbar-width: thin;
      scrollbar-color: var(--shk-scrollbar-thumb) transparent;
    }
    .shk-select-errors::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    .shk-select-errors::-webkit-scrollbar-thumb {
      background: var(--shk-scrollbar-thumb);
      border-radius: 9999px;
      border: 2px solid transparent;
      background-clip: content-box;
    }
    .shk-select-error-list {
      margin: 0;
      padding-left: 1rem;
      list-style: disc;
    }
    .shk-select-error-list > li + li {
      margin-top: 0.25rem;
    }
    .spinner {
      width: 1rem;
      height: 1rem;
      animation: shk-spin 0.9s linear infinite;
      transform-origin: center;
    }
    .spinner .path {
      stroke: var(--shk-surface-400);
      stroke-linecap: round;
      stroke-dasharray: 90, 150;
      stroke-dashoffset: 0;
    }
    .shk-select-option-disabled {
      cursor: not-allowed;
      opacity: 0.5;
    }
    .shk-select-option-selected {
      color: var(--shk-primary-700);
      font-weight: 500;
    }
    :host-context(.dark) .shk-select-option-selected,
    .dark .shk-select-option-selected {
      color: var(--shk-primary-400);
    }
    .shk-select-check {
      width: 1rem;
      height: 1rem;
      flex-shrink: 0;
      color: var(--shk-primary-700);
    }
    :host-context(.dark) .shk-select-check,
    .dark .shk-select-check {
      color: var(--shk-primary-400);
    }
    .select-option-active {
      background-color: var(--shk-primary-50);
      box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--shk-primary-500) 35%, transparent);
      color: var(--shk-primary-700);
    }
    :host-context(.dark) .select-option-active,
    .dark .select-option-active {
      background-color: color-mix(in srgb, var(--shk-primary-900) 40%, transparent);
      color: var(--shk-primary-300);
    }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .shk-select-create-label,
      .dark .shk-select-create-label {
        color: var(--shk-primary-400);
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
})
export class SelectComponent implements ControlValueAccessor, FormValueControl<any> {
  /** Resolves icon names to SVG data, falling back to a chevron. */
  protected getIcon = (name: any) => getIconFromCentral(name, LucideChevronDown);

  private readonly labels = inject(ShkLabels);

  /** Available options. */
  options = input<SelectOption[]>([]);
  /** Enables multi-select mode. */
  multiple = input<boolean>(false);
  /** Restricts multi-selection to the given value combinations. */
  validCombinations = input<string[][] | undefined>(undefined);
  /** Placeholder shown when there is no selection. */
  placeholder = input<string | undefined>(undefined);
  /** Label used to bind the control inside a `formGroup`. */
  label = input<string | undefined>(undefined);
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
  /**
   * Accessible name when there is no visible label (e.g. a select in a table
   * row). Takes precedence over `label` for screen readers.
   */
  ariaLabel = input<string>('');
  /** Shows a loading state while options are being fetched. */
  isLoading = input<boolean>(false);
  /** Marks that all options have been loaded (used with pagination + search). */
  isAllDataLoaded = input<boolean>(false);
  /** Allows creating new entries from the typed search term. */
  allowCustomEntries = input<boolean>(false);
  /** Parent form group to resolve the control from `label`. */
  formGroup = input<FormGroup | undefined>(undefined);
  /** Enables the search input inside the dropdown. */
  isSearchable = input<boolean>(false);
  /** Number of options loaded per page when pagination is enabled. */
  itemsPerPage = input<number>(10);
  /** FormControl bound externally (used instead of `formGroup`/`label`). */
  control = input<FormControl | undefined>(undefined);
  /** Paginates the option list instead of rendering it all at once. */
  usePagination = input<boolean>(false);
  /** Disables the whole select. */
  disabled = input<boolean>(false);
  /** Errors bound automatically by the Signal Forms `[formField]` directive. */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Invalid status bound automatically by `[formField]`. */
  invalid = input<boolean>(false);
  /** Touched status bound automatically by `[formField]`. */
  touched = input<boolean>(false);
  /** Dirty status bound automatically by `[formField]`. */
  dirty = input<boolean>(false);
  /** Custom per-validation-error messages shown under the select. */
  errorMessages = input<{ [key: string]: string }>({});
  /** Keeps the search term when options reload. */
  preserveSearchOnLoad = input<boolean>(false);
  /** Translation key of the "no records" empty message. */
  emptyMessageKey = input<string>('common.no_records');
  /** Translated empty message (`emptyMessageKey` may also be literal text). */
  protected readonly emptyMessageText = computed(() => this.labels.t(this.emptyMessageKey()));
  /** Opens the dropdown above the trigger instead of below. */
  dropdownUpward = input<boolean>(false);
  /** Shows the "no selection" option in single-select mode. */
  showEmptyOption = input<boolean>(true);

  /** Emits when the selection changes (new value or array in multiple mode). */
  selectionChange = output<any>();
  /** Emitted on blur/close so Signal Forms can mark the field as touched. */
  touch = output<void>();
  /** Emits the debounced search term while typing. */
  search = output<string>();

  /** Reference to the filter input inside the dropdown (when searchable). */
  filterInput = viewChild<ElementRef>('filterInput');
  /** Reference to the select container element. */
  private selectContainer = viewChild<ElementRef>('selectContainer');
  /** Reference to the trigger button. */
  private selectTrigger = viewChild<ElementRef>('selectTrigger');
  /** Reference to the dropdown list container. */
  private dropdownContainer = viewChild<ElementRef>('dropdownContainer');

  /** Selection value. Two-way bindable and used by Signal Forms `[formField]`. */
  value = model<any>(null);
  /** Internal alias kept for the existing implementation. */
  private get _value() {
    return this.value;
  }
  /** Whether the dropdown is open. */
  isOpen = signal<boolean>(false);
  /** Index of the currently focused option for keyboard navigation. */
  focusedIndex = signal<number>(-1);
  /** Current search term (searchable mode). */
  searchTerm = signal<string>('');
  /** Current page of the paginated dropdown. */
  currentPage = signal<number>(1);
  /** Tracks whether the user typed in the search input. */
  private searchTermChanged = signal<boolean>(false);
  /** Internal disabled state from the reactive form (setDisabledState). */
  private _isDisabled = signal<boolean>(false);

  /** Debounce timer handle for the search output. */
  private debounceTimer: any = null;

  /** Error-state counter used to recompute error helpers reactively. */
  private errorTracker = signal<number>(0);
  /** Whether an error has been shown at some point (for "fixed" messaging). */
  hadError = signal<boolean>(false);
  /** Whether control status/value subscriptions have been attached. */
  private subscribed = signal<boolean>(false);
  private valueSubscribed = signal<boolean>(false);

  /** True when the select is disabled via input or by the reactive form. */
  isDisabled = computed(() => this.disabled() || this._isDisabled());

  /** Resolves the form control from `control` or from `formGroup`+`label`. */
  actualControl = computed(() => {
    const ctrl = this.control();
    if (ctrl) return ctrl;

    const fg = this.formGroup();
    const lbl = this.label();
    if (fg && lbl) {
      return fg.get(lbl) as FormControl;
    }
    return undefined;
  });

  /**
   * True when the select is driven by Signal Forms instead of a reactive control.
   * Detected by the absence of a reactive control: `[formField]` provides the
   * state through its `errors`/`invalid`/`touched`/`dirty` inputs.
   */
  protected readonly usesSignalForms = computed(() => !this.actualControl());

  /** Whether the select should display its validation errors. */
  shouldShowError = computed(() => {
    if (this.usesSignalForms()) {
      return this.invalid() && (this.touched() || this.dirty());
    }

    this.errorTracker();

    const ctrl = this.actualControl();
    return ctrl?.invalid && (ctrl?.dirty || ctrl?.touched);
  });

  /** Whether an error was shown before and the control is now valid + touched. */
  wasFixedError = computed(() => {
    if (this.usesSignalForms()) {
      return this.hadError() && !this.invalid() && this.touched();
    }

    this.errorTracker();

    const ctrl = this.actualControl();
    return this.hadError() && ctrl?.valid && ctrl?.touched;
  });

  /** Placeholder of the trigger, resolved from `select.placeholder`. */
  protected readonly placeholderText = computed(
    () => this.placeholder() ?? this.labels.get('ui.select.placeholder', 'Select…'),
  );
  /** Placeholder of the in-dropdown search box. */
  protected readonly searchText = computed(() => this.labels.get('ui.select.search', 'Search…'));
  /** Text of the pagination footer while the next page loads. */
  protected readonly loadMoreText = computed(
    () => this.labels.get('ui.select.loadMore', 'Loading more results…'),
  );

  /** Text shown in the trigger: the selected label(s) or the placeholder. */
  displayValue = computed(() => {
    const val = this._value();
    const opts = this.options();
    const isMultiple = this.multiple();
    const ph = this.placeholderText();

    if (!val || (Array.isArray(val) && val.length === 0)) {
      return ph;
    }

    if (isMultiple) {
      const values = Array.isArray(val) ? val : [];
      const selectedLabels = opts
        .filter((option) => values.includes(option.value))
        .map((option) => option.label);

      if (selectedLabels.length === 0) {
        return values.toString();
      }
      return selectedLabels.join(', ');
    }

    const selectedOption = opts.find((opt) => opt.value === val);
    return selectedOption ? selectedOption.label : val;
  });

  /** List of validation error messages for the bound control. */
  getErrorMessages = computed(() => {
    this.errorTracker();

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

  /** Options filtered by the search term (matches first, then contains). */
  filteredOptions = computed(() => {
    const opts = this.options();
    const term = this.searchTerm();

    if (!term) return opts;

    const normalizedSearchTerm = this.normalizeText(term);

    const matched = opts.filter((option) =>
      this.normalizeText(option.label).includes(normalizedSearchTerm),
    );

    return matched.sort((a, b) => {
      const aLbl = this.normalizeText(a.label);
      const bLbl = this.normalizeText(b.label);

      const aStarts = aLbl.startsWith(normalizedSearchTerm);
      const bStarts = bLbl.startsWith(normalizedSearchTerm);

      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return 0;
    });
  });

  /** Options for the current page, with a synthetic custom entry when allowed. */
  paginatedOptions = computed(() => {
    let filtered = this.filteredOptions();
    const term = this.searchTerm();
    const allowCustom = this.allowCustomEntries();

    if (allowCustom && term && !filtered.some((o) => o.value === term)) {
      filtered = [
        {
          label: `${term} (nuevo)`,
          value: term,
          custom: true,
        },
        ...filtered,
      ];
    }

    if (!this.usePagination()) {
      return filtered;
    }

    const page = this.currentPage();
    const perPage = this.itemsPerPage();
    const startIndex = (page - 1) * perPage;
    const endIndex = startIndex + perPage;
    return filtered.slice(startIndex, endIndex);
  });

  /** Non-custom options, including the empty option in single-select mode. */
  regularOptions = computed(() => {
    const opts = this.paginatedOptions().filter((option) => !option.custom);

    if (!this.multiple() && this.showEmptyOption()) {
      return [
        { label: this.labels.get('ui.select.noSelection', '- No selection -'), value: null } as SelectOption,
        ...opts,
      ];
    }

    return opts;
  });

  /** Total pages of the filtered option list (1 when pagination is off). */
  totalPages = computed(() => {
    if (!this.usePagination()) {
      return 1;
    }

    const filtered = this.filteredOptions();
    const perPage = this.itemsPerPage();
    return Math.ceil(filtered.length / perPage);
  });

  /** Whether there is at least one selected value. */
  hasSelectedValues = computed(() => {
    const val = this._value();
    if (this.multiple()) {
      return val && val.length > 0;
    }
    return !!val;
  });

  /** Whether the custom optional entry should be offered for the current term. */
  showCustomOption = computed(() => {
    const term = this.searchTerm();
    const opts = this.options();
    return (
      this.allowCustomEntries() &&
      term !== '' &&
      !opts.some((o) => o.value === term)
    );
  });

  /** Fixed position of the dropdown relative to the viewport. */
  dropdownPosition = signal<{ top: number; left: number; width: number }>({ top: 0, left: 0, width: 0 });

  /** Computes the fixed position of the dropdown so it's not clipped by overflow. */
  /** Max height of the dropdown panel (matches `max-h-[240px]` in the template). */
  private static readonly DROPDOWN_MAX_HEIGHT = 240;
  /** Approximate height of one option row (`py-2` + `text-sm`), used before the panel is rendered. */
  private static readonly OPTION_HEIGHT = 40;

  /**
   * Height the panel will take: the rendered height when the panel already
   * exists, otherwise an estimate from the number of rows. Before this the
   * position always assumed 240px, so a 3-option select near the bottom of the
   * viewport opened upward even though it fitted below.
   */
  private dropdownHeight(): number {
    const max = SelectComponent.DROPDOWN_MAX_HEIGHT;
    const panel = this.dropdownContainer()?.nativeElement as HTMLElement | undefined;
    if (panel && panel.offsetHeight > 0) return Math.min(panel.offsetHeight, max);
    const rows = this.regularOptions().length + (this.showCustomOption() ? 1 : 0);
    // Empty / loading states still render one row.
    return Math.min(Math.max(rows, 1) * SelectComponent.OPTION_HEIGHT + 2, max);
  }

  /** Computes the fixed position of the dropdown so it's not clipped by overflow. */
  computeDropdownPosition() {
    const trigger = this.selectTrigger()?.nativeElement as HTMLElement | undefined;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const height = this.dropdownHeight();
    const opensUpward = this.dropdownUpward();
    const inModal = !!trigger.closest('shk-modal');

    let top: number;
    if (opensUpward) {
      top = rect.top - height - 4;
      if (top < 8) top = 8;
    } else {
      top = rect.bottom + 4;
      // Flip only when the real panel does not fit below and does fit above.
      if (!inModal && top + height > window.innerHeight - 8 && rect.top - height - 4 >= 8) {
        top = rect.top - height - 4;
      }
    }

    this.dropdownPosition.set({ top, left: rect.left, width: rect.width });
  }

  /** ControlValueAccessor onChange callback. */
  private onChange = (_: any) => {};
  /** ControlValueAccessor onTouched callback. */
  private onTouched = () => {};
  private destroyRef = inject(DestroyRef);

  /** Closes the dropdown when the page/container scrolls, ignoring scrolls that start inside the component (its own options list). */
  private readonly scrollCloseHandler = (event: Event): void => {
    const target = event.target as Node | null;
    if (target && this.isInsideComponent(target)) return;
    if (this.isOpen()) {
      this.isOpen.set(false);
      this.searchTerm.set('');
      this.focusedIndex.set(-1);
    }
  };

  constructor(private elementRef: ElementRef) {
    // Signal Forms: remember when the select entered the error state so the
    // "fixed" (green) state can be shown once the user corrects it.
    effect(() => {
      if (!this.usesSignalForms()) return;

      if (this.invalid() && (this.touched() || this.dirty())) {
        this.hadError.set(true);
      }
    });

    const doc = this.elementRef.nativeElement.ownerDocument;
    doc.addEventListener('scroll', this.scrollCloseHandler, true);
    this.destroyRef.onDestroy(() => doc.removeEventListener('scroll', this.scrollCloseHandler, true));

    // Debounced search emission whenever the term changes (searchable mode).
    effect(() => {
      const term = this.searchTerm();

      if (term !== '' && this.isSearchable()) {
        if (this.debounceTimer) {
          clearTimeout(this.debounceTimer);
        }

        this.debounceTimer = setTimeout(() => {
          this.search.emit(term);
        }, 300);
      }
    });

    // Normalizes the value to arrays in multiple mode when empty.
    effect(() => {
      const isMultiple = this.multiple();
      if (this._value() === null || this._value() === undefined) {
        this._value.set(isMultiple ? [] : null);
      }
    });

    // Resets to the first page when options reload, clearing the search
    // term unless it must be preserved.
    effect(() => {
      this.options();
      this.currentPage.set(1);

      if (!this.preserveSearchOnLoad() || !this.searchTermChanged()) {
        this.searchTerm.set('');
      }
    });

    // Subscribes to the bound control status/value changes to track errors.
    effect(() => {
      const ctrl = this.actualControl();

      if (!ctrl) {
        this.subscribed.set(false);
        return;
      }

      if (this.subscribed()) return;

      if (ctrl.invalid && ctrl.touched) {
        this.hadError.set(true);
      }

      ctrl.statusChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.errorTracker.update((v) => v + 1);

          if (ctrl.invalid && ctrl.touched) {
            this.hadError.set(true);
          }
        });

      ctrl.valueChanges
        .pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.errorTracker.update((v) => v + 1);
        });

      this.subscribed.set(true);
    });


    // One-way sync from the reactive control to the internal value signal.
    effect(() => {
      const ctrl = this.actualControl();
      if (!ctrl) return;

      if (!this.valueSubscribed()) {
        this.writeValue(ctrl.value);

        ctrl.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
          this.writeValue(value);
        });

        this.valueSubscribed.set(true);
      }
    });
  }

  /** Sets the disabled state coming from the reactive form infrastructure. */
  setDisabledState(isDisabled: boolean): void {
    this._isDisabled.set(isDisabled);
  }

  /** Marks the control as touched and updates validity and error state. */
  private markAsTouchedAndUpdate(): void {
    this.touch.emit();
    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.markAsTouched();
      ctrl.updateValueAndValidity({ emitEvent: false });
    }

    this.onTouched();
    this.errorTracker.update((v) => v + 1);

    if (ctrl?.invalid) {
      this.hadError.set(true);
    }
  }

  /** Strips accents and lowercases text for accent-insensitive matching. */
  normalizeText(text: string): string {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

  /** Keyboard handler for the trigger element (open/close/navigate/select). */
  onKeydown(event: KeyboardEvent) {
    if (this.isDisabled()) return;

    switch (event.key) {
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (this.isOpen()) {
          if (this.focusedIndex() >= 0) {
            const options = this.regularOptions();
            const selectedOption = options[this.focusedIndex()];
            if (selectedOption && !this.isOptionDisabled(selectedOption)) {
              this.selectOption(selectedOption);
            }
          }
        } else {
          this.toggleDropdown();
        }
        break;
      case 'Escape':
        if (this.isOpen()) {
          // Consumed: a modal around the select must not close too.
          event.preventDefault();
          this.isOpen.set(false);
          this.searchTerm.set('');
          this.focusedIndex.set(-1);
          this.selectTrigger()?.nativeElement.focus();
        }
        break;
      case 'ArrowDown':
        event.preventDefault();
        if (!this.isOpen()) {
          this.toggleDropdown();
        } else {
          this.moveFocus(1);
        }
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (this.isOpen()) {
          this.moveFocus(-1);
        }
        break;
      case 'Tab':
        if (this.isOpen()) {
          this.isOpen.set(false);
          this.searchTerm.set('');
          this.focusedIndex.set(-1);
        }
        break;
    }
  }

  /** Keyboard handler for the search input inside a searchable dropdown. */
  handleKeyDown(event: KeyboardEvent) {
    switch (event.key) {
      case 'Enter':
        event.preventDefault();
        event.stopPropagation();
        if (this.focusedIndex() >= 0) {
          const options = this.regularOptions();
          const option = options[this.focusedIndex()];
          if (option && !this.isOptionDisabled(option)) {
            this.selectOption(option);
          }
        } else {
          const filtered = this.filteredOptions();
          if (filtered.length > 0) {
            this.selectOption(filtered[0]);
          }
        }
        break;
      case 'ArrowDown':
        event.preventDefault();
        event.stopPropagation();
        this.moveFocus(1);
        break;
      case 'ArrowUp':
        event.preventDefault();
        event.stopPropagation();
        this.moveFocus(-1);
        break;
      case 'Escape':
        event.stopPropagation();
        event.preventDefault();
        this.isOpen.set(false);
        this.searchTerm.set('');
        this.focusedIndex.set(-1);
        this.selectTrigger()?.nativeElement.focus();
        break;
    }
  }

  /** Moves the focused option index by `direction`, skipping disabled ones. */
  private moveFocus(direction: number) {
    const options = this.regularOptions();
    if (!options.length) return;

    let newIndex = this.focusedIndex();
    do {
      newIndex = newIndex + direction;
      if (newIndex < 0) newIndex = options.length - 1;
      if (newIndex >= options.length) newIndex = 0;
    } while (this.isOptionDisabled(options[newIndex]) && options.length > 1);

    this.focusedIndex.set(newIndex);

    setTimeout(() => {
      const container = this.dropdownContainer()?.nativeElement;
      const activeItem = container?.querySelector('.select-option-active');
      if (activeItem && container) {
        const itemTop = activeItem.offsetTop;
        const itemBottom = itemTop + activeItem.offsetHeight;
        const containerScrollTop = container.scrollTop;
        const containerHeight = container.clientHeight;

        if (itemTop < containerScrollTop) {
          container.scrollTop = itemTop;
        } else if (itemBottom > containerScrollTop + containerHeight) {
          container.scrollTop = itemBottom - containerHeight;
        }
      }
    });
  }

  /** Index of the currently selected option, or -1. */
  private getSelectedIndex(): number {
    const currentVal = this._value();
    const options = this.regularOptions();
    if (currentVal === null || currentVal === undefined) return -1;
    const index = options.findIndex((opt) => opt.value === currentVal);
    return index >= 0 ? index : -1;
  }

  /** Whether an option is disabled based on the valid combinations rule. */
  isOptionDisabled(option: SelectOption): boolean {
    if (option.value === null) return false;

    const validCombos = this.validCombinations();
    if (!validCombos || !this.multiple()) {
      return false;
    }

    const currentSelection = Array.isArray(this._value()) ? this._value() : [];

    if (currentSelection.length === 0) {
      return false;
    }

    if (currentSelection.includes(option.value)) {
      return false;
    }

    const hypotheticalSelection = [...currentSelection, option.value];

    return !validCombos.some((combination) => {
      const allSelected = hypotheticalSelection.every((selected) =>
        combination.includes(selected),
      );
      const withinLimit = hypotheticalSelection.length <= combination.length;
      return allSelected && withinLimit;
    });
  }

  /** Whether an option is currently selected. */
  isSelected(option: SelectOption): boolean {
    const val = this._value();
    if (this.multiple()) {
      return Array.isArray(val) && val.includes(option.value);
    }
    return val === option.value;
  }

  /** Goes to the next options page when possible. */
  nextPage() {
    const total = this.totalPages();
    const current = this.currentPage();
    if (current < total) {
      this.currentPage.set(current + 1);
    }
  }

  /** Goes to the previous options page when possible. */
  previousPage() {
    const current = this.currentPage();
    if (current > 1) {
      this.currentPage.set(current - 1);
    }
  }

  /** Whether a node belongs to the component or to its (portaled) dropdown panel. */
  private isInsideComponent(target: Node | null): boolean {
    if (!target) return false;
    if (this.elementRef.nativeElement.contains(target)) return true;
    const panel = this.dropdownContainer()?.nativeElement as HTMLElement | undefined;
    return !!panel && panel.contains(target);
  }

  /** Closes the dropdown when a click happens outside the component. */
  @HostListener('document:mousedown', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const clickedInside = this.isInsideComponent(event.target as Node | null);
    if (!clickedInside && this.isOpen()) {
      this.markAsTouchedAndUpdate();
      this.isOpen.set(false);
      this.searchTerm.set('');
      this.focusedIndex.set(-1);
    }
  }

  /** Selects a typed free-text value as a new custom entry. */
  onCustomOptionClick() {
    const term = this.searchTerm();
    const customOption: SelectOption = {
      label: term,
      value: term,
    };

    this._value.set(customOption.value);
    this.onChange(customOption.value);
    this.selectionChange.emit(customOption.value);
    this.isOpen.set(false);
    this.searchTerm.set('');

    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.setValue(customOption.value);
    }

    this.markAsTouchedAndUpdate();
  }

  /** Handles typing in the search input (updates term and emits search). */
  onInputChange(event: Event) {
    const previousSearch = this.searchTerm();
    const target = event.target as HTMLInputElement;
    this.searchTerm.set(target.value);
    this.searchTermChanged.set(true);

    if (previousSearch !== this.searchTerm()) {
      this.search.emit(this.searchTerm());

      if (this.allowCustomEntries() && this.searchTerm()) {
        this._value.set(this.searchTerm());
        this.onChange(this.searchTerm());
        this.selectionChange.emit(this.searchTerm());
      }
    }

    this.currentPage.set(1);
  }

  /** Selects or toggles the clicked option (custom entries included). */
  onOptionClick(option: SelectOption) {
    if (this.isDisabled()) return;

    if (this.allowCustomEntries() && option.value === this.searchTerm()) {
      const customOption: SelectOption = {
        label: this.searchTerm(),
        value: this.searchTerm(),
      };

      this._value.set(customOption.value);
      this.onChange(customOption.value);
      this.selectionChange.emit(customOption.value);
      this.isOpen.set(false);
      this.searchTerm.set('');

      const ctrl = this.actualControl();
      if (ctrl) {
        ctrl.setValue(customOption.value);
      }

      this.markAsTouchedAndUpdate();
      return;
    }

    if (this.multiple()) {
      this.toggleOption(option);
    } else {
      this.selectOption(option);
    }
  }

  /** Selects a single option and updates the control/outputs. */
  selectOption(option: SelectOption) {
    if (this.multiple()) {
      this.toggleOption(option);
      return;
    }
    this._value.set(option.value);
    this.onChange(option.value);
    this.onTouched();
    this.selectionChange.emit(option.value);
    this.isOpen.set(false);

    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.setValue(option.value);
    }

    this.markAsTouchedAndUpdate();
    this.focusedIndex.set(-1);
    this.selectTrigger()?.nativeElement.focus();
  }

  /** Toggles an option in multiple mode, honoring the valid combinations. */
  toggleOption(option: SelectOption) {
    if (this.isOptionDisabled(option)) return;
    if (!this.multiple()) return;

    let currentValue = this._value();
    if (!Array.isArray(currentValue)) {
      currentValue = [];
    }

    const index = currentValue.indexOf(option.value);
    let newValue: any[];

    if (index === -1) {
      newValue = [...currentValue, option.value];
    } else {
      newValue = currentValue.filter((v: any) => v !== option.value);
    }

    this._value.set(newValue);
    this.onChange(newValue);
    this.onTouched();
    this.selectionChange.emit(newValue);

    // Keep a bound reactive FormControl in sync so its validators re-run.
    const ctrl = this.actualControl();
    if (ctrl) {
      ctrl.setValue(newValue);
    }

    this.markAsTouchedAndUpdate();
  }

  /** Opens/closes the dropdown and manages focus/selection state. */
  toggleDropdown() {
    if (this.isDisabled()) return;

    const wasOpen = this.isOpen();
    this.isOpen.update((v) => !v);

    if (!wasOpen && this.isOpen()) {
      const selectedIdx = this.getSelectedIndex();
      this.focusedIndex.set(selectedIdx);
    } else if (wasOpen && !this.isOpen()) {
      this.searchTerm.set('');
      this.focusedIndex.set(-1);
      this.selectTrigger()?.nativeElement.focus();
    }

    if (this.isOpen() && this.isSearchable()) {
      setTimeout(() => {
        this.filterInput()?.nativeElement?.focus();
      });
    }
    if (this.isOpen()) {
      this.computeDropdownPosition();
      // Second pass with the rendered panel height (the first one is an estimate).
      requestAnimationFrame(() => {
        if (this.isOpen()) this.computeDropdownPosition();
      });
    }
    this.onTouched();
  }

  /** trackBy for rendered options so Angular reuses DOM nodes by value. */
  trackByFn(index: number, option: SelectOption): any {
    return option.value;
  }

  /** Writes an external value into the internal signal (ControlValueAccessor). */
  writeValue(value: any): void {
    if (
      value === null ||
      value === undefined ||
      value === '' ||
      (Array.isArray(value) && value.length === 0)
    ) {
      this._value.set(this.multiple() ? [] : null);
    } else {
      this._value.set(value);
    }
  }

  /** Stores the onChange callback (ControlValueAccessor). */
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  /** Stores the onTouched callback (ControlValueAccessor). */
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
}