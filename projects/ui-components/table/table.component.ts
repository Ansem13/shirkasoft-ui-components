import {
  Component,
  input,
  output,
  inject,
  signal,
  computed,
  effect,
  linkedSignal,
  ChangeDetectionStrategy,
  untracked,
  ChangeDetectorRef,
  DestroyRef,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { debounceTime, Subject, Subscription } from 'rxjs';
import { LucideDynamicIcon, LucidePlus } from '@lucide/angular';
import { TagComponent, TagSeverity } from 'shirkasoft-ui-components/tag';
import { TooltipComponent } from 'shirkasoft-ui-components/tooltip';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';

export interface Column {
  field: string;
  header: string;
  sortable?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  width?: string;
  defaultSort?: true;
  filterType?: 'text' | 'exact' | 'select';
  filterOptions?: { label: string; value: any }[];
  template?: 'text' | 'tag';
  format?: (row: any) => string;
  tagValue?: (row: any) => string;
  tagSeverity?: (row: any) => TagSeverity | undefined;
  tagRounded?: boolean | ((row: any) => boolean);
  tagIcon?: string | ((row: any) => string);
  tagStyle?: (row: any) => Record<string, string | number> | undefined;
}

export interface TableAction {
  label: string;
  icon: string | any;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

export interface RowAction {
  label: string | ((data: any) => string);
  icon: string | ((data: any) => any) | any;
  onClick: (rowData: any) => void;
  class?: string | ((data: any) => string);
  isVisible?: (rowData: any) => boolean;
  isDisabled?: (rowData: any) => boolean;
}

export interface PageChangeEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

export interface FilterChangeEvent {
  filters: { [key: string]: any };
}

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Data table with sorting, column filters, global search, pagination,
 * row/header actions, tag cells and optional server-side mode.
 */
@Component({
  selector: 'shk-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslocoModule,
    LucideDynamicIcon,
    TagComponent,
    TooltipComponent,
  ],
  templateUrl: './table.component.html',
  styles: [
    `
      input:focus {
        outline: none;
      }
      input[type='text'] {
        font-weight: normal !important;
      }
      table th {
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      table td {
        white-space: normal;
        word-break: break-word;
      }
      td button svg {
        width: 1.125rem !important;
        height: 1.125rem !important;
      }
      td button:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .table-action-btn svg {
        width: 1rem !important;
        height: 1rem !important;
        min-width: 1rem !important;
        min-height: 1rem !important;
      }
      .table-action-btn {
        padding: 0.5rem !important;
        min-width: 2rem !important;
        min-height: 2rem !important;
        display: inline-flex !important;
        align-items: center !important;
        justify-content: center !important;
      }
      .table-scroll-wrapper {
        width: 100%;
        overflow-x: auto;
        overflow-y: hidden;
        border-radius: inherit;
        -webkit-overflow-scrolling: touch;
        container-type: inline-size;
      }
      .table-card {
        container-type: inline-size;
      }
      .table-pagination {
        container-type: inline-size;
      }
      @container (max-width: 640px) {
        .table-pagination {
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }
        .table-pagination > div {
          justify-content: center;
        }
      }
      .table-scroll-wrapper table {
        table-layout: fixed;
        width: 100%;
      }

      /*
        On wide screens the table behaves as before (auto columns stretching to
        100% of the container, no horizontal scroll). Only when the real
        container is narrow (container query, not a viewport media query, so it
        also works inside sidebars/panels) columns get a fixed width (see
        getColumnWidth in the TS) so the table's intrinsic width exceeds the
        container and horizontal scrolling actually works, snapping column by
        column. table-layout: auto is used in compact mode because with
        table-layout: fixed the table is forced to the container width and
        cannot overflow (dead scroll).
      */
      @container (max-width: 768px) {
        .table-scroll-wrapper {
          scroll-snap-type: x mandatory;
        }
        .table-scroll-wrapper table {
          table-layout: auto;
          width: 100%;
        }
        .table-scroll-wrapper th:not([data-shk-actions]),
        .table-scroll-wrapper td:not([data-shk-actions]) {
          min-width: var(--shk-col-width, 140px);
          max-width: var(--shk-col-width, 140px);
        }
        .table-scroll-wrapper th,
        .table-scroll-wrapper td {
          scroll-snap-align: start;
        }
      }
      .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `,
  ],
})
export class TableComponent {
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);
  private transloco = inject(TranslocoService);
  private destroyRef = inject(DestroyRef);

/** Maps icon names to lucide components, falling back to a plus icon. */
  protected getIcon = (name: any) => getIconFromCentral(name, LucidePlus);

  /**
   * Minimum width applied to each column (except `actions`, which keeps its
   * own computed width) only on narrow screens. On wide screens columns
   * stretch normally to fill the container width. Can be overridden per
   * column via `col.width`.
   */
  protected readonly DEFAULT_COLUMN_WIDTH = '140px';

  /** Returns the effective CSS width for a column ('actions' included). */
  getColumnWidth(col: Column): string {
    return col.width || this.DEFAULT_COLUMN_WIDTH;
  }

  /** Signal with the translated "Actions" header label. */
  private actionsHeaderLabel = toSignal(this.transloco.selectTranslate('common.actions'), {
    initialValue: 'Acciones',
  });

  /** Signal reacting to language changes so imperative translations are recomputed. */
  private currentLang = toSignal(this.transloco.langChanges$, {
    initialValue: this.transloco.getActiveLang(),
  });

  /** Reactive signal of loaded translations so pageReport is not stuck with raw keys. */
  private translations = toSignal(this.transloco.selectTranslation());

  /** Full dataset. In server-side mode only the current page rows. */
  data = input<any[]>([]);
  /** Column definitions (field, header, filterable, tag cell options, etc.). */
  columns = input<Column[]>([]);
  /** Number of rows displayed per page. */
  rowsPerPage = input<number>(10);
  /** Options shown in the rows-per-page selector. */
  rowsPerPageOptions = input<number[]>([10, 25, 50]);
  /** Whether the table is in loading state (shows the overlay/skeleton). */
  loading = input<boolean>(false);
  /** Whether to render the row actions column. */
  showActionRow = input<boolean>(true);
  /** Custom cell/header templates keyed by column field. */
  customTemplates = input<{ [key: string]: any }>({});
  /** Actions rendered in the table header. */
  headerActions = input<TableAction[]>([]);
  /** Actions rendered per row (icon, label, class, visibility/disabled). */
  rowActions = input<RowAction[]>([]);
  /** Whether the table container renders a drop shadow. */
  hasShadow = input<boolean>(true);
  /** Field used as the default initial sort. */
  defaultSortField = input<string>('');
  /** Order used by the default initial sort (1 asc, -1 desc). */
  defaultSortOrder = input<number>(1);
  /** Whether the global search input is shown. */
  showSearch = input<boolean>(true);
  /** Placeholder for the global search input. */
  searchPlaceholder = input<string>('');
  /** Message shown when there are no rows. */
  emptyMessage = input<string>('');
  /** Enables server-side pagination/filtering/sorting mode. */
  serverSide = input<boolean>(false);
  /** Total number of records in server-side mode (for pagination math). */
  totalRecords = input<number>(0);
  /** Optional prebuilt filter chips (label + value) shown above the table. */
  filters = input<{ label: string; value: string }[]>([]);
  /** Currently active filter chip value. */
  activeFilter = input<string>('');

  /** Emits when the user clicks the refresh button. */
  refresh = output<void>();
  /** Emits page changes (server-side mode) with first/rows/page info. */
  pageChange = output<PageChangeEvent>();
  /** Emits the active column filters. */
  filterChange = output<FilterChangeEvent>();
  /** Emits the debounced global search term. */
  searchChange = output<string>();
  /** Emits when a filter chip is clicked. */
  filterClick = output<string>();

  /** Internal copy of the input data used as the base for search/filter. */
  private originalData = signal<any[]>([]);
  /** Rows after the global search is applied. */
  searchedData = signal<any[]>([]);
  /** Rows after column filters are applied. */
  filteredData = signal<any[]>([]);
  /** Rows belonging to the current page (after slicing). */
  displayedData = signal<any[]>([]);
  /** Local total records after filtering (client mode). */
  localTotalRecords = signal<number>(0);
  /** Index of the first row of the current page. */
  first = signal<number>(0);
  /** Visibility map for each column filter input. */
  showFilterInput = signal<{ [key: string]: boolean }>({});
  /** Current global search term. */
  searchQuery = signal<string>('');
  /** Currently sorted field. */
  sortField = signal<string>('');
  /** Current sort direction (1 asc, -1 desc). */
  sortOrder = signal<number>(1);
  /** Local rows per page, kept in sync with the `rowsPerPage` input. */
  rowsPerPageLocal = linkedSignal(() => this.rowsPerPage());

  /** Total number of pages based on the effective record count. */
  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.effectiveTotalRecords() / this.rowsPerPageLocal())),
  );
  /** Current page number (1-based). */
  currentPage = computed(() => Math.floor(this.first() / this.rowsPerPageLocal()) + 1);

  /** Reactive form holding the value of each column filter. */
  columnFiltersForm!: FormGroup;

  /** Subjects used to debounce column filters (server mode) and search. */
  private filterSubject = new Subject<void>();
  private searchSubject = new Subject<string>();

  /**
   * Signature of the last built set of filterable fields (+filter type) to
   * avoid rebuilding the form (and losing user input) on reference changes.
   */
  private lastFilterFieldsSignature = '';
  private columnFilterSubscriptions: Subscription[] = [];

  /** Columns array with the leading `actions` column when row actions exist. */
  columnsWithActions = computed<Column[]>(() => {
    const columnsArray = this.columns();
    const showAction = this.showActionRow();
    const rowActionsArray = this.rowActions();
    const translatedHeader = this.actionsHeaderLabel();
    if (showAction && rowActionsArray.length > 0) {
      const visibleCount = Math.min(rowActionsArray.length, this.MAX_VISIBLE_ACTIONS);
      const hasDropdown = rowActionsArray.length > this.MAX_VISIBLE_ACTIONS;
      const extraWidth = hasDropdown ? 40 : 0;
      let baseWidth: string;
      if (visibleCount <= 2) {
        baseWidth = '110px';
      } else if (visibleCount <= 3) {
        baseWidth = '130px';
      } else {
        baseWidth = '170px';
      }
      const actionsWidth = `calc(${baseWidth} + ${extraWidth}px)`;
      return [
        {
          field: 'actions',
          header: translatedHeader || 'Acciones',
          width: actionsWidth,
          defaultSort: true,
        },
        ...columnsArray,
      ];
    }
    return [...columnsArray];
  });

  /** Total records: server-provided in server mode, locally computed otherwise. */
  effectiveTotalRecords = computed(() => {
    return this.serverSide() ? this.totalRecords() : this.localTotalRecords();
  });
  /**
   * Rows rendered by the template: the input data in server-side mode or the
   * locally sliced/page current rows otherwise.
   */
  effectiveDisplayedData = computed(() => {
    return this.serverSide() ? this.data() : this.displayedData();
  });

  /**
   * Reactive "X to Y of Z" report. Depends on loaded translations and the
   * active language so it always reflects the translated template.
   */
  pageReport = computed(() => {
    this.translations(); // forces recomputation when translations finish loading
    this.currentLang(); // forces recomputation when the language changes
    const total = this.effectiveTotalRecords();
    if (total === 0) {
      return this.transloco.translate('table.pageReport', {
        from: 0,
        to: 0,
        total: 0,
      });
    }
    const from = this.first() + 1;
    const to = Math.min(this.first() + this.rowsPerPageLocal(), total);
    return this.transloco.translate('table.pageReport', { from, to, total });
  });

  constructor() {
    this.columnFiltersForm = this.fb.group({});

    // Debounced column-filter changes (server-side mode only).
    this.filterSubject
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        if (this.serverSide()) {
          this.emitFilterChange();
        }
      });

    // Debounced global search changes (server-side mode only).
    this.searchSubject
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.searchChange.emit(value);
      });

    // When input data changes, refresh the internal copy and re-apply filters
    // unless the server already handles the filtering.
    effect(() => {
      const newData = this.data();
      untracked(() => {
        this.originalData.set([...newData]);
        if (!this.serverSide()) {
          this.applyFilters();
        }
      });
    });

    // Rebuild the column filter form whenever the columns change.
    effect(() => {
      const cols = this.columns();
      untracked(() => {
        this.setupColumnFilters(cols);
      });
    });

    // Apply the default sort once when the default fields are provided.
    effect(() => {
      const field = this.defaultSortField();
      const order = this.defaultSortOrder();
      if (field) {
        untracked(() => {
          this.sortField.set(field);
          this.sortOrder.set(order);
          if (!this.serverSide()) {
            this.applySort();
            this.updateDisplayedData();
          }
        });
      }
    });

    // Apply the global search locally whenever the term changes.
    effect(() => {
      const query = this.searchQuery();
      untracked(() => {
        if (!this.serverSide()) {
          this.applySearch();
        }
      });
    });
  }

  /**
   * Builds (or keeps) the reactive form with one control per filterable
   * column. The form is only rebuilt when the set of filterable
   * fields/filter types changes, preserving the values already typed by the
   * user otherwise. Previous subscriptions are unsubscribed to avoid leaks.
   */
  private setupColumnFilters(cols: Column[]) {
    const filterableCols = cols.filter((c) => c.filter);
    const signature = filterableCols.map((c) => `${c.field}:${c.filterType ?? 'text'}`).join('|');

    if (signature === this.lastFilterFieldsSignature && this.columnFiltersForm) {
      return;
    }
    this.lastFilterFieldsSignature = signature;

    // Clean up previous subscriptions before rebuilding.
    this.columnFilterSubscriptions.forEach((sub) => sub.unsubscribe());
    this.columnFilterSubscriptions = [];

    const previousValues: { [key: string]: any } = {};
    if (this.columnFiltersForm) {
      Object.keys(this.columnFiltersForm.controls).forEach((field) => {
        previousValues[field] = this.columnFiltersForm.get(field)?.value;
      });
    }

    const filterControls: any = {};
    const filterVisibility: { [key: string]: boolean } = { ...this.showFilterInput() };
    filterableCols.forEach((col) => {
      const defaultValue = col.filterType === 'select' ? null : '';
      const preserved = previousValues.hasOwnProperty(col.field)
        ? previousValues[col.field]
        : defaultValue;
      filterControls[col.field] = [preserved];
      if (!(col.field in filterVisibility)) {
        filterVisibility[col.field] = false;
      }
    });

    this.columnFiltersForm = this.fb.group(filterControls);
    this.showFilterInput.set(filterVisibility);

    Object.keys(this.columnFiltersForm.controls).forEach((field) => {
      const sub = this.columnFiltersForm
        .get(field)
        ?.valueChanges.pipe(takeUntilDestroyed(this.destroyRef))
        .subscribe(() => {
          this.first.set(0);
          if (this.serverSide()) {
            this.filterSubject.next();
          } else {
            this.applyFilters();
          }
          this.cdr.markForCheck();
        });
      if (sub) {
        this.columnFilterSubscriptions.push(sub);
      }
    });
  }

  /** Collects the non-empty column filter values and emits them. */
  private emitFilterChange() {
    const filters: { [key: string]: any } = {};
    Object.keys(this.columnFiltersForm.controls).forEach((field) => {
      const value = this.columnFiltersForm.get(field)?.value;
      if (value !== null && value !== undefined && value !== '') {
        filters[field] = value;
      }
    });
    this.filterChange.emit({ filters });
  }

  /** Applies the global search over the original data (client mode). */
  private applySearch() {
    const original = this.originalData();
    const query = this.searchQuery().toLowerCase();
    if (!query) {
      this.searchedData.set([...original]);
    } else {
      const filtered = original.filter((item) => {
        return Object.values(item).some((val) => {
          if (val === null || val === undefined) return false;
          return String(val).toLowerCase().includes(query);
        });
      });
      this.searchedData.set(filtered);
    }
    this.applyColumnFilters();
  }

  /** Entry point that applies search (which cascades into column filters). */
  private applyFilters() {
    this.applySearch();
  }

  /**
   * Applies every column filter on top of the searched data using each
   * column's `filterType` ('select', 'exact' or text contains).
   */
  private applyColumnFilters() {
    const data = this.searchedData();
    let filtered = [...data];
    this.columns().forEach((col) => {
      if (col.filter) {
        const filterValue = this.columnFiltersForm.get(col.field)?.value;
        if (filterValue !== null && filterValue !== undefined && filterValue !== '') {
          if (col.filterType === 'select') {
            filtered = filtered.filter((item) => item[col.field] == filterValue);
          } else if (col.filterType === 'exact') {
            const searchTerm = String(filterValue).toLowerCase();
            filtered = filtered.filter(
              (item) => String(item[col.field]).toLowerCase() === searchTerm,
            );
          } else {
            const searchTerm = String(filterValue).toLowerCase();
            filtered = filtered.filter((item) =>
              String(item[col.field]).toLowerCase().includes(searchTerm),
            );
          }
        }
      }
    });
    this.filteredData.set(filtered);
    this.localTotalRecords.set(filtered.length);
    this.applySort();
    this.updateDisplayedData();
  }

  /** Slices the filtered rows for the current page. */
  private updateDisplayedData() {
    const filtered = this.filteredData();
    const firstIndex = this.first();
    const rows = this.rowsPerPageLocal();
    const displayed = filtered.slice(firstIndex, firstIndex + rows);
    this.displayedData.set(displayed);
  }

  /** Emits the filter chip clicked in the template. */
  onFilterClick(value: string) {
    this.filterClick.emit(value);
  }

  /** Toggles the sort direction of a column (first click sorts ascending). */
  toggleSort(field: string) {
    if (this.sortField() === field) {
      this.sortOrder.set(this.sortOrder() * -1);
    } else {
      this.sortField.set(field);
      this.sortOrder.set(1);
    }
    this.first.set(0);
    if (!this.serverSide()) {
      this.applySort();
      this.updateDisplayedData();
    }
  }

  /**
   * Sorts the filtered rows by the current field. Rows with null/undefined
   * values are always kept at the end regardless of sort direction.
   */
  private applySort() {
    const field = this.sortField();
    const order = this.sortOrder();
    if (!field) return;
    const data = [...this.filteredData()];
    data.sort((a, b) => {
      const va = a[field];
      const vb = b[field];
      if (va == null && vb == null) return 0;
      if (va == null) return 1; // nulls always at the end
      if (vb == null) return -1;
      if (va < vb) return -1 * order;
      if (va > vb) return 1 * order;
      return 0;
    });
    this.filteredData.set(data);
  }

  /** Handles the global search input (updates query, resets page, debounces server mode). */
  onSearchInput(value: string) {
    this.searchQuery.set(value);
    this.first.set(0);
    if (this.serverSide()) {
      this.searchSubject.next(value);
    }
  }

  /** Clears a column filter value and hides its input. */
  clearFilter(field: string) {
    const column = this.columns().find((col) => col.field === field);
    const value = column?.filterType === 'select' ? null : '';
    this.columnFiltersForm.get(field)?.setValue(value);
    const visibility = this.showFilterInput();
    this.showFilterInput.set({ ...visibility, [field]: false });
    this.cdr.markForCheck();
  }

  /** Toggles the visibility of a column filter input. */
  toggleFilter(field: string) {
    const visibility = this.showFilterInput();
    this.showFilterInput.set({ ...visibility, [field]: !visibility[field] });
    this.cdr.markForCheck();
  }

  /**
   * Whether a column filter is non-empty. Avoids treating the number 0 as
   * "no value".
   */
  hasFilterValue(field: string): boolean {
    const value = this.columnFiltersForm.get(field)?.value;
    return value !== null && value !== undefined && value !== '';
  }

  /** Returns the reactive page report string (template helper). */
  getPageReport(): string {
    return this.pageReport();
  }

  /** Goes to the first page (emits pageChange in server-side mode). */
  goToFirst() {
    const rows = this.rowsPerPageLocal();
    this.first.set(0);
    if (this.serverSide()) {
      this.pageChange.emit({
        first: 0,
        rows,
        page: 0,
        pageCount: Math.ceil(this.totalRecords() / rows),
      });
    } else {
      this.updateDisplayedData();
    }
  }

  /** Goes to the last page (emits pageChange in server-side mode). */
  goToLast() {
    const total = this.serverSide() ? this.totalRecords() : this.filteredData().length;
    const rows = this.rowsPerPageLocal();
    const lastFirst = Math.max(0, Math.ceil(total / rows) * rows - rows);
    this.first.set(lastFirst);
    if (this.serverSide()) {
      const page = Math.floor(lastFirst / rows);
      this.pageChange.emit({
        first: lastFirst,
        rows,
        page,
        pageCount: Math.ceil(total / rows),
      });
    } else {
      this.updateDisplayedData();
    }
  }

  /** Updates rows-per-page and resets to the first page. */
  onRowsPerPageChange(rows: number) {
    rows = Number(rows);
    this.rowsPerPageLocal.set(rows);
    this.first.set(0);
    if (this.serverSide()) {
      this.pageChange.emit({
        first: 0,
        rows,
        page: 0,
        pageCount: Math.ceil(this.totalRecords() / rows),
      });
    } else {
      this.updateDisplayedData();
    }
  }

  /** Emits the refresh output. */
  refreshData() {
    this.refresh.emit();
  }

  /** Whether the current page is the first one. */
  isFirstPage(): boolean {
    return this.first() === 0;
  }

  /** Whether the current page is the last one. */
  isLastPage(): boolean {
    const total = this.effectiveTotalRecords();
    return this.first() + this.rowsPerPageLocal() >= total;
  }

  /** Moves to the next page (emits pageChange in server-side mode). */
  next() {
    const total = this.serverSide() ? this.totalRecords() : this.filteredData().length;
    const rows = this.rowsPerPageLocal();
    let first = this.first() + rows;
    if (first >= total) {
      first = total - rows;
    }
    this.first.set(first);
    if (this.serverSide()) {
      const page = Math.floor(first / rows);
      this.pageChange.emit({
        first,
        rows,
        page,
        pageCount: Math.ceil(total / rows),
      });
    } else {
      this.updateDisplayedData();
    }
  }

  /** Moves to the previous page (emits pageChange in server mode). */
  prev() {
    const rows = this.rowsPerPageLocal();
    let first = this.first() - rows;
    const total = this.serverSide() ? this.totalRecords() : this.filteredData().length;
    if (first < 0) {
      first = 0;
    }
    this.first.set(first);
    if (this.serverSide()) {
      const page = Math.floor(first / rows);
      this.pageChange.emit({
        first,
        rows,
        page,
        pageCount: Math.ceil(total / rows),
      });
    } else {
      this.updateDisplayedData();
    }
  }

  /** Resets the table to the first page. */
  reset() {
    this.goToFirst();
  }

  /** Resolves the row action label, static or per-row function. */
  getRowActionLabel(action: RowAction, rowData: any): string {
    return typeof action.label === 'function' ? action.label(rowData) : action.label;
  }

  /**
   * Resolves the row action icon: a lucide component, a function returning
   * the icon name, or a raw string resolved by the central icon map.
   */
  getRowActionIconName(action: RowAction, rowData: any): any {
    const icon = action.icon;
    if (typeof icon === 'function') {
      if (icon.prototype === undefined) {
        return icon(rowData);
      }
      return icon;
    }
    return icon;
  }

  /** Resolves the CSS class of a row action, static or per-row function. */
  getRowActionClass(action: RowAction, rowData: any): string {
    if (!action.class) return '';
    return typeof action.class === 'function' ? action.class(rowData) : action.class;
  }

  /** Whether a header action is disabled. */
  isHeaderActionDisabled(action: TableAction): boolean {
    return action.isDisabled ? action.isDisabled() : false;
  }

  /** Whether a header action is visible. */
  isHeaderActionVisible(action: TableAction): boolean {
    return action.isVisible ? action.isVisible() : true;
  }

  /** Whether a row action is disabled for the given row. */
  isRowActionDisabled(action: RowAction, rowData: any): boolean {
    return action.isDisabled ? action.isDisabled(rowData) : false;
  }

  /** Whether a row action is visible for the given row. */
  isRowActionVisible(action: RowAction, rowData: any): boolean {
    return action.isVisible ? action.isVisible(rowData) : true;
  }

  /** Truncates a value with an ellipsis past the given character limit. */
  truncate(value: any, limit: number = 30): string {
    if (value === null || value === undefined) return '';
    const str = String(value);
    return str.length > limit ? str.slice(0, limit) + '\u2026' : str;
  }

  /** Resolves the value displayed inside a tag cell, static or per-row function. */
  getTagValue(col: Column, rowData: any): string {
    return col.tagValue ? col.tagValue(rowData) : String(rowData[col.field] ?? '');
  }

  /** Resolves and validates the tag severity, falling back to 'secondary'. */
  getTagSeverity(col: Column, rowData: any): TagSeverity {
    const raw = col.tagSeverity ? col.tagSeverity(rowData) : 'secondary';
    const allowed: TagSeverity[] = [
      'secondary',
      'success',
      'info',
      'warning',
      'danger',
      'contrast',
    ];
    return allowed.includes(raw as TagSeverity) ? (raw as TagSeverity) : 'secondary';
  }

  /** Resolves whether the tag in a cell is rounded, static or per-row function. */
  getTagRounded(col: Column, rowData: any): boolean {
    if (typeof col.tagRounded === 'function') return col.tagRounded(rowData);
    return col.tagRounded ?? false;
  }

  /** Resolves the icon shown inside a tag cell, static or per-row function. */
  getTagIcon(col: Column, rowData: any): string {
    if (typeof col.tagIcon === 'function') return col.tagIcon(rowData);
    return col.tagIcon ?? '';
  }

  /** Resolves the CSS styles of a tag cell, static or per-row function. */
  getTagStyle(col: Column, rowData: any): Record<string, string | number> {
    return col.tagStyle ? col.tagStyle(rowData) || {} : {};
  }

  /**
   * trackBy for row identity: prefers `id`/`_id` and falls back to the index.
   */
  trackByRow(row: any, index: number): any {
    return row?.id ?? row?._id ?? index;
  }

  /** Keyboard support (Enter/Space) for sorting a column header. */
  onHeaderKeydown(event: KeyboardEvent, col: Column) {
    if (col.field === 'actions' || !col.sortable) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggleSort(col.field);
    }
  }

  /** Accessible aria-sort value for a given column header. */
  getAriaSort(col: Column): 'ascending' | 'descending' | 'none' {
    if (col.field === 'actions' || !col.sortable) return 'none';
    if (this.sortField() !== col.field) return 'none';
    return this.sortOrder() === 1 ? 'ascending' : 'descending';
  }

  /** Maximum number of row actions shown directly before collapsing into a dropdown. */
  protected readonly MAX_VISIBLE_ACTIONS = 4;

  /** Tracks which row's "more actions" dropdown is currently open (keyed by row identity). */
  actionsDropdownOpen = signal<Record<string, boolean>>({});

  /** Returns the row actions that should be displayed as direct icon buttons. */
  getVisibleRowActions(rowData: any): RowAction[] {
    const visible = this.rowActions().filter((a) => this.isRowActionVisible(a, rowData));
    return visible.slice(0, this.MAX_VISIBLE_ACTIONS);
  }

  /** Returns the row actions that overflow into the "more" dropdown. */
  getHiddenRowActions(rowData: any): RowAction[] {
    const visible = this.rowActions().filter((a) => this.isRowActionVisible(a, rowData));
    return visible.slice(this.MAX_VISIBLE_ACTIONS);
  }

  /** Toggles the "more actions" dropdown for a given row, closing any other open dropdown. */
  toggleActionsDropdown(rowData: any, event?: Event) {
    const key = this.getRowKey(rowData);
    const current = this.actionsDropdownOpen();
    const wasOpen = !!current[key];
    const next: Record<string, boolean> = {};
    if (!wasOpen) {
      next[key] = true;
    }
    this.actionsDropdownOpen.set(next);
    if (!wasOpen) {
      this.computeDropdownPosition(event);
    }
  }

  /** Computes the fixed position of the dropdown so it's not clipped by overflow. */
  dropdownPosition = signal<{ top: number; left: number }>({ top: 0, left: 0 });

  private computeDropdownPosition(event?: Event) {
    if (!event) return;
    const target = (event.currentTarget || event.target) as HTMLElement;
    const rect = target.getBoundingClientRect();
    const dropdownHeight = 180;
    const spaceBelow = window.innerHeight - rect.bottom;
    let top = rect.bottom + 4;
    let left = rect.right - 160;
    if (spaceBelow < dropdownHeight) {
      top = rect.top - dropdownHeight - 4;
    }
    if (left < 8) {
      left = 8;
    }
    this.dropdownPosition.set({ top, left });
  }

  /** Whether the "more actions" dropdown is open for a given row. */
  isActionsDropdownOpen(rowData: any): boolean {
    const key = this.getRowKey(rowData);
    return !!this.actionsDropdownOpen()[key];
  }

  /** Returns a unique key for a row to track dropdown state. */
  private getRowKey(rowData: any): string {
    return String(rowData?.id ?? rowData?._id ?? JSON.stringify(rowData));
  }

  /** Closes all open action dropdowns when clicking anywhere on the document. */
  @HostListener('document:click')
  onDocumentClick() {
    const current = this.actionsDropdownOpen();
    const hasOpen = Object.values(current).some((v) => v);
    if (hasOpen) {
      this.actionsDropdownOpen.set({});
    }
  }
}
