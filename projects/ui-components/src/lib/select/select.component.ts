import { CommonModule } from '@angular/common';
import {
  Component,
  input,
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
} from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { LucideDynamicIcon, LucideChevronDown, LucideChevronLeft, LucideChevronRight } from '@lucide/angular';

const icons: Record<string, any> = {
  'chevron-down': LucideChevronDown,
  'chevron-left': LucideChevronLeft,
  'chevron-right': LucideChevronRight,
};

export interface SelectOption {
  label: string;
  value: any;
  custom?: boolean;
}

@Component({
  selector: 'shk-select',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    TranslocoModule,
    LucideDynamicIcon,
  ],
  templateUrl: './select.component.html',
  styles: [`
    .select-option-active {
      background-color: var(--shk-primary-50);
      outline: 2px solid var(--shk-primary-500);
      outline-offset: -2px;
      color: var(--shk-primary-700);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true,
    },
  ],
})
export class SelectComponent implements ControlValueAccessor {
  protected getIcon = (name: string) => icons[name] ?? LucideChevronDown;

  options = input<SelectOption[]>([]);
  multiple = input<boolean>(false);
  validCombinations = input<string[][] | undefined>(undefined);
  placeholder = input<string>('Seleccionar...');
  label = input<string | undefined>(undefined);
  isLoading = input<boolean>(false);
  isAllDataLoaded = input<boolean>(false);
  allowCustomEntries = input<boolean>(false);
  formGroup = input<FormGroup | undefined>(undefined);
  isSearchable = input<boolean>(false);
  itemsPerPage = input<number>(10);
  control = input<FormControl | undefined>(undefined);
  usePagination = input<boolean>(false);
  disabled = input<boolean>(false);
  errorMessages = input<{ [key: string]: string }>({
    required: 'Este campo es requerido',
  });
  preserveSearchOnLoad = input<boolean>(false);
  emptyMessageKey = input<string>('common.no_records');
  dropdownUpward = input<boolean>(false);
  showEmptyOption = input<boolean>(true);

  selectionChange = output<any>();
  search = output<string>();

  filterInput = viewChild<ElementRef>('filterInput');
  private selectContainer = viewChild<ElementRef>('selectContainer');
  private selectTrigger = viewChild<ElementRef>('selectTrigger');
  private dropdownContainer = viewChild<ElementRef>('dropdownContainer');

  private _value = signal<any>(null);
  isOpen = signal<boolean>(false);
  focusedIndex = signal<number>(-1);
  searchTerm = signal<string>('');
  currentPage = signal<number>(1);
  private searchTermChanged = signal<boolean>(false);
  private _isDisabled = signal<boolean>(false);

  private debounceTimer: any = null;

  private errorTracker = signal<number>(0);
  hadError = signal<boolean>(false);
  private subscribed = signal<boolean>(false);
  private valueSubscribed = signal<boolean>(false);

  value = computed(() => this._value());

  isDisabled = computed(() => this.disabled() || this._isDisabled());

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

  displayValue = computed(() => {
    const val = this._value();
    const opts = this.options();
    const isMultiple = this.multiple();
    const ph = this.placeholder();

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

  getErrorMessages = computed(() => {
    this.errorTracker();

    const ctrl = this.actualControl();
    if (!ctrl?.errors) return [];

    const customErrors = this.errorMessages();
    const t = this.transloco;

    return Object.keys(ctrl.errors).map((errorKey) => {
      if (customErrors[errorKey]) return customErrors[errorKey];

      switch (errorKey) {
        case 'required':
          return t.translate('validation.required');
        case 'email':
          return t.translate('validation.email');
        case 'minlength':
          return t.translate('validation.minlength', {
            min: ctrl.errors!['minlength'].requiredLength,
          });
        case 'maxlength':
          return t.translate('validation.maxlength', {
            max: ctrl.errors!['maxlength'].requiredLength,
          });
        case 'pattern':
          return t.translate('validation.pattern');
        default:
          return t.translate('validation.invalid');
      }
    });
  });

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

  regularOptions = computed(() => {
    const opts = this.paginatedOptions().filter((option) => !option.custom);

    if (!this.multiple() && this.showEmptyOption()) {
      return [{ label: '- Sin selección -', value: null } as SelectOption, ...opts];
    }

    return opts;
  });

  totalPages = computed(() => {
    if (!this.usePagination()) {
      return 1;
    }

    const filtered = this.filteredOptions();
    const perPage = this.itemsPerPage();
    return Math.ceil(filtered.length / perPage);
  });

  hasSelectedValues = computed(() => {
    const val = this._value();
    if (this.multiple()) {
      return val && val.length > 0;
    }
    return !!val;
  });

  showCustomOption = computed(() => {
    const term = this.searchTerm();
    const opts = this.options();
    return (
      this.allowCustomEntries() &&
      term !== '' &&
      !opts.some((o) => o.value === term)
    );
  });

  private transloco = inject(TranslocoService);
  private onChange = (_: any) => {};
  private onTouched = () => {};
  private destroyRef = inject(DestroyRef);

  constructor(private elementRef: ElementRef) {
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

    effect(() => {
      const isMultiple = this.multiple();
      if (this._value() === null || this._value() === undefined) {
        this._value.set(isMultiple ? [] : null);
      }
    });

    effect(() => {
      this.options();
      this.currentPage.set(1);

      if (!this.preserveSearchOnLoad() || !this.searchTermChanged()) {
        this.searchTerm.set('');
      }
    });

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

    this.transloco.langChanges$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.errorTracker.update((v) => v + 1);
      });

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

  setDisabledState(isDisabled: boolean): void {
    this._isDisabled.set(isDisabled);
  }

  private markAsTouchedAndUpdate(): void {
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

  normalizeText(text: string): string {
    return text
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase();
  }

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

  private getSelectedIndex(): number {
    const currentVal = this._value();
    const options = this.regularOptions();
    if (currentVal === null || currentVal === undefined) return -1;
    const index = options.findIndex((opt) => opt.value === currentVal);
    return index >= 0 ? index : -1;
  }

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

  isSelected(option: SelectOption): boolean {
    const val = this._value();
    if (this.multiple()) {
      return Array.isArray(val) && val.includes(option.value);
    }
    return val === option.value;
  }

  nextPage() {
    const total = this.totalPages();
    const current = this.currentPage();
    if (current < total) {
      this.currentPage.set(current + 1);
    }
  }

  previousPage() {
    const current = this.currentPage();
    if (current > 1) {
      this.currentPage.set(current - 1);
    }
  }

  @HostListener('document:mousedown', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside && this.isOpen()) {
      this.markAsTouchedAndUpdate();
      this.isOpen.set(false);
      this.searchTerm.set('');
      this.focusedIndex.set(-1);
    }
  }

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

    this.markAsTouchedAndUpdate();
  }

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
    this.onTouched();
  }

  trackByFn(index: number, option: SelectOption): any {
    return option.value;
  }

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

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }
}