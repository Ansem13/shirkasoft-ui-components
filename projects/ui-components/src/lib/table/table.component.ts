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
  DestroyRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal, takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { debounceTime, Subject, Subscription } from 'rxjs';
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
import { TagComponent, TagSeverity } from '../tag/tag.component';
import { TooltipComponent } from '../tooltip/tooltip.component';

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
  tagSeverity?: (row: any) => TagSeverity | undefined;
  tagRounded?: boolean | ((row: any) => boolean);
  tagIcon?: string | ((row: any) => string);
  tagStyle?: (row: any) => Record<string, string | number> | undefined;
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
        white-space: nowrap;
        overflow: hidden;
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
        overflow-y: hidden;
        border-radius: inherit;
        -webkit-overflow-scrolling: touch;
        container-type: inline-size;
      }
      .table-scroll-wrapper table {
        table-layout: fixed;
        width: 100%;
      }

      /*
        FIX responsive: en pantallas anchas la tabla se comporta igual que
        antes (columnas 'auto' estirándose al 100% del contenedor, sin
        scroll horizontal). Solo cuando el contenedor real de la tabla es
        angosto (container query, no media query de viewport: así funciona
        también con sidebar/paneles) las columnas pasan a un ancho fijo real
        (ver getColumnWidth en el TS) para que la tabla tenga un ancho
        intrínseco mayor al del contenedor y el scroll horizontal funcione
        de verdad, con snap columna por columna. Se usa table-layout: auto
        en modo compacto porque con table-layout: fixed la tabla se fuerza
        al ancho del contenedor y no desborda (el scroll queda muerto).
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

  protected getIcon = getIcon;

  /**
   * FIX responsive: ancho mínimo que toma cada columna (excepto 'actions',
   * que ya tiene su propio ancho calculado) SOLO en pantallas angostas
   * (ver el media query en `styles`). En pantallas anchas esta variable no
   * se usa: las columnas se estiran normalmente al 100% del contenedor,
   * igual que antes. Ajustable por columna vía `col.width` si alguna
   * necesita más o menos espacio en mobile.
   */
  protected readonly DEFAULT_COLUMN_WIDTH = '140px';

  getColumnWidth(col: Column): string {
    return col.width || this.DEFAULT_COLUMN_WIDTH;
  }

  private actionsHeaderLabel = toSignal(this.transloco.selectTranslate('common.actions'), {
    initialValue: 'Acciones',
  });

  // FIX #14: idioma como señal para que los textos traducidos de forma
  // imperativa (transloco.translate) se recalculen al cambiar de idioma.
  private currentLang = toSignal(this.transloco.langChanges$, {
    initialValue: this.transloco.getActiveLang(),
  });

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
    Math.max(1, Math.ceil(this.effectiveTotalRecords() / this.rowsPerPageLocal())),
  );
  currentPage = computed(() => Math.floor(this.first() / this.rowsPerPageLocal()) + 1);

  columnFiltersForm!: FormGroup;

  // FIX #4 (medio): debounce también para el buscador global en modo servidor.
  private filterSubject = new Subject<void>();
  private searchSubject = new Subject<string>();

  // FIX #3/#crítico: para evitar reconstruir el FormGroup (y perder lo escrito
  // por el usuario) cuando `columns()` cambia de referencia pero el set de
  // campos filtrables es el mismo.
  private lastFilterFieldsSignature = '';
  private columnFilterSubscriptions: Subscription[] = [];

  columnsWithActions = computed<Column[]>(() => {
    const columnsArray = this.columns();
    const showAction = this.showActionRow();
    const rowActionsArray = this.rowActions();
    const translatedHeader = this.actionsHeaderLabel();
    if (showAction && rowActionsArray.length > 0) {
      const actionsWidth =
        rowActionsArray.length <= 2 ? '110px' : rowActionsArray.length <= 3 ? '130px' : '170px';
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

  // FIX #14: pageReport ahora es un computed reactivo (incluye idioma como
  // dependencia) en vez de un método imperativo llamado desde el template.
  pageReport = computed(() => {
    this.currentLang(); // fuerza recálculo al cambiar de idioma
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

    this.filterSubject
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        if (this.serverSide()) {
          this.emitFilterChange();
        }
      });

    this.searchSubject
      .pipe(debounceTime(300), takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => {
        this.searchChange.emit(value);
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

  /**
   * FIX crítico: antes se reconstruía el FormGroup completo (perdiendo el
   * texto escrito por el usuario en los filtros y el estado de visibilidad
   * de cada filtro) cada vez que `columns()` cambiaba de referencia, aunque
   * el conjunto de campos filtrables fuera idéntico. Ahora comparamos una
   * "firma" del set de campos+tipo de filtro y solo reconstruimos si
   * realmente cambió. Además, las suscripciones previas se limpian antes de
   * crear las nuevas para no acumular fugas de memoria.
   */
  private setupColumnFilters(cols: Column[]) {
    const filterableCols = cols.filter((c) => c.filter);
    const signature = filterableCols.map((c) => `${c.field}:${c.filterType ?? 'text'}`).join('|');

    if (signature === this.lastFilterFieldsSignature && this.columnFiltersForm) {
      return;
    }
    this.lastFilterFieldsSignature = signature;

    // Limpiar suscripciones anteriores antes de reconstruir.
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

  /**
   * FIX: se documenta explícitamente el criterio de valores null/undefined.
   * Se mantienen SIEMPRE al final de la lista, sin importar la dirección del
   * orden (comportamiento común e intencional en tablas de datos). Si en tu
   * caso de uso prefieres que "sigan" la dirección del sort, multiplica
   * ambos returns por `order`.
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
      if (va == null) return 1; // nulls siempre al final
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
      this.searchSubject.next(value);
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

  /**
   * FIX #5 (falsy zero): antes el template usaba `columnFiltersForm.get(field)?.value`
   * directamente en un `@if`/`[class]`, lo cual falla cuando el valor es `0`
   * (número), ya que `0` es falsy en JS. Este helper compara explícitamente
   * contra null/undefined/''.
   */
  hasFilterValue(field: string): boolean {
    const value = this.columnFiltersForm.get(field)?.value;
    return value !== null && value !== undefined && value !== '';
  }

  getPageReport(): string {
    return this.pageReport();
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

  reset() {
    this.goToFirst();
  }

  getRowActionLabel(action: RowAction, rowData: any): string {
    return typeof action.label === 'function' ? action.label(rowData) : action.label;
  }

  getRowActionIconName(action: RowAction, rowData: any): string {
    return typeof action.icon === 'function' ? action.icon(rowData) : action.icon;
  }

  getRowActionClass(action: RowAction, rowData: any): string {
    if (!action.class) return '';
    return typeof action.class === 'function' ? action.class(rowData) : action.class;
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

  getTagValue(col: Column, rowData: any): string {
    return col.tagValue ? col.tagValue(rowData) : String(rowData[col.field] ?? '');
  }

  getTagSeverity(col: Column, rowData: any): TagSeverity {
    const raw = col.tagSeverity ? col.tagSeverity(rowData) : 'secondary';
    const allowed: TagSeverity[] = ['secondary', 'success', 'info', 'warning', 'danger', 'contrast'];
    return allowed.includes(raw as TagSeverity) ? (raw as TagSeverity) : 'secondary';
  }

  getTagRounded(col: Column, rowData: any): boolean {
    if (typeof col.tagRounded === 'function') return col.tagRounded(rowData);
    return col.tagRounded ?? false;
  }

  getTagIcon(col: Column, rowData: any): string {
    if (typeof col.tagIcon === 'function') return col.tagIcon(rowData);
    return col.tagIcon ?? '';
  }

  getTagStyle(col: Column, rowData: any): Record<string, string | number> {
    return col.tagStyle ? col.tagStyle(rowData) || {} : {};
  }

  /**
   * FIX #7 (medio): trackBy real por identidad de fila en vez de `$index`.
   * Si tu dato no tiene `id`/`_id`, cae de vuelta al índice (comportamiento
   * anterior), pero se recomienda pasar filas con un identificador único.
   */
  trackByRow(row: any, index: number): any {
    return row?.id ?? row?._id ?? index;
  }

  /** FIX accesibilidad: soporte de teclado (Enter/Espacio) para ordenar columnas. */
  onHeaderKeydown(event: KeyboardEvent, col: Column) {
    if (col.field === 'actions' || !col.sortable) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.toggleSort(col.field);
    }
  }

  /** FIX accesibilidad: valor aria-sort para el <th> correspondiente. */
  getAriaSort(col: Column): 'ascending' | 'descending' | 'none' {
    if (col.field === 'actions' || !col.sortable) return 'none';
    if (this.sortField() !== col.field) return 'none';
    return this.sortOrder() === 1 ? 'ascending' : 'descending';
  }
}
