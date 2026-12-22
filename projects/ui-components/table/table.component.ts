import {
  Component,
  input,
  output,
  model,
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
  afterEveryRender,
  afterNextRender,
  Injector,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { debounceTime, Subject } from 'rxjs';
import {
  ShkIconDirective,
  LucidePlus,
  LucideFunnelX,
  LucideCircleCheck,
  LucideCircleX,
  LucideTrash2,
  LucideInfo,
  LucideTriangleAlert,
  LucideOctagonAlert,
} from 'shirkasoft-ui-components/icons';
import { TagComponent, TagSeverity } from 'shirkasoft-ui-components/tag';
import { TooltipComponent } from 'shirkasoft-ui-components/tooltip';
import { getIcon as getIconFromCentral, isIconResolver, PortalDirective } from 'shirkasoft-ui-components/utils';
import {
  ShkConfigService,
  ShkIntlStyle,
  ShkLabels,
  formatCurrency,
  formatDate,
  formatDateStyle,
  resolveDateFormat,
} from 'shirkasoft-ui-components/config';

/** Match modes available in the column filter menu. */
export type FilterMatchMode =
  | 'startsWith'
  | 'contains'
  | 'notContains'
  | 'endsWith'
  | 'equals'
  | 'notEquals'
  | 'lt'
  | 'lte'
  | 'gt'
  | 'gte'
  | 'dateIs'
  | 'dateIsNot'
  | 'dateBefore'
  | 'dateAfter'
  | 'in'
  | 'between';

/** How the rules of a column filter are combined ("Match All" / "Match Any"). */
export type FilterOperator = 'and' | 'or';

/** A single rule (constraint) of a column filter. */
export interface FilterRule {
  matchMode: FilterMatchMode;
  value: any;
}

/** Full filter state of a column: operator + one or more rules. */
export interface ColumnFilterState {
  operator: FilterOperator;
  rules: FilterRule[];
}

/**
 * Column filter types:
 * - `text`: text input with match modes (starts with, contains...). `exact` is
 *   a `text` filter whose default match mode is `equals`.
 * - `numeric`: number input with match modes (=, ≠, <, ≤, >, ≥).
 * - `date`: date input with match modes (is, is not, before, after).
 * - `select`: single option, applied immediately.
 * - `multiselect`: several options (match mode `in`), applied immediately.
 * - `boolean`: tri-state checkbox (any / true / false), applied immediately.
 * - `range`: two-thumb slider (match mode `between`), applied on release.
 */
export type ColumnFilterType =
  | 'text'
  | 'exact'
  | 'select'
  | 'multiselect'
  | 'numeric'
  | 'date'
  | 'boolean'
  | 'range';

/** Option of a `select` / `multiselect` filter. */
export interface FilterOption {
  label: string;
  value: any;
  /** Optional image (avatar, flag...) shown next to the label. */
  image?: string;
}

export interface Column {
  /** Row property to display. Supports dot paths (e.g. `'country.name'`). */
  field: string;
  header: string;
  sortable?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  /** Minimum column width used on narrow containers (horizontal scroll). */
  width?: string;
  /** Minimum column width applied always (e.g. `'12rem'`). */
  minWidth?: string;
  defaultSort?: true;
  filterType?: ColumnFilterType;
  filterOptions?: FilterOption[];
  /** Row property used to filter (and sort), when different from `field`. Supports dot paths. */
  filterField?: string;
  /** Initial match mode of the filter (defaults depend on `filterType`). */
  filterMatchMode?: FilterMatchMode;
  /** Shows the match mode selector (default true for text/numeric/date). */
  showMatchModes?: boolean;
  /** Shows the "Match All / Match Any" selector (default true for text/numeric/date). */
  showOperator?: boolean;
  /** Shows the "Add Rule" button (default true for text/numeric/date). */
  showAddButton?: boolean;
  /** Maximum number of rules in the filter menu (default 2). */
  maxConstraints?: number;
  /** Title shown at the top of the filter menu (e.g. `'Agent Picker'`). */
  filterMenuTitle?: string;
  /** Lower bound of a `range` filter (default 0). */
  filterMin?: number;
  /** Upper bound of a `range` filter (default 100). */
  filterMax?: number;
  /** Step of a `range` filter (default 1). */
  filterStep?: number;
  /**
   * Cell template:
   * - `text` (default) · `tag` · `progress` (0-100 bar) · `boolean` (check / cross icon)
   * - `date` (uses `dateFormat`) · `currency` (uses `currency`)
   */
  template?: 'text' | 'tag' | 'progress' | 'boolean' | 'date' | 'currency';
  /** Horizontal alignment of the header and the cells (default `'left'`). Use `'right'` for amounts. */
  align?: 'left' | 'center' | 'right';
  /**
   * Date pattern for `template: 'date'` ('dd/MM/yyyy', 'MMM d, y', 'yyyy-MM-dd HH:mm'…)
   * or an Angular named format ('shortDate', 'mediumDate', 'longDate', 'fullDate',
   * 'short', 'medium', 'long', 'full').
   * Default: the `dates.format` option (automatic by locale: 'dd/MM/yyyy' for 'es').
   */
  dateFormat?: string;
  /** ISO currency code for `template: 'currency'`. Default: the `numbers.currency` option ('USD'). */
  currency?: string;
  /** Image (avatar, flag...) rendered before the text of the cell. */
  image?: (row: any) => string | undefined;
  /** Width in px of the cell image (default 28). */
  imageWidth?: number;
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

export interface BulkAction {
  label: string;
  icon?: string | any;
  onClick: (selectedRows: any[]) => void;
  class?: string;
  isVisible?: (selectedRows: any[]) => boolean;
  isDisabled?: (selectedRows: any[]) => boolean;
}

export interface PageChangeEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

export interface FilterChangeEvent {
  /** Value of the first active rule of each filtered column (simple mode). */
  filters: { [key: string]: any };
  /** Full state (operator + active rules) of each filtered column. */
  filterMeta: { [key: string]: ColumnFilterState };
}

/** Severity of a row problem: informational (blue), warning (amber) or blocking (red). */
export type RowSeverity = 'low' | 'moderate' | 'critical';

/**
 * Rule applied to one field of the payload. The key of the
 * `rowValidations` map is the field (dot paths allowed), so the rule only
 * needs to say when the value is a problem and how severe it is.
 */
export interface RowValidation {
  /**
   * Condition over the field value and the whole row. Return `true` when the
   * row has a problem in that field.
   *
   * @example (value) => value == null || Number(value) <= 0
   * @example (value, row) => !row.factura_id && !value
   */
  condition: (value: any, row: any) => boolean;
  /** Color of the row: `low` blue, `moderate` amber, `critical` red. The worst one wins. */
  severity: RowSeverity;
  /**
   * Message of the violation: a translation key (Transloco) or literal text.
   * When the key isn't translated, the literal is used as is.
   */
  message?: string;
  /** Values interpolated into `message` (`{{name}}`), resolved per row. */
  messageParams?: (value: any, row: any) => Record<string, unknown>;
}

/** A violation found by `rowValidations`, with its message already translated. */
export interface RowViolation {
  /** Field of the payload that failed (the key of `rowValidations`). */
  field: string;
  severity: RowSeverity;
  message?: string;
}

/** Internal filter kind (`exact` is a `text` filter). */
type FilterKind = 'text' | 'numeric' | 'date' | 'select' | 'multiselect' | 'boolean' | 'range';

/** Match modes offered by each filter kind that has a match mode selector. */
const MATCH_MODES: Partial<Record<FilterKind, FilterMatchMode[]>> = {
  text: ['startsWith', 'contains', 'notContains', 'endsWith', 'equals', 'notEquals'],
  numeric: ['equals', 'notEquals', 'lt', 'lte', 'gt', 'gte'],
  date: ['dateIs', 'dateIsNot', 'dateBefore', 'dateAfter'],
};

/** Fallback labels used when the `table.filter.*` translations are missing. */
/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Counter used to generate unique element ids per table instance. */
/**
 * Angular `DatePipe` named formats accepted in `Column.dateFormat`:
 * `[dateStyle, timeStyle?]` rendered with `Intl`.
 */
const NAMED_DATE_STYLES: Readonly<Record<string, readonly [ShkIntlStyle, ShkIntlStyle?]>> = {
  shortDate: ['short'],
  mediumDate: ['medium'],
  longDate: ['long'],
  fullDate: ['full'],
  short: ['short', 'short'],
  medium: ['medium', 'medium'],
  long: ['long', 'long'],
  full: ['full', 'full'],
};

let nextTableId = 0;

/**
 * Data table with sorting, column filter menus (match modes,
 * multiple rules, typed filters), global search, pagination, row/header
 * actions, tag/progress/boolean cells and optional server-side mode.
 */
@Component({
  selector: 'shk-table',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    PortalDirective,
    CommonModule,
    ShkIconDirective,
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
      /*
        Headers never wrap or clip: the column grows to fit the title plus the
        sort/filter icons (table-layout: auto), so the icons can't end up
        under the next column.
      */
      table th {
        white-space: nowrap;
      }
      /* Wrap only at spaces; a long unbroken word (email, URL) widens its
         column instead of being cut mid-word, and is only broken if it
         still can't fit. */
      table td {
        white-space: normal;
        overflow-wrap: break-word;
      }
      .shk-page-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: 0.375rem;
        transition:
          background-color 0.15s ease,
          color 0.15s ease;
      }
      .shk-page-btn:hover:not(:disabled) {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-page-btn:hover:not(:disabled) {
        background-color: var(--shk-surface-200);
      }
      .shk-page-btn:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--shk-primary-500) 45%, transparent);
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
        table-layout: auto;
        width: 100%;
      }

      /*
        On wide screens columns stretch to 100% of the container, sized by
        their content (each one at least as wide as its header). Only when the
        real container is narrow (container query, not a viewport media query,
        so it also works inside sidebars/panels) columns get a minimum width
        (see getColumnWidth in the TS) so the table's intrinsic width exceeds
        the container and horizontal scrolling actually works, snapping column
        by column. Headers only get a min-width (no max-width) so a long title
        still widens its column instead of overflowing it.
      */
      @container (max-width: 768px) {
        .table-scroll-wrapper {
          scroll-snap-type: x mandatory;
        }
        .table-scroll-wrapper table {
          table-layout: auto;
          width: 100%;
        }
        .table-scroll-wrapper th:not([data-shk-actions]):not([data-shk-select]) {
          min-width: var(--shk-col-width, 140px);
        }
        .table-scroll-wrapper td:not([data-shk-actions]):not([data-shk-select]) {
          min-width: var(--shk-col-width, 140px);
          max-width: var(--shk-col-width, 140px);
        }
        .table-scroll-wrapper th,
        .table-scroll-wrapper td {
          scroll-snap-align: start;
        }
      }
      th[data-shk-select],
      td[data-shk-select] {
        width: 2.5rem;
        min-width: 2.5rem;
      }
      .shk-table-checkbox {
        width: 0.875rem;
        height: 0.875rem;
        cursor: pointer;
        vertical-align: middle;
        accent-color: var(--shk-primary-500);
      }
      .shk-table-checkbox:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      tr.shk-row-clickable:focus-visible {
        outline: 2px solid var(--shk-primary-500);
        outline-offset: -2px;
      }
      tr.shk-row-selected,
      tr.shk-row-active {
        background-color: color-mix(in srgb, var(--shk-primary-50) 60%, transparent);
      }
      tr.shk-row-selected:hover,
      tr.shk-row-active:hover {
        background-color: color-mix(in srgb, var(--shk-primary-50) 90%, transparent);
      }
      :host-context(.dark) tr.shk-row-selected,
      :host-context(.dark) tr.shk-row-active {
        background-color: color-mix(in srgb, var(--shk-primary-900) 20%, transparent);
      }
      :host-context(.dark) tr.shk-row-selected:hover,
      :host-context(.dark) tr.shk-row-active:hover {
        background-color: color-mix(in srgb, var(--shk-primary-900) 30%, transparent);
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

      /* ---------- Row validation (severity by row) ---------- */
      /* The whole row is tinted with an intermediate tone: strong enough to
         stand out from the surface, soft enough to keep the text readable.
         Nested selectors raise specificity so the tint wins over the
         selection/hover backgrounds. */
      .shk-data-table tr.shk-row-low {
        background-color: color-mix(in srgb, var(--shk-info-600) 22%, transparent);
      }
      .shk-data-table tr.shk-row-moderate {
        background-color: color-mix(in srgb, var(--shk-warning-400) 32%, transparent);
      }
      .shk-data-table tr.shk-row-critical {
        background-color: color-mix(in srgb, var(--shk-error-500) 20%, transparent);
      }
      :host-context(.dark) .shk-data-table tr.shk-row-low {
        background-color: color-mix(in srgb, var(--shk-info-600) 26%, transparent);
      }
      :host-context(.dark) .shk-data-table tr.shk-row-moderate {
        background-color: color-mix(in srgb, var(--shk-warning-400) 34%, transparent);
      }
      :host-context(.dark) .shk-data-table tr.shk-row-critical {
        background-color: color-mix(in srgb, var(--shk-error-500) 24%, transparent);
      }
      /* Severity indicator shown in the actions cell. */
      .shk-row-validation-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.25rem;
        border-radius: 0.375rem;
        cursor: help;
        color: var(--shk-surface-500);
      }
      .shk-row-validation-btn svg {
        width: 1rem !important;
        height: 1rem !important;
      }
      .shk-row-validation-btn.shk-sev-low {
        color: var(--shk-info-600);
      }
      .shk-row-validation-btn.shk-sev-moderate {
        color: var(--shk-warning-600);
      }
      :host-context(.dark) .shk-row-validation-btn.shk-sev-moderate {
        color: var(--shk-warning-400);
      }
      .shk-row-validation-btn.shk-sev-critical {
        color: var(--shk-error-500);
      }
      .shk-row-validation-btn:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: 1px;
      }

      /* ---------- Row hover / optional gridlines ---------- */
      table.shk-row-hover tbody tr.shk-data-row:hover {
        background-color: color-mix(in srgb, var(--shk-primary-50) 30%, transparent);
      }
      :host-context(.dark) table.shk-row-hover tbody tr.shk-data-row:hover {
        background-color: color-mix(in srgb, var(--shk-primary-900) 10%, transparent);
      }
      table.shk-gridlines th,
      table.shk-gridlines td {
        border-right: 1px solid var(--shk-surface-200);
      }
      table.shk-gridlines th:last-child,
      table.shk-gridlines td:last-child {
        border-right: 0;
      }
      :host-context(.dark) table.shk-gridlines th,
      :host-context(.dark) table.shk-gridlines td {
        border-right-color: var(--shk-surface-200);
      }

      /* Column resize handle (gridlines + resizableColumns). */
      .shk-col-resizer {
        position: absolute;
        top: 0;
        right: -4px;
        z-index: 1;
        width: 8px;
        height: 100%;
        cursor: col-resize;
        touch-action: none;
      }
      .shk-col-resizer::after {
        content: '';
        position: absolute;
        top: 20%;
        bottom: 20%;
        left: 3px;
        width: 2px;
        border-radius: 1px;
        background-color: transparent;
        transition: background-color 0.15s ease;
      }
      .shk-col-resizer:hover::after,
      .shk-col-resizer:focus-visible::after,
      .shk-col-resizer.shk-resizing::after {
        background-color: var(--shk-primary-500);
      }
      .shk-col-resizer:focus-visible {
        outline: none;
      }
      th:last-child .shk-col-resizer {
        right: 0;
      }

      /* ---------- Filter menu controls (library input look) ---------- */
      .shk-filter-input,
      .shk-filter-select {
        width: 100%;
        padding: 0.375rem 0.625rem;
        font-size: 0.75rem;
        line-height: 1.25rem;
        border-radius: 0.375rem;
        border: 1px solid var(--shk-surface-200);
        background-color: #fff;
        color: var(--shk-surface-700);
      }
      .dark .shk-filter-input,
      .dark .shk-filter-select {
        background-color: var(--shk-surface-100);
        border-color: var(--shk-surface-200);
        color-scheme: dark;
      }
      .shk-filter-input::placeholder {
        color: var(--shk-surface-500);
      }
      select.shk-filter-select {
        appearance: none;
        padding-right: 1.75rem;
        background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23a1a1aa' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
        background-repeat: no-repeat;
        background-position: right 0.5rem center;
        cursor: pointer;
      }
      button.shk-filter-select {
        cursor: pointer;
      }
      .shk-filter-input:focus,
      .shk-filter-select:focus {
        outline: none;
        border-color: var(--shk-primary-500);
        box-shadow: 0 0 0 1px var(--shk-primary-500);
      }

      /* Checkbox box (multiselect options and boolean filter). */
      .shk-checkbox-box {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 0.875rem;
        height: 0.875rem;
        border-radius: 0.1875rem;
        border: 1px solid var(--shk-surface-300);
        background-color: #fff;
        color: #fff;
      }
      .dark .shk-checkbox-box {
        background-color: var(--shk-surface-100);
      }
      .shk-checkbox-box.shk-checked {
        background-color: var(--shk-primary-500);
        border-color: var(--shk-primary-500);
      }
      .shk-checkbox-box svg {
        width: 0.625rem;
        height: 0.625rem;
      }

      /* Two-thumb range slider. */
      .shk-range {
        position: relative;
        height: 1rem;
        margin: 0.5rem 0.375rem 0.375rem;
      }
      .shk-range-track,
      .shk-range-fill {
        position: absolute;
        top: 50%;
        height: 0.1875rem;
        transform: translateY(-50%);
        border-radius: 9999px;
      }
      .shk-range-track {
        left: 0;
        right: 0;
        background-color: var(--shk-surface-200);
      }
      .shk-range-fill {
        background-color: var(--shk-primary-500);
      }
      .shk-range input[type='range'] {
        position: absolute;
        inset: 0;
        width: 100%;
        margin: 0;
        background: transparent;
        pointer-events: none;
        appearance: none;
        -webkit-appearance: none;
      }
      .shk-range input[type='range']::-webkit-slider-thumb {
        pointer-events: auto;
        -webkit-appearance: none;
        width: 0.875rem;
        height: 0.875rem;
        border-radius: 9999px;
        background: #fff;
        border: 2px solid var(--shk-primary-500);
        cursor: grab;
      }
      .shk-range input[type='range']::-moz-range-thumb {
        pointer-events: auto;
        width: 0.625rem;
        height: 0.625rem;
        border-radius: 9999px;
        background: #fff;
        border: 2px solid var(--shk-primary-500);
        cursor: grab;
      }

      /* Progress cell. */
      .shk-progress {
        height: 0.375rem;
        min-width: 5rem;
        border-radius: 9999px;
        background-color: var(--shk-surface-200);
        overflow: hidden;
      }
      .shk-progress > div {
        height: 100%;
        border-radius: inherit;
        background-color: var(--shk-primary-500);
      }

      /* ===== Local layout utilities ===== */
      .shk-table-root {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-bottom: 1rem;
        padding-bottom: 2rem;
        animation: shk-fade-in 0.25s ease-out;
      }
      @media (min-width: 1440px) {
        .shk-table-root {
          gap: 0.75rem;
          margin-top: 0.5rem;
        }
      }
      .shk-table-toolbar {
        display: flex;
        flex-flow: row wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.5rem;
        flex: 1;
        min-width: 0;
      }
      @media (min-width: 1440px) {
        .shk-table-toolbar {
          padding: 0.625rem;
          gap: 0.75rem;
        }
      }
      .shk-table-toolbar-left {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        /* Basis instead of 0: the actions wrap below before squashing the search. */
        flex: 1 1 10rem;
        min-width: 0;
      }
      @media (min-width: 1440px) {
        .shk-table-toolbar-left {
          gap: 0.75rem;
        }
      }
      .shk-table-search {
        position: relative;
        width: 100%;
      }
      @media (min-width: 768px) {
        .shk-table-search {
          width: 14rem;
        }
      }
      @media (min-width: 1440px) {
        .shk-table-search {
          width: 16rem;
        }
      }
      .shk-table-sr-only {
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
      .shk-table-search-icon-wrap {
        position: absolute;
        inset-block: 0;
        left: 0;
        padding-inline-start: 0.625rem;
        display: flex;
        align-items: center;
        pointer-events: none;
      }
      .shk-table-icon-sm {
        width: 0.875rem;
        height: 0.875rem;
        flex-shrink: 0;
      }
      .shk-table-icon-md {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
      }
      .shk-table-icon-lg {
        width: 2rem;
        height: 2rem;
        flex-shrink: 0;
      }
      .shk-table-icon-muted {
        color: var(--shk-surface-500);
      }
      .shk-table-icon-primary {
        color: var(--shk-primary-700);
      }
      .shk-table-icon-success {
        color: var(--shk-success-600);
      }
      .shk-table-icon-error {
        color: var(--shk-error-500);
      }
      .shk-table-search-input {
        display: block;
        width: 100%;
        padding-left: 2rem;
        padding-right: 0.75rem;
        padding-top: 0.375rem;
        padding-bottom: 0.375rem;
        font-size: 0.75rem;
        line-height: 1.25rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.375rem;
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-700);
      }
      .shk-table-search-input::placeholder {
        color: var(--shk-surface-500);
      }
      .shk-table-search-input:focus {
        outline: none;
        background-color: var(--shk-surface-50);
        border-color: var(--shk-primary-500);
      }
      :host-context(.dark) .shk-table-search-input:focus {
        background-color: var(--shk-surface-100);
      }
      .shk-table-clear-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.25rem 0.625rem;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        border-radius: 0.375rem;
        border: 1px solid var(--shk-surface-200);
        color: var(--shk-surface-600);
        background: transparent;
        cursor: pointer;
        white-space: nowrap;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          border-color 0.15s ease;
      }
      .shk-table-clear-btn:hover {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-table-clear-btn:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-table-clear-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .shk-table-filters {
        display: flex;
        background-color: var(--shk-surface-100);
        padding: 0.125rem;
        border-radius: 0.375rem;
        margin-left: auto;
      }
      .shk-table-filter-btn {
        padding: 0.625rem 0.25rem;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        border-radius: 0.25rem;
        color: var(--shk-surface-700);
        background: transparent;
        border: 0;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .shk-table-filter-btn--active {
        background-color: #fff;
        box-shadow:
          0 1px 3px 0 rgb(0 0 0 / 0.1),
          0 1px 2px -1px rgb(0 0 0 / 0.1);
      }
      /* Dark: 700 is a light gray in the inverted scale; 200 is the raised tone. */
      :host-context(.dark) .shk-table-filter-btn--active {
        background-color: var(--shk-surface-200);
      }
      .shk-table-bulk {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        flex-shrink: 0;
      }
      .shk-table-bulk-count {
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        color: var(--shk-surface-600);
        white-space: nowrap;
      }
      .shk-table-icon-action {
        color: var(--shk-surface-500);
      }
      .shk-table-header-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.375rem;
        min-width: 0;
      }
      .shk-table-btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.375rem 0.75rem;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        border-radius: 0.375rem;
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        color: #fff;
        border: 0;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          border-color 0.15s ease,
          opacity 0.15s ease;
      }
      .shk-table-btn-primary:hover:not(:disabled) {
        background-color: var(--shk-primary-solid-hover, var(--shk-primary-800));
      }
      .shk-table-btn-primary:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .shk-table-card {
        padding: 0;
        overflow: hidden;
      }
      .shk-table-card--shadow {
        box-shadow:
          0 10px 15px -3px rgb(0 0 0 / 0.1),
          0 4px 6px -4px rgb(0 0 0 / 0.1);
      }
      .shk-table-tbody-border {
        border-bottom-style: solid;
        border-bottom-width: 1px;
        border-bottom-color: var(--shk-surface-200);
      }
      .shk-table-th {
        position: relative;
        padding: 0.5rem;
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 700;
        color: var(--shk-surface-500);
        text-transform: uppercase;
        letter-spacing: 0.05em;
        background-color: var(--shk-surface-50);
        border-bottom: 1px solid var(--shk-surface-200);
      }
      .shk-table-th--select {
        width: 2.5rem;
        min-width: 2.5rem;
        text-align: center;
      }
      @media (min-width: 1440px) {
        .shk-table-th {
          padding-left: 0.75rem;
          padding-right: 0.75rem;
          padding-top: 0.5rem;
          padding-bottom: 0.5rem;
          font-size: 0.75rem;
        }
      }
      .shk-table-th-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }
      .shk-table-th-inner--center {
        justify-content: center;
      }
      .shk-table-th-inner--right {
        justify-content: end;
      }
      .shk-table-th-actions {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        flex-shrink: 0;
      }
      .shk-table-icon-btn {
        /* 24px target (WCAG 2.5.8) around the 14px icon. */
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 1.5rem;
        min-height: 1.5rem;
        margin: -0.3125rem;
        padding: 0;
        border: 0;
        border-radius: 0.25rem;
        background: transparent;
        color: var(--shk-surface-500);
        cursor: pointer;
        transition: color 0.15s ease;
      }
      .shk-table-sort-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
        min-width: 0;
        padding: 0;
        border: 0;
        background: transparent;
        color: inherit;
        font: inherit;
        text-align: inherit;
        text-transform: inherit;
        letter-spacing: inherit;
        cursor: pointer;
      }
      .shk-table-th-inner--right .shk-table-sort-btn,
      .shk-table-th-inner--center .shk-table-sort-btn {
        flex: 0 1 auto;
      }
      .shk-table-sort-btn:focus-visible,
      .shk-table-icon-btn:focus-visible,
      .shk-col-resizer:focus-visible {
        outline: 2px solid var(--shk-primary-500);
        outline-offset: 2px;
        border-radius: 0.25rem;
      }
      .shk-table-th-center {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .shk-table-text-center {
        text-align: center;
      }
      .shk-table-text-right {
        text-align: right;
      }
      .shk-table-td-select {
        width: 2.5rem;
        padding: 0.5rem;
        text-align: center;
      }
      @media (min-width: 1440px) {
        .shk-table-td-select {
          padding-left: 0.75rem;
          padding-right: 0.75rem;
          padding-top: 0.5rem;
          padding-bottom: 0.5rem;
        }
      }
      .shk-table-td {
        padding: 0.5rem;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        color: var(--shk-surface-700);
        white-space: normal;
        overflow-wrap: break-word;
      }
      .shk-table-td-actions {
        white-space: nowrap;
      }
      .shk-table-td-content {
        white-space: normal;
        overflow-wrap: break-word;
      }
      .shk-table-td-right {
        text-align: right;
      }
      .shk-table-td-center {
        text-align: center;
      }
      .shk-table-cell-flex {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .shk-table-img {
        flex-shrink: 0;
        border-radius: 0.125rem;
      }
      .shk-table-actions-cell {
        display: flex;
        align-items: center;
        justify-content: start;
        gap: 1px;
        color: var(--shk-surface-500);
      }
      .shk-table-row-action-wrap {
        position: relative;
      }
      .shk-table-row-action-btn {
        padding: 0.5rem;
        min-width: 2rem;
        min-height: 2rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.375rem;
        background: transparent;
        border: 0;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          border-color 0.15s ease;
      }
      /* Only without a custom class: these unlayered styles would otherwise
         beat the color utilities (@layer) passed in \`RowAction.class\`. */
      .shk-table-row-action--default {
        color: inherit;
      }
      .shk-table-row-action-btn:hover {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-table-row-action-btn:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-table-row-action {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.625rem 0.75rem;
        font-size: 0.75rem;
        line-height: 1rem;
        text-align: left;
        border-radius: 0.375rem;
        background: transparent;
        border: 0;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          opacity 0.15s ease;
      }
      .shk-table-row-action:hover {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-table-row-action:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-table-row-action:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .shk-table-dropdown-wrap {
        position: relative;
      }
      .shk-table-dropdown {
        position: fixed;
        z-index: 9999;
        min-width: 160px;
        color: var(--shk-surface-700);
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.375rem;
        box-shadow:
          0 10px 15px -3px rgb(0 0 0 / 0.1),
          0 4px 6px -4px rgb(0 0 0 / 0.1);
        padding: 0.25rem;
      }
      :host-context(.dark) .shk-table-dropdown {
        background-color: var(--shk-surface-100);
      }
      .shk-table-row-validation-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.25rem;
        border-radius: 0.375rem;
        cursor: help;
        color: var(--shk-surface-500);
      }
      .shk-table-row-validation-btn.shk-sev-low {
        color: var(--shk-info-600);
      }
      .shk-table-row-validation-btn.shk-sev-moderate {
        color: var(--shk-warning-600);
      }
      :host-context(.dark) .shk-table-row-validation-btn.shk-sev-moderate {
        color: var(--shk-warning-400);
      }
      .shk-table-row-validation-btn.shk-sev-critical {
        color: var(--shk-error-500);
      }
      .shk-table-cursor {
        cursor: pointer;
      }
      .shk-table-pagination {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.5rem;
        padding-left: 0.5rem;
        padding-right: 0.5rem;
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        border-top: 1px solid var(--shk-surface-200);
      }
      @media (min-width: 1440px) {
        .shk-table-pagination {
          padding-left: 0.75rem;
          padding-right: 0.75rem;
        }
      }
      .shk-table-pagination-text {
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        color: var(--shk-surface-600);
      }
      .shk-table-pagination-btns {
        display: flex;
        align-items: center;
        gap: 0.125rem;
      }
      .shk-table-page-btn {
        padding: 0.25rem;
        color: var(--shk-surface-500);
        border-radius: 0.25rem;
        background: transparent;
        border: 0;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease;
      }
      .shk-table-page-btn:hover:not(:disabled) {
        color: var(--shk-surface-700);
      }
      .shk-table-page-btn:disabled {
        opacity: 0.3;
        cursor: not-allowed;
      }
      .shk-table-pagination-page {
        padding: 0.5rem;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-table-rows-wrap {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-surface-600);
      }
      .shk-table-rows-select {
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.25rem;
        padding: 0.25rem 0.5rem;
        font-size: 0.75rem;
        line-height: 1rem;
        background-color: #fff;
        color: var(--shk-surface-700);
      }
      :host-context(.dark) .shk-table-rows-select {
        background-color: var(--shk-surface-100);
      }
      .shk-table-rows-select:focus {
        outline: none;
        border-color: var(--shk-primary-500);
      }
      .shk-table-option-list-wrap {
        padding: 0.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.375rem;
      }
      .shk-table-selected-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-table-selected-label--muted {
        color: var(--shk-surface-500);
      }
      .shk-table-option-list {
        max-height: 13rem;
        overflow-y: auto;
        padding: 0.125rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.375rem;
      }
      .shk-table-option-btn {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.25rem 0.5rem;
        font-size: 0.75rem;
        line-height: 1.25rem;
        color: var(--shk-surface-700);
        text-align: left;
        border-radius: 0.25rem;
        background: transparent;
        border: 0;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease;
      }
      .shk-table-option-btn:hover {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-table-option-btn:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-table-option-selected {
        background-color: var(--shk-primary-50);
      }
      .shk-table-option-selected-text {
        color: var(--shk-primary-700);
        font-weight: 600;
      }
      :host-context(.dark) .shk-table-option-selected {
        background-color: color-mix(in srgb, var(--shk-primary-900) 20%, transparent);
      }
      :host-context(.dark) .shk-table-option-selected-text {
        color: var(--shk-primary-300);
      }
      .shk-table-truncate {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-table-shrink {
        flex-shrink: 0;
      }
      .shk-table-transition {
        transition-property: transform, translate, scale, rotate;
      }
      .shk-table-rotate {
        rotate: 180deg;
      }
      .shk-table-spin {
        animation: shk-table-spin 1s linear infinite;
      }
      @keyframes shk-table-spin {
        to {
          transform: rotate(360deg);
        }
      }
      .shk-table-empty-td {
        text-align: center;
        padding-top: 3rem;
        padding-bottom: 3rem;
      }
      .shk-table-empty-flex {
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .shk-table-empty-flex-col {
        display: flex;
        flex-direction: column;
        align-items: center;
      }
      .shk-table-empty-icon-wrap {
        width: 4rem;
        height: 4rem;
        background-color: var(--shk-surface-100);
        border-radius: 9999px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-bottom: 1rem;
      }
      .shk-table-empty-title {
        margin: 0;
        font-size: 1.125rem;
        line-height: 1.75rem;
        font-weight: 600;
        color: var(--shk-surface-600);
      }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .shk-table-icon-primary,
      .dark .shk-table-icon-primary {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class TableComponent {
  /** Unique id prefix so several tables on the same page don't share element ids. */
  protected readonly uid = `shk-table-${nextTableId++}`;

  private cdr = inject(ChangeDetectorRef);
  /** Labels: Transloco when the app provides it, English fallbacks otherwise. */
  private readonly labels = inject(ShkLabels);
  /** Library-wide options: default date pattern, locale and currency of the cells. */
  private readonly config = inject(ShkConfigService);
  private destroyRef = inject(DestroyRef);
  private injector = inject(Injector);
  private host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Maps icon names to SVG data, falling back to a plus icon. */
  protected getIcon = (name: any) => getIconFromCentral(name, LucidePlus);

  /** Icons used directly by the template (not part of the central map). */
  protected readonly icons = {
    clear: LucideFunnelX,
    yes: LucideCircleCheck,
    no: LucideCircleX,
    trash: LucideTrash2,
    low: LucideInfo,
    moderate: LucideTriangleAlert,
    critical: LucideOctagonAlert,
  };

  /**
   * Minimum width applied to each column (except `actions`, which keeps its
   * own computed width) only on narrow screens. On wide screens columns
   * stretch normally to fill the container width. Can be overridden per
   * column via `col.width`.
   */
  protected readonly DEFAULT_COLUMN_WIDTH = '140px';

  /** Returns the effective CSS width for a column ('actions' included). */
  getColumnWidth(col: Column): string {
    return this.resizedWidth(col) || col.width || this.DEFAULT_COLUMN_WIDTH;
  }

  /** Translated "Actions" header label. */
  private actionsHeaderLabel = computed(() => this.tr('common.actions'));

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
  /** Accessible name of the table; also names its pagination, so two tables on a page stay distinct. */
  ariaLabel = input<string>('');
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
  /**
   * Fields (dot paths allowed) searched by the global search. When empty,
   * every primitive top-level value of the row is searched.
   */
  globalFilterFields = input<string[]>([]);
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

  /** Draws vertical lines between columns (grid look). */
  showGridlines = input<boolean>(false);
  /**
   * With `showGridlines`, lets the user widen/narrow columns by dragging the
   * header border (double click resets, arrow keys adjust).
   */
  resizableColumns = input<boolean>(true);
  /**
   * Rules to flag rows with problems, keyed by field of the payload. Each rule
   * applies a condition to the value of that field and paints the whole row:
   * `low` blue, `moderate` amber, `critical` red. When a row has several
   * issues the worst severity wins. See `RowValidation`.
   */
  rowValidations = input<Record<string, RowValidation>>({});
  /**
   * Column widths (px) keyed by field. Two-way bindable via
   * `[(columnWidths)]` to restore/save them yourself.
   */
  columnWidths = model<Record<string, number>>({});
  /**
   * When set, column widths are saved in the browser storage under this key
   * and restored on load (they take precedence over `columnWidths`).
   */
  stateKey = input<string>('');
  /** Storage used with `stateKey`. */
  stateStorage = input<'local' | 'session'>('local');
  /** Highlights the row under the pointer. */
  rowHover = input<boolean>(true);
  /** Shows the "Clear" button that resets search, column filters and sort. */
  showClearButton = input<boolean>(false);
  /** Shows the "X to Y of Z" report in the paginator. */
  showPageReport = input<boolean>(true);
  /** Shows the rows-per-page selector in the paginator. */
  showRowsPerPage = input<boolean>(true);
  /**
   * Paginates the rows. With `false` every (filtered) row is shown and the
   * paginator is hidden: for short read-only tables, e.g. inside a modal.
   * Ignored with `serverSide`, where the server decides the page.
   */
  paginator = input<boolean>(true);

  /** Whether to render the leading checkbox column for multi-row selection. */
  selectable = input<boolean>(false);
  /**
   * Field used to identify rows in the selection (keeps it stable across
   * pages and data reloads). Falls back to the row reference when missing.
   */
  dataKey = input<string>('id');
  /** Optional predicate to disable the checkbox of specific rows. */
  isRowSelectable = input<((row: any) => boolean) | undefined>(undefined);
  /**
   * With `selectable`, clicking anywhere on a row toggles its selection (not
   * only the checkbox). Clicks on buttons, links and form controls inside the
   * row (row actions, custom templates) are ignored.
   */
  selectOnRowClick = input<boolean>(false);
  /** Actions shown in the header while at least one row is selected. */
  bulkActions = input<BulkAction[]>([]);
  /** Selected rows. Supports two-way binding via `[(selection)]`. */
  selection = model<any[]>([]);
  /**
   * Rows act as a single control: pointer cursor, focusable with Tab and
   * activated with click, Enter or Space, emitting `rowClick`. Clicks on
   * buttons, links and form controls inside the row are ignored. Use it to
   * open a detail; with `selectOnRowClick` the click selects instead.
   */
  rowClickable = input<boolean>(false);
  /**
   * Row highlighted as the current one (for example the detail shown below
   * the table). Compared by `dataKey`, so it survives data reloads.
   */
  activeRow = input<any>(null);

  /** Emits when the user clicks the refresh button. */
  refresh = output<void>();
  /** Emits the clicked row when `rowClickable` is on. */
  rowClick = output<any>();
  /** Emits page changes (server-side mode) with first/rows/page info. */
  pageChange = output<PageChangeEvent>();
  /** Emits the active column filters (server-side mode). */
  filterChange = output<FilterChangeEvent>();
  /** Emits the debounced global search term. */
  searchChange = output<string>();
  /** Emits when a filter chip is clicked. */
  filterClick = output<string>();
  /** Emits when a column is resized (`width` in px, `null` when reset to auto). */
  columnResize = output<{ field: string; width: number | null }>();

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
  /** Current global search term. */
  searchQuery = signal<string>('');
  /** Currently sorted field. */
  sortField = signal<string>('');
  /** Current sort direction (1 asc, -1 desc). */
  sortOrder = signal<number>(1);
  /** Local rows per page, kept in sync with the `rowsPerPage` input. */
  rowsPerPageLocal = linkedSignal(() => this.rowsPerPage());

  /** Applied filter state of each filterable column, keyed by field. */
  filterState = signal<Record<string, ColumnFilterState>>({});
  /** Field whose filter menu is open (only one at a time). */
  openFilterField = signal<string | null>(null);
  /** Filter being edited in the open menu (committed on Apply). */
  filterDraft = signal<ColumnFilterState | null>(null);
  /** Whether the option list of the multiselect filter is expanded. */
  multiselectOpen = signal<boolean>(false);

  /** Total number of pages based on the effective record count. */
  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.effectiveTotalRecords() / this.rowsPerPageLocal())),
  );
  /** Current page number (1-based). */
  currentPage = computed(() => Math.floor(this.first() / this.rowsPerPageLocal()) + 1);

  /** Whether any column can be filtered. */
  hasFilterableColumns = computed(() => this.columns().some((c) => c.filter));

  /** Subjects used to debounce column filters (server mode) and search. */
  private filterSubject = new Subject<void>();
  private searchSubject = new Subject<string>();

  /**
   * Signature of the last built set of filterable fields (+filter type) to
   * avoid resetting the filters (and losing user input) on reference changes.
   */
  private lastFilterFieldsSignature = '';

  /** Columns array with the leading `actions` column when row actions exist. */
  columnsWithActions = computed<Column[]>(() => {
    const columnsArray = this.columns();
    const showAction = this.showActionRow();
    const rowActionsArray = this.rowActions();
    const translatedHeader = this.actionsHeaderLabel();
    // The severity indicator lives in the actions cell, so the column is also
    // rendered when there are no row actions but a displayed row has issues.
    const rows = this.effectiveDisplayedData();
    const hasIndicator = rows.some((row) => this.rowViolationsOf(row).length > 0);
    if ((showAction && rowActionsArray.length > 0) || hasIndicator) {
      // Width from the actions really shown on the current page (each row can
      // hide some with `isVisible`), not from every action defined.
      let buttons = hasIndicator ? 1 : 0;
      if (rows.length) {
        for (const row of rows) {
          const n = rowActionsArray.filter((a) => this.isRowActionVisible(a, row)).length;
          const shown = n > this.MAX_VISIBLE_ACTIONS ? this.MAX_VISIBLE_ACTIONS + 1 : n; // +1 = "more" button
          if (shown + (hasIndicator ? 1 : 0) > buttons) buttons = shown + (hasIndicator ? 1 : 0);
        }
      } else {
        const n = rowActionsArray.length;
        const shown = n > this.MAX_VISIBLE_ACTIONS ? this.MAX_VISIBLE_ACTIONS + 1 : n;
        if (shown + (hasIndicator ? 1 : 0) > buttons) buttons = shown + (hasIndicator ? 1 : 0);
      }
      const actionsWidth = `${Math.max(this.MIN_ACTIONS_WIDTH, this.ACTIONS_CELL_PADDING + buttons * this.ACTION_BUTTON_WIDTH)}px`;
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

  /** Keys of the selected rows, for O(1) lookups in the template. */
  private selectedKeys = computed(
    () => new Set(this.selection().map((row) => this.getSelectionKey(row))),
  );

  /** Whether non-empty data has been received (see the selection pruning effect). */
  private hasReceivedData = false;

  /** Selectable rows of the current page. */
  protected selectablePageRows = computed(() =>
    this.effectiveDisplayedData().filter((row) => this.canSelectRow(row)),
  );

  /** Whether every selectable row of the current page is selected. */
  allPageSelected = computed(() => {
    const rows = this.selectablePageRows();
    const keys = this.selectedKeys();
    return rows.length > 0 && rows.every((row) => keys.has(this.getSelectionKey(row)));
  });

  /** Whether only part of the current page is selected (header checkbox indeterminate). */
  somePageSelected = computed(() => {
    const keys = this.selectedKeys();
    return (
      !this.allPageSelected() &&
      this.selectablePageRows().some((row) => keys.has(this.getSelectionKey(row)))
    );
  });

  /** Visible bulk actions for the current selection. */
  visibleBulkActions = computed(() => {
    const selected = this.selection();
    return this.bulkActions().filter((a) => (a.isVisible ? a.isVisible(selected) : true));
  });

  /** Number of rendered columns, including the selection column. */
  totalColspan = computed(() => this.columnsWithActions().length + (this.selectable() ? 1 : 0));

  // ---------------------------------------------------------------------------
  // Row validation
  // ---------------------------------------------------------------------------

  /** Rank used to pick the worst severity of a row. */
  private readonly severityRank: Record<RowSeverity, number> = {
    low: 0,
    moderate: 1,
    critical: 2,
  };

  /** Violations of each displayed row (cached per render, re-evaluated on i18n changes). */
  private violationsByRow = computed(() => {
    const map = new Map<any, RowViolation[]>();
    const entries = Object.entries(this.rowValidations());
    if (!entries.length) return map;
    for (const row of this.effectiveDisplayedData()) {
      map.set(row, this.collectViolations(row, entries));
    }
    return map;
  });

  /** Evaluates the rules against a row and returns its violations (messages already translated). */
  private collectViolations(
    row: any,
    entries: [string, RowValidation][] = Object.entries(this.rowValidations()),
  ): RowViolation[] {
    const violations: RowViolation[] = [];
    for (const [field, rule] of entries) {
      if (!rule || typeof rule.condition !== 'function') continue;
      const value = this.resolveField(row, field);
      let failed = false;
      try {
        failed = !!rule.condition(value, row);
      } catch {
        failed = false;
      }
      if (!failed) continue;
      violations.push({
        field,
        severity: rule.severity ?? 'critical',
        message: this.resolveViolationMessage(rule, value, row),
      });
    }
    return violations;
  }

  /** Message of a rule: translated when `message` is a registered key, literal otherwise. */
  private resolveViolationMessage(rule: RowValidation, value: any, row: any): string | undefined {
    if (!rule.message) return undefined;
    return this.tr(rule.message, rule.messageParams?.(value, row));
  }

  /** Violations of a row (empty when it has no issues). */
  rowViolationsOf(row: any): RowViolation[] {
    return this.violationsByRow().get(row) ?? this.collectViolations(row);
  }

  /**
   * Highest severity of a row: `'critical'` > `'moderate'` > `'low'`, or `null`
   * when the row has no issues.
   */
  rowSeverity(row: any): RowSeverity | null {
    let severity: RowSeverity | null = null;
    for (const violation of this.rowViolationsOf(row)) {
      if (!severity || this.severityRank[violation.severity] > this.severityRank[severity]) {
        severity = violation.severity;
      }
    }
    return severity;
  }

  /**
   * Checks any object (e.g. the payload of a modal) against `rowValidations`,
   * returning its violations (empty = no issues). The row doesn't need to be
   * displayed, so it can be used before adding it.
   */
  validateRow(row: any): RowViolation[] {
    return this.collectViolations(row);
  }

  /** Tooltip of a row: its violation messages, one per line. */
  protected rowValidationTitle(row: any): string | null {
    const messages = this.rowViolationsOf(row)
      .map((violation) => violation.message)
      .filter((message): message is string => !!message);
    return messages.length ? messages.join('\n') : null;
  }

  /** Icon of the severity indicator shown in the actions cell. */
  protected rowValidationIcon(row: any): any {
    const severity = this.rowSeverity(row);
    return severity ? this.icons[severity] : this.icons.low;
  }

  /** Accessible label of the severity indicator (the messages, or the severity). */
  protected rowValidationLabel(row: any): string {
    const title = this.rowValidationTitle(row);
    if (title) return title;
    const severity = this.rowSeverity(row);
    return severity ? this.tr(`table.severity.${severity}`) : '';
  }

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
   * Reactive "X to Y of Z" report; follows the active language.
   */
  pageReport = computed(() => {
    const total = this.effectiveTotalRecords();
    const from = total === 0 ? 0 : this.first() + 1;
    const to = total === 0 ? 0 : Math.min(this.first() + this.rowsPerPageLocal(), total);
    return this.tr('table.pageReport', { from, to, total });
  });

  constructor() {
    this.destroyRef.onDestroy(() => this.filterListenersCleanup?.());

    // Close the filter popup if its header cell was removed (e.g. the column
    // disappeared). Re-renders of the same columns keep the cell (tracked by
    // field), so new `columns` references alone don't close it.
    afterEveryRender(() => {
      if (this.filterAnchor && !this.filterAnchor.isConnected) {
        this.closeFilters();
      }
      // A focusable separator needs aria-valuenow: the width each column has now.
      if (this.isResizable()) {
        for (const handle of this.host.nativeElement.querySelectorAll<HTMLElement>('.shk-col-resizer')) {
          const th = handle.closest('th');
          if (th) handle.setAttribute('aria-valuenow', String(Math.round(th.getBoundingClientRect().width)));
        }
      }
    });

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

    // Drop selected rows that disappeared from the data (client mode). Skipped
    // while loading and until the first non-empty data arrives, so a temporary
    // `[]` (initial value, async load, reload) doesn't wipe the selection.
    effect(() => {
      const newData = this.data();
      const loading = this.loading();
      untracked(() => {
        if (this.serverSide() || loading) return;
        if (newData.length > 0) this.hasReceivedData = true;
        if (this.hasReceivedData) this.pruneSelection(newData);
      });
    });

    // Restore the saved column widths whenever the state key/storage changes.
    effect(() => {
      const key = this.stateKey();
      const storage = this.stateStorage();
      untracked(() => {
        if (!key) return;
        const saved = this.readStoredWidths(key, storage);
        if (saved) this.columnWidths.set(saved);
      });
    });

    // Save the column widths when they change (not on every pixel of a drag).
    effect(() => {
      const widths = this.columnWidths();
      const resizing = this.resizingField();
      const key = this.stateKey();
      const storage = this.stateStorage();
      if (!key || resizing) return;
      untracked(() => this.writeStoredWidths(key, storage, widths));
    });

    // Rebuild the column filter state whenever the columns change.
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
      this.searchQuery();
      untracked(() => {
        if (!this.serverSide()) {
          this.applySearch();
        }
      });
    });

    // Re-slice the page when the rows per page change. `rowsPerPage` is an
    // input that can change at any time (and `rowsPerPageLocal` is a
    // `linkedSignal` that follows it); without this the table kept showing the
    // old slice while the pager already computed more pages. Also re-runs
    // when `paginator` is switched on or off.
    effect(() => {
      const rows = this.rowsPerPageLocal();
      this.paginator();
      untracked(() => {
        if (this.serverSide()) return;
        const total = this.filteredData().length;
        const pageCount = Math.max(1, Math.ceil(total / rows));
        const page = Math.min(Math.floor(this.first() / rows), pageCount - 1);
        this.first.set(page * rows);
        this.updateDisplayedData();
      });
    });
  }

  // ---------------------------------------------------------------------------
  // Translations
  // ---------------------------------------------------------------------------

  /**
   * Translates a key through `ShkLabels`: `withLabels()` or Transloco when the
   * app provides them, the built-in English text otherwise (an unknown key,
   * such as a literal rule message, shows as is). Reads the language signal,
   * so template calls re-run when the language changes.
   */
  protected tr(key: string, params?: Record<string, unknown>): string {
    return this.labels.t(key, params);
  }

  /** Translated label of a filter menu text (`table.filter.<name>`). */
  protected filterLabel(name: string, params?: Record<string, unknown>): string {
    return this.tr(`table.filter.${name}`, params);
  }

  /** Translated label of a match mode (`table.filter.matchModes.<mode>`). */
  protected matchModeLabel(mode: FilterMatchMode): string {
    return this.tr(`table.filter.matchModes.${mode}`);
  }

  // ---------------------------------------------------------------------------
  // Field helpers
  // ---------------------------------------------------------------------------

  /** Reads a row value by field name or dot path (`'country.name'`). */
  resolveField(row: any, path: string): any {
    if (row == null || !path) return undefined;
    if (typeof row === 'object' && path in row) return row[path];
    return path.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), row);
  }

  /** Field used to filter/sort a column. */
  private filterFieldOf(col: Column): string {
    return col.filterField || col.field;
  }

  /** Lowercases and strips diacritics so "garcia" matches "García". */
  private normalize(value: any): string {
    return String(value ?? '')
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .toLocaleLowerCase();
  }

  // ---------------------------------------------------------------------------
  // Column filter state
  // ---------------------------------------------------------------------------

  /** Internal filter kind of a column. */
  filterKind(col: Column): FilterKind {
    const type = col.filterType ?? 'text';
    return type === 'exact' ? 'text' : type;
  }

  /** Match modes offered by a column's filter menu. */
  matchModesFor(col: Column): FilterMatchMode[] {
    return MATCH_MODES[this.filterKind(col)] ?? [];
  }

  /** Default match mode of a column's filter. */
  private defaultMatchMode(col: Column): FilterMatchMode {
    if (col.filterMatchMode) return col.filterMatchMode;
    switch (this.filterKind(col)) {
      case 'text':
        return col.filterType === 'exact' ? 'equals' : 'contains';
      case 'numeric':
        return 'equals';
      case 'date':
        return 'dateIs';
      case 'multiselect':
        return 'in';
      case 'range':
        return 'between';
      default:
        return 'equals';
    }
  }

  /** Whether the column's filter kind supports match modes / several rules. */
  private supportsRules(col: Column): boolean {
    return !!MATCH_MODES[this.filterKind(col)];
  }

  showMatchModesFor(col: Column): boolean {
    return this.supportsRules(col) && col.showMatchModes !== false;
  }

  showOperatorFor(col: Column): boolean {
    return this.supportsRules(col) && col.showOperator !== false;
  }

  canAddRule(col: Column): boolean {
    const draft = this.filterDraft();
    return (
      this.supportsRules(col) &&
      col.showAddButton !== false &&
      !!draft &&
      draft.rules.length < (col.maxConstraints ?? 2)
    );
  }

  /** Whether changes are applied as soon as the value changes (no Apply needed). */
  private appliesImmediately(col: Column): boolean {
    return !this.supportsRules(col);
  }

  /** Empty filter state of a column. */
  private emptyFilterState(col: Column): ColumnFilterState {
    return { operator: 'and', rules: [{ matchMode: this.defaultMatchMode(col), value: null }] };
  }

  private cloneState(state: ColumnFilterState): ColumnFilterState {
    return {
      operator: state.operator,
      rules: state.rules.map((r) => ({
        matchMode: r.matchMode,
        value: Array.isArray(r.value) ? [...r.value] : r.value,
      })),
    };
  }

  /** Bounds of a `range` filter. */
  rangeBounds(col: Column): [number, number] {
    return [col.filterMin ?? 0, col.filterMax ?? 100];
  }

  /** Whether a rule has a value that actually filters. */
  private isRuleActive(col: Column, rule: FilterRule): boolean {
    const value = rule.value;
    if (value === null || value === undefined || value === '') return false;
    if (this.filterKind(col) === 'range') {
      if (!Array.isArray(value) || value.length !== 2) return false;
      const [min, max] = this.rangeBounds(col);
      return value[0] > min || value[1] < max;
    }
    if (Array.isArray(value)) return value.length > 0;
    return true;
  }

  private activeRules(col: Column, state?: ColumnFilterState): FilterRule[] {
    return (state?.rules ?? []).filter((r) => this.isRuleActive(col, r));
  }

  /** Converts a Date / ISO string / timestamp into a local midnight timestamp. */
  private toDay(value: any): number | null {
    if (value === null || value === undefined || value === '') return null;
    let date: Date;
    if (value instanceof Date) {
      date = value;
    } else if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
      const [y, m, d] = value.split('-').map(Number);
      date = new Date(y, m - 1, d);
    } else {
      date = new Date(value);
    }
    if (isNaN(date.getTime())) return null;
    return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  }

  /** Evaluates one rule against a cell value. */
  private matchRule(col: Column, cell: any, rule: FilterRule): boolean {
    const value = rule.value;
    switch (rule.matchMode) {
      case 'startsWith':
        return this.normalize(cell).startsWith(this.normalize(value));
      case 'contains':
        return this.normalize(cell).includes(this.normalize(value));
      case 'notContains':
        return !this.normalize(cell).includes(this.normalize(value));
      case 'endsWith':
        return this.normalize(cell).endsWith(this.normalize(value));
      case 'equals':
      case 'notEquals': {
        let equal: boolean;
        const kind = this.filterKind(col);
        if (kind === 'numeric') {
          equal = cell !== null && cell !== undefined && cell !== '' && Number(cell) === Number(value);
        } else if (kind === 'boolean') {
          equal = Boolean(cell) === Boolean(value);
        } else if (kind === 'select') {
          equal = cell == value;
        } else {
          equal = this.normalize(cell) === this.normalize(value);
        }
        return rule.matchMode === 'equals' ? equal : !equal;
      }
      case 'lt':
      case 'lte':
      case 'gt':
      case 'gte': {
        if (cell === null || cell === undefined || cell === '') return false;
        const a = Number(cell);
        const b = Number(value);
        if (isNaN(a) || isNaN(b)) return false;
        if (rule.matchMode === 'lt') return a < b;
        if (rule.matchMode === 'lte') return a <= b;
        if (rule.matchMode === 'gt') return a > b;
        return a >= b;
      }
      case 'dateIs':
      case 'dateIsNot':
      case 'dateBefore':
      case 'dateAfter': {
        const a = this.toDay(cell);
        const b = this.toDay(value);
        if (b === null) return true;
        if (a === null) return rule.matchMode === 'dateIsNot';
        if (rule.matchMode === 'dateIs') return a === b;
        if (rule.matchMode === 'dateIsNot') return a !== b;
        if (rule.matchMode === 'dateBefore') return a < b;
        return a > b;
      }
      case 'in':
        return (value as any[]).some((v) => v == cell);
      case 'between': {
        if (cell === null || cell === undefined || cell === '') return false;
        const n = Number(cell);
        return n >= value[0] && n <= value[1];
      }
      default:
        return true;
    }
  }

  /**
   * Keeps one filter state per filterable column. The state is only reset
   * when the set of filterable fields/filter types changes, preserving what
   * the user already applied otherwise.
   */
  private setupColumnFilters(cols: Column[]) {
    const filterableCols = cols.filter((c) => c.filter);
    const signature = filterableCols.map((c) => `${c.field}:${c.filterType ?? 'text'}`).join('|');
    if (signature === this.lastFilterFieldsSignature) return;
    this.lastFilterFieldsSignature = signature;

    const previous = this.filterState();
    const next: Record<string, ColumnFilterState> = {};
    filterableCols.forEach((col) => {
      next[col.field] = previous[col.field] ?? this.emptyFilterState(col);
    });
    this.filterState.set(next);
  }

  /** Collects the active column filters and emits them. */
  private emitFilterChange() {
    const filters: { [key: string]: any } = {};
    const filterMeta: { [key: string]: ColumnFilterState } = {};
    const state = this.filterState();
    this.columns().forEach((col) => {
      if (!col.filter) return;
      const rules = this.activeRules(col, state[col.field]);
      if (rules.length === 0) return;
      const key = this.filterFieldOf(col);
      filters[key] = rules[0].value;
      filterMeta[key] = this.cloneState({ operator: state[col.field].operator, rules });
    });
    this.filterChange.emit({ filters, filterMeta });
  }

  /** Applies the global search over the original data (client mode). */
  private applySearch() {
    const original = this.originalData();
    const query = this.normalize(this.searchQuery().trim());
    if (!query) {
      this.searchedData.set([...original]);
    } else {
      const fields = this.globalFilterFields();
      const filtered = original.filter((item) => {
        const values = fields.length
          ? fields.map((f) => this.resolveField(item, f))
          : Object.values(item ?? {}).filter((v) => v === null || typeof v !== 'object' || v instanceof Date);
        return values.some((val) => {
          if (val === null || val === undefined) return false;
          return this.normalize(val).includes(query);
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
   * Applies every column filter on top of the searched data. The active rules
   * of a column are combined with its operator (Match All / Match Any).
   */
  private applyColumnFilters() {
    let filtered = [...this.searchedData()];
    const state = this.filterState();
    this.columns().forEach((col) => {
      if (!col.filter) return;
      const colState = state[col.field];
      const rules = this.activeRules(col, colState);
      if (rules.length === 0) return;
      const field = this.filterFieldOf(col);
      filtered = filtered.filter((item) => {
        const cell = this.resolveField(item, field);
        return colState.operator === 'or'
          ? rules.some((r) => this.matchRule(col, cell, r))
          : rules.every((r) => this.matchRule(col, cell, r));
      });
    });
    this.filteredData.set(filtered);
    this.localTotalRecords.set(filtered.length);
    this.applySort();
    this.updateDisplayedData();
  }

  /** Re-runs filtering after a filter state change. */
  private onFiltersChanged() {
    this.first.set(0);
    if (this.serverSide()) {
      this.filterSubject.next();
    } else {
      this.applyFilters();
    }
    this.cdr.markForCheck();
  }

  /** Slices the filtered rows for the current page. */
  private updateDisplayedData() {
    const filtered = this.filteredData();
    const firstIndex = this.first();
    if (!this.paginator()) {
      this.displayedData.set(filtered);
      return;
    }
    const rows = this.rowsPerPageLocal();
    this.displayedData.set(filtered.slice(firstIndex, firstIndex + rows));
  }

  // ---------------------------------------------------------------------------
  // Selection
  // ---------------------------------------------------------------------------

  /** Identity used for a row inside the selection. */
  private getSelectionKey(row: any): any {
    const key = this.dataKey();
    return key && row?.[key] !== undefined ? row[key] : row;
  }

  /** Whether the row's checkbox is enabled. */
  canSelectRow(row: any): boolean {
    const predicate = this.isRowSelectable();
    return predicate ? predicate(row) : true;
  }

  /** Whether the row is currently selected. */
  isRowSelected(row: any): boolean {
    return this.selectedKeys().has(this.getSelectionKey(row));
  }

  /** Selects/deselects a single row. */
  toggleRowSelection(row: any) {
    if (!this.canSelectRow(row)) return;
    const key = this.getSelectionKey(row);
    if (this.isRowSelected(row)) {
      this.selection.set(this.selection().filter((r) => this.getSelectionKey(r) !== key));
    } else {
      this.selection.set([...this.selection(), row]);
    }
  }

  /** Row click: toggles the selection when `selectOnRowClick` is on. */
  onRowClick(event: Event, row: any): void {
    const selecting = this.selectable() && this.selectOnRowClick();
    if (!selecting && !this.rowClickable()) return;
    const target = event.target as HTMLElement | null;
    if (target?.closest('button, a, input, select, textarea, label, [role="button"], [data-shk-select]')) return;
    if (selecting) {
      this.toggleRowSelection(row);
      return;
    }
    this.rowClick.emit(row);
  }

  /** Enter or Space on a focused clickable row (only the row itself, not its controls). */
  onRowKeydown(event: KeyboardEvent, row: any): void {
    if (!this.rowClickable() || event.target !== event.currentTarget) return;
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    this.rowClick.emit(row);
  }

  /** Whether the row is the one given in `activeRow`. */
  isRowActive(row: any): boolean {
    const active = this.activeRow();
    return active != null && this.getSelectionKey(active) === this.getSelectionKey(row);
  }

  /**
   * Header checkbox: selects every selectable row of the current page or,
   * when all of them are already selected, removes them from the selection.
   * Rows selected on other pages are kept.
   */
  toggleSelectAllPage() {
    const pageRows = this.selectablePageRows();
    const pageKeys = new Set(pageRows.map((row) => this.getSelectionKey(row)));
    const rest = this.selection().filter((r) => !pageKeys.has(this.getSelectionKey(r)));
    this.selection.set(this.allPageSelected() ? rest : [...rest, ...pageRows]);
  }

  /** Clears the whole selection. */
  clearSelection() {
    this.selection.set([]);
  }

  /** Runs a bulk action with the current selection. */
  runBulkAction(action: BulkAction) {
    action.onClick([...this.selection()]);
  }

  /** Whether a bulk action is disabled for the current selection. */
  isBulkActionDisabled(action: BulkAction): boolean {
    return action.isDisabled ? action.isDisabled(this.selection()) : false;
  }

  /**
   * Drops selected rows that no longer exist in the data (client mode, e.g.
   * after a bulk delete) and refreshes kept rows with their new references.
   */
  private pruneSelection(data: any[]) {
    const current = this.selection();
    if (current.length === 0) return;
    const byKey = new Map(data.map((row) => [this.getSelectionKey(row), row]));
    const next = current
      .map((row) => byKey.get(this.getSelectionKey(row)))
      .filter((row) => row !== undefined);
    if (next.length !== current.length || next.some((row, i) => row !== current[i])) {
      this.selection.set(next);
    }
  }

  // ---------------------------------------------------------------------------
  // Column resizing
  // ---------------------------------------------------------------------------

  /** Minimum width (px) a column can be resized to. */
  protected readonly MIN_COLUMN_WIDTH = 60;
  /** Actions column auto width: button (2rem) + 1px gap, cell padding, header room. */
  private readonly ACTION_BUTTON_WIDTH = 33;
  private readonly ACTIONS_CELL_PADDING = 24;
  private readonly MIN_ACTIONS_WIDTH = 84;

  /** Field being resized right now (for the active handle style). */
  resizingField = signal<string | null>(null);
  /** Set right after a drag so the click that ends it doesn't sort the column. */
  private suppressHeaderClick = false;

  /** Whether columns can be resized (only with gridlines). */
  isResizable = computed(() => this.showGridlines() && this.resizableColumns());

  /** CSS width of a resized column, or null when it uses the automatic width. */
  resizedWidth(col: Column): string | null {
    const width = this.isResizable() ? this.columnWidths()[col.field] : undefined;
    return width ? `${width}px` : null;
  }

  resizedWidthPx(col: Column): number | null {
    return this.columnWidths()[col.field] ?? null;
  }

  /** Header click: sorts unless the click is the end of a resize drag. */
  onHeaderClick(col: Column) {
    if (this.suppressHeaderClick) return;
    if (col.field !== 'actions' && col.sortable) this.toggleSort(col.field);
  }

  /** Starts dragging the right border of a header cell. */
  startResize(event: PointerEvent, col: Column) {
    if (event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    const th = (event.target as HTMLElement).closest('th');
    if (!th) return;
    const startX = event.clientX;
    const startWidth = th.getBoundingClientRect().width;
    let moved = false;
    this.resizingField.set(col.field);
    const body = document.body;
    const previousCursor = body.style.cursor;
    const previousSelect = body.style.userSelect;
    body.style.cursor = 'col-resize';
    body.style.userSelect = 'none';

    const onMove = (e: PointerEvent) => {
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 2) moved = true;
      this.setColumnWidth(col, startWidth + dx, false);
    };
    const onUp = () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      body.style.cursor = previousCursor;
      body.style.userSelect = previousSelect;
      this.resizingField.set(null);
      // Keep the width actually rendered (content can't shrink below its minimum).
      if (moved) this.syncRenderedWidth(col, th);
      if (moved) {
        this.suppressHeaderClick = true;
        setTimeout(() => (this.suppressHeaderClick = false));
        this.columnResize.emit({ field: col.field, width: this.columnWidths()[col.field] ?? null });
      }
      this.cdr.markForCheck();
    };
    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
  }

  /** Arrow keys on the handle widen/narrow the column (Shift = bigger steps). */
  onResizerKeydown(event: KeyboardEvent, col: Column) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') {
      if (event.key === 'Enter' || event.key === ' ') event.stopPropagation();
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const th = (event.target as HTMLElement).closest('th');
    if (!th) return;
    const step = event.shiftKey ? 50 : 10;
    const base = this.columnWidths()[col.field] ?? th.getBoundingClientRect().width;
    this.setColumnWidth(col, base + (event.key === 'ArrowRight' ? step : -step), true);
    this.syncRenderedWidth(col, th);
  }

  /** Stores the width the column really has (it may be wider than requested). */
  private syncRenderedWidth(col: Column, th: HTMLElement) {
    // Read it after the requested width has been rendered.
    afterNextRender(
      {
        read: () => {
          const rendered = Math.round(th.getBoundingClientRect().width);
          if (rendered && this.columnWidths()[col.field] !== rendered) {
            this.columnWidths.update((w) => ({ ...w, [col.field]: rendered }));
            this.cdr.markForCheck();
          }
        },
      },
      { injector: this.injector },
    );
  }

  /** Resets every column to its automatic width (also clears the saved state). */
  resetColumnWidths() {
    this.columnWidths.set({});
  }

  private storageFor(type: 'local' | 'session'): Storage | null {
    try {
      return type === 'session' ? window.sessionStorage : window.localStorage;
    } catch {
      return null; // storage blocked (privacy mode, sandboxed iframe...)
    }
  }

  /** Reads saved widths, ignoring missing, invalid or blocked storage. */
  private readStoredWidths(key: string, type: 'local' | 'session'): Record<string, number> | null {
    try {
      const raw = this.storageFor(type)?.getItem(`${key}:columnWidths`);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
      const widths: Record<string, number> = {};
      Object.entries(parsed).forEach(([field, width]) => {
        if (typeof width === 'number' && isFinite(width) && width > 0) widths[field] = width;
      });
      return widths;
    } catch {
      return null;
    }
  }

  private writeStoredWidths(key: string, type: 'local' | 'session', widths: Record<string, number>) {
    try {
      const storage = this.storageFor(type);
      if (!storage) return;
      if (Object.keys(widths).length === 0) storage.removeItem(`${key}:columnWidths`);
      else storage.setItem(`${key}:columnWidths`, JSON.stringify(widths));
    } catch {
      // Quota exceeded or storage blocked: widths just aren't persisted.
    }
  }

  /** Resets a column to its automatic width (double click on the handle). */
  resetColumnWidth(col: Column) {
    const { [col.field]: _removed, ...rest } = this.columnWidths();
    this.columnWidths.set(rest);
    this.columnResize.emit({ field: col.field, width: null });
  }

  private setColumnWidth(col: Column, width: number, emit: boolean) {
    const next = Math.max(this.MIN_COLUMN_WIDTH, Math.round(width));
    this.columnWidths.update((w) => ({ ...w, [col.field]: next }));
    if (emit) this.columnResize.emit({ field: col.field, width: next });
    this.cdr.markForCheck();
  }

  // ---------------------------------------------------------------------------
  // Sorting & search
  // ---------------------------------------------------------------------------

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
    const col = this.columns().find((c) => c.field === field);
    const path = col ? this.filterFieldOf(col) : field;
    const data = [...this.filteredData()];
    data.sort((a, b) => {
      const va = this.resolveField(a, path);
      const vb = this.resolveField(b, path);
      if (va == null && vb == null) return 0;
      if (va == null) return 1; // nulls always at the end
      if (vb == null) return -1;
      if (typeof va === 'string' && typeof vb === 'string') {
        return va.localeCompare(vb, undefined, { numeric: true, sensitivity: 'base' }) * order;
      }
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

  // ---------------------------------------------------------------------------
  // Filter menu
  // ---------------------------------------------------------------------------

  /** Whether a column has an applied (non-empty) filter. */
  hasFilterValue(field: string): boolean {
    const col = this.columns().find((c) => c.field === field);
    if (!col) return false;
    return this.activeRules(col, this.filterState()[field]).length > 0;
  }

  /** Whether any column filter or the global search is active. */
  hasActiveFilters = computed(() => {
    if (this.searchQuery()) return true;
    const state = this.filterState();
    return this.columns().some((c) => c.filter && this.activeRules(c, state[c.field]).length > 0);
  });

  /** Commits the draft of a column into the applied filter state. */
  private commitDraft(col: Column) {
    const draft = this.filterDraft();
    if (!draft) return;
    this.filterState.update((s) => ({ ...s, [col.field]: this.cloneState(draft) }));
    this.onFiltersChanged();
  }

  setDraftOperator(operator: FilterOperator) {
    this.filterDraft.update((d) => (d ? { ...d, operator } : d));
  }

  setDraftMatchMode(col: Column, index: number, matchMode: FilterMatchMode) {
    this.filterDraft.update((d) =>
      d ? { ...d, rules: d.rules.map((r, i) => (i === index ? { ...r, matchMode } : r)) } : d,
    );
  }

  setDraftValue(col: Column, index: number, value: any) {
    this.filterDraft.update((d) =>
      d ? { ...d, rules: d.rules.map((r, i) => (i === index ? { ...r, value } : r)) } : d,
    );
    if (this.appliesImmediately(col)) this.commitDraft(col);
  }

  /** Raw value typed in a rule input, converted for its filter kind. */
  onRuleInput(col: Column, index: number, raw: string) {
    const kind = this.filterKind(col);
    const value = kind === 'numeric' ? this.numericValue(raw) : kind === 'date' ? raw || null : raw;
    this.setDraftValue(col, index, value);
  }

  /** Value of a numeric input (`null` when empty). */
  numericValue(raw: string): number | null {
    return raw === '' || raw === null || isNaN(Number(raw)) ? null : Number(raw);
  }

  addRule(col: Column) {
    if (!this.canAddRule(col)) return;
    this.filterDraft.update((d) =>
      d ? { ...d, rules: [...d.rules, { matchMode: this.defaultMatchMode(col), value: null }] } : d,
    );
  }

  removeRule(index: number) {
    this.filterDraft.update((d) =>
      d && d.rules.length > 1 ? { ...d, rules: d.rules.filter((_, i) => i !== index) } : d,
    );
  }

  /** Applies the draft (Apply button / Enter) and closes the menu. */
  applyFilter(col: Column) {
    this.commitDraft(col);
    this.closeFilters();
  }

  /** Clears a column filter and closes its menu. */
  clearFilter(field: string) {
    const col = this.columns().find((c) => c.field === field);
    if (!col) return;
    this.filterState.update((s) => ({ ...s, [field]: this.emptyFilterState(col) }));
    this.onFiltersChanged();
    this.closeFilters();
  }

  /** Multiselect helpers. */
  isOptionSelected(value: any): boolean {
    const current = this.filterDraft()?.rules[0]?.value;
    return Array.isArray(current) && current.some((v) => v == value);
  }

  toggleOption(col: Column, value: any) {
    const current: any[] = this.filterDraft()?.rules[0]?.value ?? [];
    const next = current.some((v) => v == value)
      ? current.filter((v) => v != value)
      : [...current, value];
    this.setDraftValue(col, 0, next.length ? next : null);
  }

  selectedOptionsLabel(col: Column): string {
    const current: any[] = this.filterDraft()?.rules[0]?.value ?? [];
    if (!current.length) return '';
    const labels = (col.filterOptions ?? [])
      .filter((o) => current.some((v) => v == o.value))
      .map((o) => o.label);
    return labels.length > 2
      ? this.filterLabel('selectedCount', { count: labels.length })
      : labels.join(', ');
  }

  /** Select filter: picks an option (clicking the selected one clears it) and collapses the list. */
  selectOption(col: Column, value: any) {
    const current = this.filterDraft()?.rules[0]?.value;
    this.setDraftValue(col, 0, current != null && current == value ? null : value);
    this.multiselectOpen.set(false);
  }

  selectedSingleLabel(col: Column): string {
    const current = this.filterDraft()?.rules[0]?.value;
    if (current === null || current === undefined) return '';
    return (col.filterOptions ?? []).find((o) => o.value == current)?.label ?? String(current);
  }

  /** Boolean filter: cycles any → true → false → any. */
  cycleBoolean(col: Column) {
    const current = this.filterDraft()?.rules[0]?.value;
    const next = current === null || current === undefined ? true : current === true ? false : null;
    this.setDraftValue(col, 0, next);
  }

  /** Current [low, high] of a range filter draft. */
  rangeValue(col: Column): [number, number] {
    const value = this.filterDraft()?.rules[0]?.value;
    return Array.isArray(value) ? [value[0], value[1]] : this.rangeBounds(col);
  }

  /** Updates one thumb of the range slider; `commit` applies it (on release). */
  onRangeInput(col: Column, thumb: 0 | 1, raw: string, commit: boolean) {
    const [low, high] = this.rangeValue(col);
    const n = Number(raw);
    const next: [number, number] = thumb === 0 ? [Math.min(n, high), high] : [low, Math.max(n, low)];
    // A range covering the full bounds is treated as "no filter" (see isRuleActive).
    this.filterDraft.update((d) =>
      d ? { ...d, rules: d.rules.map((r, i) => (i === 0 ? { ...r, value: next } : r)) } : d,
    );
    if (commit) this.commitDraft(col);
  }

  /** Position (0-100%) of a range value on the track. */
  rangePercent(col: Column, value: number): number {
    const [min, max] = this.rangeBounds(col);
    return max === min ? 0 : ((value - min) / (max - min)) * 100;
  }

  /**
   * Resets the global search, every column filter, the sort and the page
   * (the "Clear" button).
   */
  clearAll() {
    const state: Record<string, ColumnFilterState> = {};
    this.columns()
      .filter((c) => c.filter)
      .forEach((col) => (state[col.field] = this.emptyFilterState(col)));
    this.filterState.set(state);
    this.closeFilters();
    const hadSearch = !!this.searchQuery();
    this.searchQuery.set('');
    this.sortField.set(this.defaultSortField());
    this.sortOrder.set(this.defaultSortOrder());
    this.first.set(0);
    if (this.serverSide()) {
      this.emitFilterChange();
      if (hadSearch) this.searchChange.emit('');
    } else {
      this.applyFilters();
    }
    this.cdr.markForCheck();
  }

  /** Width (px) of the column filter popup, used to keep it inside the viewport. */
  private readonly FILTER_POPUP_WIDTH = 240;

  /** Viewport position of the open column filter popup. */
  filterPopupPosition = signal<{ top: number; left: number; maxHeight: number }>({
    top: 0,
    left: 0,
    maxHeight: 400,
  });

  /** Filter button the open popup is anchored to, and its scroll/resize listener cleanup. */
  private filterAnchor: HTMLElement | null = null;
  private filterListenersCleanup: (() => void) | null = null;

  /**
   * Toggles a column filter menu. Only one menu is open at a time. The menu
   * uses `position: fixed` anchored to the filter button, so the header cell
   * and the scroll wrapper can't clip it. Edits go to a draft that is applied
   * with the Apply button (select/multiselect/boolean/range apply instantly).
   */
  toggleFilter(col: Column, event?: Event) {
    const wasOpen = this.openFilterField() === col.field;
    this.closeFilters();
    if (wasOpen) return;

    this.filterAnchor = (event?.currentTarget as HTMLElement | null) ?? null;
    this.updateFilterPopupPosition();
    const applied = this.filterState()[col.field] ?? this.emptyFilterState(col);
    this.filterDraft.set(this.cloneState(applied));
    this.multiselectOpen.set(false);
    this.openFilterField.set(col.field);

    const reposition = () => this.updateFilterPopupPosition();
    window.addEventListener('scroll', reposition, true);
    window.addEventListener('resize', reposition);
    this.filterListenersCleanup = () => {
      window.removeEventListener('scroll', reposition, true);
      window.removeEventListener('resize', reposition);
    };

    setTimeout(() =>
      (
        document.querySelector(`#${this.uid}-filter-${this.safeId(col.field)}-0`) as HTMLElement | null
      )?.focus(),
    );
    this.cdr.markForCheck();
  }

  /** Field name usable inside an element id. */
  safeId(field: string): string {
    return field.replace(/[^a-zA-Z0-9_-]/g, '_');
  }

  /** Closes the column filter menu (unapplied draft changes are discarded). */
  closeFilters() {
    this.filterListenersCleanup?.();
    this.filterListenersCleanup = null;
    this.filterAnchor = null;
    if (this.openFilterField() !== null) {
      this.openFilterField.set(null);
      this.filterDraft.set(null);
      this.cdr.markForCheck();
    }
  }

  /** Places the filter menu under its button, clamped to the viewport. */
  private updateFilterPopupPosition() {
    if (!this.filterAnchor) return;
    const rect = this.filterAnchor.getBoundingClientRect();
    const maxLeft = window.innerWidth - this.FILTER_POPUP_WIDTH - 8;
    const left = Math.max(8, Math.min(rect.left, maxLeft));
    const top = rect.bottom + 6;
    this.filterPopupPosition.set({
      top,
      left,
      maxHeight: Math.max(200, window.innerHeight - top - 12),
    });
  }

  // ---------------------------------------------------------------------------
  // Pagination
  // ---------------------------------------------------------------------------

  /** Returns the reactive page report string (template helper). */
  getPageReport(): string {
    return this.pageReport();
  }

  /** Goes to a page (0-based), emitting pageChange in server-side mode. */
  goToPage(page: number) {
    const rows = this.rowsPerPageLocal();
    const total = this.effectiveTotalRecords();
    const pageCount = Math.max(1, Math.ceil(total / rows));
    const target = Math.min(Math.max(0, page), pageCount - 1);
    const first = target * rows;
    this.first.set(first);
    if (this.serverSide()) {
      this.pageChange.emit({ first, rows, page: target, pageCount: Math.ceil(total / rows) });
    } else {
      this.updateDisplayedData();
    }
  }

  /** Goes to the first page (emits pageChange in server-side mode). */
  goToFirst() {
    this.goToPage(0);
  }

  /** Goes to the last page (emits pageChange in server-side mode). */
  goToLast() {
    this.goToPage(this.totalPages() - 1);
  }

  /** Updates rows-per-page and resets to the first page. */
  onRowsPerPageChange(rows: number) {
    rows = Number(rows);
    this.rowsPerPageLocal.set(rows);
    this.goToPage(0);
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
    return this.first() + this.rowsPerPageLocal() >= this.effectiveTotalRecords();
  }

  /** Moves to the next page (emits pageChange in server-side mode). */
  next() {
    this.goToPage(this.currentPage());
  }

  /** Moves to the previous page (emits pageChange in server mode). */
  prev() {
    this.goToPage(this.currentPage() - 2);
  }

  /** Resets the table to the first page. */
  reset() {
    this.goToFirst();
  }

  // ---------------------------------------------------------------------------
  // Actions & cells
  // ---------------------------------------------------------------------------

  /** Resolves the row action label, static or per-row function. */
  /** Text of a `template: 'date'` cell (column pattern, else the `dates.*` options). */
  formatDateCell(value: unknown, col: Column): string {
    const locale = this.config.get('dates.locale')();
    const named = col.dateFormat && NAMED_DATE_STYLES[col.dateFormat];
    if (named) return formatDateStyle(value as string, named[0], locale, named[1]);
    const pattern = resolveDateFormat(col.dateFormat || this.config.get('dates.format')(), locale);
    return formatDate(value as string, pattern, locale);
  }

  /** Text of a `template: 'currency'` cell (column currency, else the `numbers.*` options). */
  formatCurrencyCell(value: unknown, col: Column): string {
    return formatCurrency(
      value as number,
      col.currency || this.config.get('numbers.currency')(),
      this.config.get('numbers.locale')(),
      this.config.get('numbers.decimals')(),
    );
  }

  getRowActionLabel(action: RowAction, rowData: any): string {
    return typeof action.label === 'function' ? action.label(rowData) : action.label;
  }

  /**
   * Resolves the row action icon: `IconNode` data, a function returning the
   * icon for the row, or a raw string resolved by the central icon map.
   */
  getRowActionIconName(action: RowAction, rowData: any): any {
    const icon = action.icon;
    return isIconResolver(icon) ? icon(rowData) : icon;
  }

  /** Resolves the CSS class of a row action, static or per-row function. */
  getRowActionClass(action: RowAction, rowData: any): string {
    const custom = typeof action.class === 'function' ? action.class(rowData) : action.class;
    return custom || 'shk-table-row-action--default';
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
    return str.length > limit ? str.slice(0, limit) + '…' : str;
  }

  /** Value of a `progress` cell clamped to 0-100. */
  getProgress(col: Column, rowData: any): number {
    const n = Number(this.resolveField(rowData, col.field));
    return isNaN(n) ? 0 : Math.max(0, Math.min(100, n));
  }

  /** Resolves the value displayed inside a tag cell, static or per-row function. */
  getTagValue(col: Column, rowData: any): string {
    return col.tagValue ? col.tagValue(rowData) : String(this.resolveField(rowData, col.field) ?? '');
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
    this.closeFilters();
  }

  /** Closes the column filter menu with Escape; a modal around the table stays open. */
  @HostListener('document:keydown.escape', ['$event'])
  onEscape(event?: Event) {
    if (this.openFilterField() === null || event?.defaultPrevented) return;
    event?.preventDefault();
    this.closeFilters();
  }
}
