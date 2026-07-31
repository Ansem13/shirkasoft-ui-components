import {
  Component,
  input,
  output,
  inject,
  signal,
  computed,
  effect,
  ChangeDetectionStrategy,
  untracked,
  ChangeDetectorRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { debounceTime, Subject } from 'rxjs';
import {
  LucideDynamicIcon,
  LucideArrowUp,
  LucideArrowDown,
  LucideArrowUpDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideChevronsLeft,
  LucideChevronsRight,
  LucideSearch,
  LucideX,
  LucideLoader,
  LucideInbox,
  LucideFunnel,
  LucidePencil,
  LucideTrash2,
  LucideEye,
  LucideKey,
  LucideUserPen,
  LucideToggleRight,
  LucideToggleLeft,
  LucideDownload,
  LucideUpload,
  LucidePlus,
  LucideEyeOff,
  LucideRefreshCw,
  LucideCirclePlus,
  LucideFileSpreadsheet,
  LucidePresentation,
  LucideFile,
  LucideFileText,
  LucideArchive,
  LucideCircleCheck,
  LucideCircleX,
  LucideCheck,
  LucideCopy,
  LucideShare2,
  LucidePlay,
  LucideVideo,
  LucideStar,
  LucideClock,
  LucideSettings,
  LucideLogOut,
  LucideUser,
  LucideUserCheck,
  LucideUserRoundX,
  LucideUserPlus,
  LucideBuilding,
  LucideLandmark,
  LucidePackage,
  LucideBox,
  LucideTags,
  LucideTag,
  LucideTruck,
  LucideUsers,
  LucideReceipt,
  LucideBot,
  LucideLineChart,
  LucideDollarSign,
  LucidePercent,
  LucideCalculator,
  LucideShieldCheck,
  LucideUserCog,
  LucideWarehouse,
  LucideList,
} from '@lucide/angular';

const icons: Record<string, any> = {
  'chevrons-left': LucideChevronsLeft,
  'chevrons-right': LucideChevronsRight,
  'chevron-left': LucideChevronLeft,
  'chevron-right': LucideChevronRight,
  'arrow-up': LucideArrowUp,
  'arrow-down': LucideArrowDown,
  'arrow-up-down': LucideArrowUpDown,
  search: LucideSearch,
  x: LucideX,
  loader: LucideLoader,
  inbox: LucideInbox,
  filter: LucideFunnel,
  funnel: LucideFunnel,
  pencil: LucidePencil,
  edit: LucidePencil,
  'trash-2': LucideTrash2,
  delete: LucideTrash2,
  eye: LucideEye,
  view: LucideEye,
  key: LucideKey,
  'change-password': LucideKey,
  'user-pen': LucideUserPen,
  'edit-user': LucideUserPen,
  'toggle-right': LucideToggleRight,
  activate: LucideToggleRight,
  'toggle-left': LucideToggleLeft,
  deactivate: LucideToggleLeft,
  download: LucideDownload,
  export: LucideDownload,
  upload: LucideUpload,
  import: LucideUpload,
  plus: LucidePlus,
  add: LucidePlus,
  'circle-plus': LucideCirclePlus,
  'eye-off': LucideEyeOff,
  'refresh-cw': LucideRefreshCw,
  'file-spreadsheet': LucideFileSpreadsheet,
  presentation: LucidePresentation,
  file: LucideFile,
  'file-text': LucideFileText,
  archive: LucideArchive,
  'circle-check': LucideCircleCheck,
  'circle-x': LucideCircleX,
  check: LucideCheck,
  copy: LucideCopy,
  'share-2': LucideShare2,
  play: LucidePlay,
  video: LucideVideo,
  star: LucideStar,
  clock: LucideClock,
  settings: LucideSettings,
  'log-out': LucideLogOut,
  logout: LucideLogOut,
  user: LucideUser,
  'user-check': LucideUserCheck,
  'user-round-x': LucideUserRoundX,
  'user-plus': LucideUserPlus,
  building: LucideBuilding,
  landmark: LucideLandmark,
  package: LucidePackage,
  box: LucideBox,
  tags: LucideTags,
  tag: LucideTag,
  truck: LucideTruck,
  users: LucideUsers,
  receipt: LucideReceipt,
  bot: LucideBot,
  'line-chart': LucideLineChart,
  'dollar-sign': LucideDollarSign,
  percent: LucidePercent,
  calculator: LucideCalculator,
  'shield-check': LucideShieldCheck,
  'user-cog': LucideUserCog,
  warehouse: LucideWarehouse,
  list: LucideList,
};

function getIcon(name: string): any {
  return icons[name] ?? LucidePlus;
}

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
  tagSeverity?: (
    row: any,
  ) => 'success' | 'danger' | 'warn' | 'info' | undefined;
  tagStyle?: (row: any) => { [key: string]: string } | undefined;
}

export interface TableAction {
  label: string;
  icon: string;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

export interface RowAction {
  label: string | ((data: any) => string);
  icon: string | ((data: any) => string);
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

@Component({
  selector: 'shk-table',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    TranslocoModule,
    LucideDynamicIcon,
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
      }

      table td {
        white-space: nowrap;
        text-overflow: ellipsis;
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
        -webkit-overflow-scrolling: touch;
      }

      .table-scroll-wrapper table {
        table-layout: fixed;
        min-width: 100%;
      }
    `,
  ],
})
export class TableComponent {
  private fb = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef);
  private transloco = inject(TranslocoService);

  protected getIcon = getIcon;

  private actionsHeaderLabel = toSignal(
    this.transloco.selectTranslate('common.actions'),
    { initialValue: 'Acciones' },
  );

  data = input<any[]>([]);
  columns = input<Column[]>([]);
  rowsPerPage = input<number>(10);
  rowsPerPageOptions = input<number[]>([10, 25, 50]);
  loading = input<boolean>(false);
  showActionRow = input<boolean>(true);
  customTemplates = input<{ [key: string]: any }>({});
  headerActions = input<TableAction[]>([]);
  rowActions = input<RowAction[]>([]);
  hasShadow = input<boolean>(true);
  defaultSortField = input<string>('');
  defaultSortOrder = input<number>(1);
  showSearch = input<boolean>(true);
  searchPlaceholder = input<string>('');
  emptyMessage = input<string>('');

  serverSide = input<boolean>(false);
  totalRecords = input<number>(0);

  filters = input<{ label: string; value: string }[]>([]);
  activeFilter = input<string>('');

  refresh = output<void>();
  pageChange = output<PageChangeEvent>();
  filterChange = output<FilterChangeEvent>();
  searchChange = output<string>();
  filterClick = output<string>();

  private originalData = signal<any[]>([]);
  searchedData = signal<any[]>([]);
  filteredData = signal<any[]>([]);
  displayedData = signal<any[]>([]);
  localTotalRecords = signal<number>(0);
  first = signal<number>(0);
  showFilterInput = signal<{ [key: string]: boolean }>({});
  searchQuery = signal<string>('');
  sortField = signal<string>('');
  sortOrder = signal<number>(1);
  rowsPerPageLocal = signal<number>(10);

  totalPages = computed(() =>
    Math.max(
      1,
      Math.ceil(this.effectiveTotalRecords() / this.rowsPerPageLocal()),
    ),
  );

  currentPage = computed(
    () => Math.floor(this.first() / this.rowsPerPageLocal()) + 1,
  );

  columnFiltersForm!: FormGroup;

  private filterSubject = new Subject<void>();

  columnsWithActions = computed<Column[]>(() => {
    const columnsArray = this.columns();
    const showAction = this.showActionRow();
    const rowActionsArray = this.rowActions();
    const translatedHeader = this.actionsHeaderLabel();

    if (showAction && rowActionsArray.length > 0) {
      const actionsWidth =
        rowActionsArray.length <= 2
          ? '110px'
          : rowActionsArray.length <= 3
            ? '130px'
            : '170px';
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

  effectiveTotalRecords = computed(() => {
    return this.serverSide() ? this.totalRecords() : this.localTotalRecords();
  });

  effectiveDisplayedData = computed(() => {
    return this.serverSide() ? this.data() : this.displayedData();
  });

  activeFilters = computed(() => {
    const form = this.columnFiltersForm;
    if (!form) return {};

    const active: { [key: string]: any } = {};
    Object.keys(form.controls).forEach((field) => {
      const value = form.get(field)?.value;
      if (value !== null && value !== undefined && value !== '') {
        active[field] = value;
      }
    });
    return active;
  });

  constructor() {
    this.columnFiltersForm = this.fb.group({});

    this.filterSubject.pipe(debounceTime(300)).subscribe(() => {
      if (this.serverSide()) {
        this.emitFilterChange();
      }
    });

    effect(() => {
      const newData = this.data();
      untracked(() => {
        this.originalData.set([...newData]);
        if (!this.serverSide()) {
          this.applyFilters();
        }
      });
    });

    effect(() => {
      const cols = this.columns();
      untracked(() => {
        this.setupColumnFilters(cols);
      });
    });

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

    effect(() => {
      const activeFilters = this.activeFilters();
      untracked(() => {
        if (!this.serverSide()) {
          this.applyFilters();
        }
      });
    });

    effect(() => {
      const query = this.searchQuery();
      untracked(() => {
        if (!this.serverSide()) {
          this.applySearch();
        }
      });
    });

    effect(() => {
      this.rowsPerPageLocal.set(this.rowsPerPage());
    });
  }

  private setupColumnFilters(cols: Column[]) {
    const filterControls: any = {};
    const filterVisibility: { [key: string]: boolean } = {};

    cols.forEach((col) => {
      if (col.filter) {
        filterControls[col.field] = [col.filterType === 'select' ? null : ''];
        filterVisibility[col.field] = false;
      }
    });

    this.columnFiltersForm = this.fb.group(filterControls);
    this.showFilterInput.set(filterVisibility);

    Object.keys(this.columnFiltersForm.controls).forEach((field) => {
      this.columnFiltersForm.get(field)?.valueChanges.subscribe(() => {
        this.first.set(0);

        if (this.serverSide()) {
          this.filterSubject.next();
        } else {
          this.applyFilters();
        }

        this.cdr.markForCheck();
      });
    });
  }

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

  private applyFilters() {
    this.applySearch();
  }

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

  private updateDisplayedData() {
    const filtered = this.filteredData();
    const firstIndex = this.first();
    const rows = this.rowsPerPageLocal();
    const displayed = filtered.slice(firstIndex, firstIndex + rows);
    this.displayedData.set(displayed);
  }

  onFilterClick(value: string) {
    this.filterClick.emit(value);
  }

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

  private applySort() {
    const field = this.sortField();
    const order = this.sortOrder();
    if (!field) return;
    const data = [...this.filteredData()];
    data.sort((a, b) => {
      const va = a[field];
      const vb = b[field];
      if (va == null) return 1;
      if (vb == null) return -1;
      if (va < vb) return -1 * order;
      if (va > vb) return 1 * order;
      return 0;
    });
    this.filteredData.set(data);
  }

  onSearchInput(value: string) {
    this.searchQuery.set(value);
    this.first.set(0);

    if (this.serverSide()) {
      this.searchChange.emit(value);
    }
  }

  clearFilter(field: string) {
    const column = this.columns().find((col) => col.field === field);
    const value = column?.filterType === 'select' ? null : '';
    this.columnFiltersForm.get(field)?.setValue(value);

    const visibility = this.showFilterInput();
    this.showFilterInput.set({ ...visibility, [field]: false });
    this.cdr.markForCheck();
  }

  toggleFilter(field: string) {
    const visibility = this.showFilterInput();
    this.showFilterInput.set({ ...visibility, [field]: !visibility[field] });
    this.cdr.markForCheck();
  }

  getPageReport(): string {
    const total = this.effectiveTotalRecords();
    if (total === 0)
      return this.transloco.translate('table.pageReport', {
        from: 0,
        to: 0,
        total: 0,
      });
    const from = this.first() + 1;
    const to = Math.min(this.first() + this.rowsPerPageLocal(), total);
    return this.transloco.translate('table.pageReport', { from, to, total });
  }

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

  goToLast() {
    const total = this.serverSide()
      ? this.totalRecords()
      : this.filteredData().length;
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

  refreshData() {
    this.refresh.emit();
  }

  isFirstPage(): boolean {
    return this.first() === 0;
  }

  isLastPage(): boolean {
    const total = this.effectiveTotalRecords();
    return this.first() + this.rowsPerPageLocal() >= total;
  }

  next() {
    const total = this.serverSide()
      ? this.totalRecords()
      : this.filteredData().length;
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

  prev() {
    const rows = this.rowsPerPageLocal();
    let first = this.first() - rows;
    const total = this.serverSide()
      ? this.totalRecords()
      : this.filteredData().length;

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

  reset() {
    this.goToFirst();
  }

  getRowActionLabel(action: RowAction, rowData: any): string {
    return typeof action.label === 'function'
      ? action.label(rowData)
      : action.label;
  }

  getRowActionIconName(action: RowAction, rowData: any): string {
    return typeof action.icon === 'function'
      ? action.icon(rowData)
      : action.icon;
  }

  getRowActionClass(action: RowAction, rowData: any): string {
    if (!action.class) return '';
    return typeof action.class === 'function'
      ? action.class(rowData)
      : action.class;
  }

  isHeaderActionDisabled(action: TableAction): boolean {
    return action.isDisabled ? action.isDisabled() : false;
  }

  isHeaderActionVisible(action: TableAction): boolean {
    return action.isVisible ? action.isVisible() : true;
  }

  isRowActionDisabled(action: RowAction, rowData: any): boolean {
    return action.isDisabled ? action.isDisabled(rowData) : false;
  }

  isRowActionVisible(action: RowAction, rowData: any): boolean {
    return action.isVisible ? action.isVisible(rowData) : true;
  }

  truncate(value: any, limit: number = 30): string {
    if (value === null || value === undefined) return '';
    const str = String(value);
    return str.length > limit ? str.slice(0, limit) + '\u2026' : str;
  }

  getTagClass(severity?: string): string {
    switch (severity) {
      case 'success':
        return '_shk-bg-green-soft _shk-text-green-600';
      case 'danger':
        return '_shk-bg-red-soft _shk-text-red-600';
      case 'warn':
        return '_shk-bg-yellow-soft _shk-text-yellow-600';
      case 'info':
        return '_shk-bg-blue-soft _shk-text-blue-600';
      default:
        return '_shk-bg-surface-100 _shk-text-surface-700 dark:[background-color:var(--shk-surface-700)] dark:[color:var(--shk-surface-300)]';
    }
  }
}
