# Shirkasoft UI Components

<p align="center">
  <a href="https://github.com/Ansem13/shirkasoft-ui-components/releases"><img src="https://img.shields.io/npm/v/shirkasoft-ui-components?style=flat&logo=npm&label=version" alt="npm version" /></a>
  <a href="https://github.com/Ansem13/shirkasoft-ui-components/issues"><img src="https://img.shields.io/github/issues/Ansem13/shirkasoft-ui-components?style=flat&logo=github" alt="GitHub issues" /></a>
  <a href="https://github.com/Ansem13/shirkasoft-ui-components"><img src="https://img.shields.io/badge/source-github-181717?style=flat&logo=github" alt="GitHub source" /></a>
  <a href="https://ui-library.shirkasoft.com/"><img src="https://img.shields.io/badge/showcase-online-10b981?style=flat&logo=githubpages" alt="Showcase" /></a>
</p>

<p align="center">
  Created by <a href="https://shirkasoft.com" target="_blank"><strong>Shirkasoft</strong></a>
</p>

<p align="center">
  <img src="projects/showcase/public/readme.png" alt="Shirkasoft UI Components showcase" />
</p>

Angular 21+ UI components library built with **Tailwind CSS**, **standalone components**, **Angular signals**, and **light/dark theme** support via CSS custom properties.

## Installation

```bash
pnpm add shirkasoft-ui-components
# or
npm install shirkasoft-ui-components
```

### Peer Dependencies

| Package            | Minimum version |
| ------------------ | --------------- |
| @angular/common    | ^21.2.0         |
| @angular/core      | ^21.2.0         |
| @angular/forms     | ^21.2.0         |
| @angular/router    | ^21.2.0         |
| rxjs               | ^7.8.0          |
| @jsverse/transloco | >= 8.0.0        |
| @lucide/angular    | ^1.17.0         |
| chart.js           | ^4.4.0          |

## Theme Setup

Import the theme in your global `styles.css`:

```css
@import '@shirkasoft/ui-components/theme.css';
```

The theme is based on `--shk-*` CSS variables. To customize colors, override the variables in `:root` (light mode) and `.dark` (dark mode):

```css
:root {
  --shk-primary-500: #3b82f6;
  --shk-primary-600: #2563eb;
  /* ... */
}
```

### Dark mode

Add the `dark` class to the `<html>` element to enable dark mode.

```typescript
document.documentElement.classList.toggle('dark');
```

---

## Components

| #   | Component     | Selector             | ControlValueAccessor | Associated service     |
| --- | ------------- | -------------------- | -------------------- | ---------------------- |
| 1   | TextField     | `shk-text-field`     | ✅                   | —                      |
| 2   | Toggle        | `shk-toggle`         | ✅                   | —                      |
| 3   | Select        | `shk-select`         | ✅                   | —                      |
| 4   | DatePicker    | `shk-date-picker`    | ✅                   | —                      |
| 5   | PriceInput    | `shk-price-input`    | —                    | —                      |
| 6   | FileUpload    | `shk-file-upload`    | —                    | —                      |
| 7   | Table         | `shk-table`          | —                    | —                      |
| 8   | Modal         | `shk-modal`          | —                    | `ModalService`         |
| 9   | Notification  | `shk-notification`   | —                    | `NotificationService`  |
| 10  | ConfirmDialog | `shk-confirm-dialog` | —                    | `ConfirmDialogService` |
| 11  | Chart         | `shk-chart`          | —                    | —                      |
| 12  | Tooltip       | `shk-tooltip`        | —                    | —                      |
| 13  | Sidebar       | `shk-sidebar`        | —                    | —                      |
| 14  | Rail Sidebar  | `shk-rail-sidebar`   | —                    | —                      |
| 15  | Skeleton      | `shk-skeleton`       | —                    | —                      |
| 16  | Tag           | `shk-tag`            | —                    | —                      |
| 17  | Button        | `shk-button`         | —                    | —                      |
| 18  | Knob          | `shk-knob`           | ✅                   | —                      |
| 19  | Loading       | `shk-loading-*`      | —                    | —                      |
| 20  | Tabs          | `shk-tabs`           | —                    | —                      |

---

### TextField (`shk-text-field`)

Text input with support for input, textarea, password, search, credit card formatting, and error validation. Implements `ControlValueAccessor`.

```html
<shk-text-field
  [label]="'Name'"
  [control]="myControl"
  [type]="'text'"
  [placeholder]="'Enter your name'"
  [disabled]="false"
  [errorMessages]="{ required: 'This field is required' }"
  [isTextArea]="false"
  [searchMode]="false"
  (searchButtonClick)="onSearch()"
/>
```

| Input               | Type                        | Default          |
| ------------------- | --------------------------- | ---------------- |
| `id`                | `string`                    | `''`             |
| `label`             | `string`                    | `''`             |
| `type`              | `string`                    | `'text'`         |
| `placeholder`       | `string`                    | `''`             |
| `disabled`          | `boolean`                   | `false`          |
| `control`           | `FormControl`               | `undefined`      |
| `formGroup`         | `FormGroup`                 | `undefined`      |
| `errorMessage`      | `string`                    | `''`             |
| `errorMessages`     | `{ [key: string]: string }` | `{}`             |
| `isTextArea`        | `boolean`                   | `false`          |
| `textAreaHeight`    | `string`                    | `'h-28'`         |
| `searchMode`        | `boolean`                   | `false`          |
| `searchButtonClick` | `output<void>`              | —                |
| `numbersOnly`       | `boolean`                   | `false`          |
| `allowDecimals`     | `boolean`                   | `false`          |
| `maxLength`         | `number`                    | `undefined`      |
| `formatCard`        | `boolean`                   | `false`          |
| `preventNegative`   | `boolean`                   | `false`          |
| `displayValue`      | `string`                    | `''`             |
| `autocomplete`      | `string`                    | `'new-password'` |

> Also exposes `inputElement` and `textareaElement` as `viewChild`.

---

### Toggle (`shk-toggle`)

Switch or checkbox. Implements `ControlValueAccessor`.

```html
<shk-toggle
  [label]="'Enable notifications'"
  [mode]="'toggle'"
  [(checked)]="isChecked"
  (checkedChange)="onChange($event)"
/>
```

| Input      | Type                     | Default     |
| ---------- | ------------------------ | ----------- |
| `label`    | `string`                 | `''`        |
| `mode`     | `'toggle' \| 'checkbox'` | `'toggle'`  |
| `checked`  | `boolean`                | `undefined` |
| `disabled` | `boolean`                | `false`     |

| Output          | Type      |
| --------------- | --------- |
| `checkedChange` | `boolean` |

---

### Select (`shk-select`)

Searchable dropdown with pagination, multiple selection, custom options, and validation. Implements `ControlValueAccessor`.

```html
<shk-select
  [options]="options"
  [label]="'Country'"
  [control]="countryControl"
  [multiple]="false"
  [isSearchable]="true"
  [usePagination]="true"
  [itemsPerPage]="10"
  [allowCustomEntries]="false"
  [placeholder]="'Select...'"
  [isLoading]="false"
  (selectionChange)="onSelect($event)"
  (search)="onSearch($event)"
/>
```

```typescript
interface SelectOption {
  label: string;
  value: any;
  custom?: boolean;
}
```

| Input                  | Type                        | Default                                  |
| ---------------------- | --------------------------- | ---------------------------------------- |
| `options`              | `SelectOption[]`            | `[]`                                     |
| `label`                | `string`                    | `undefined`                              |
| `placeholder`          | `string`                    | `'Select...'`                            |
| `disabled`             | `boolean`                   | `false`                                  |
| `control`              | `FormControl`               | `undefined`                              |
| `formGroup`            | `FormGroup`                 | `undefined`                              |
| `multiple`             | `boolean`                   | `false`                                  |
| `isSearchable`         | `boolean`                   | `false`                                  |
| `usePagination`        | `boolean`                   | `false`                                  |
| `itemsPerPage`         | `number`                    | `10`                                     |
| `allowCustomEntries`   | `boolean`                   | `false`                                  |
| `isLoading`            | `boolean`                   | `false`                                  |
| `isAllDataLoaded`      | `boolean`                   | `false`                                  |
| `preserveSearchOnLoad` | `boolean`                   | `false`                                  |
| `dropdownUpward`       | `boolean`                   | `false`                                  |
| `showEmptyOption`      | `boolean`                   | `true`                                   |
| `emptyMessageKey`      | `string`                    | `'common.no_records'`                    |
| `validCombinations`    | `string[][]`                | `undefined`                              |
| `errorMessages`        | `{ [key: string]: string }` | `{ required: 'This field is required' }` |

| Output            | Type     |
| ----------------- | -------- |
| `selectionChange` | `any`    |
| `search`          | `string` |

---

### DatePicker (`shk-date-picker`)

Date, week, month, or year picker with optional time selection. Implements `ControlValueAccessor`. Supports `'date'`, `'week'`, `'month'`, `'year'` views.

```html
<shk-date-picker
  [label]="'Start date'"
  [control]="dateControl"
  [view]="'date'"
  [locale]="'es'"
  [minValue]="'2024-01-01'"
  [maxValue]="'2026-12-31'"
/>
```

| Input           | Type                          | Default     |
| --------------- | ----------------------------- | ----------- |
| `id`            | `string`                      | `''`        |
| `label`         | `string`                      | `''`        |
| `placeholder`   | `string`                      | `''`        |
| `view`          | `'date' \| 'month' \| 'year'` | `'date'`    |
| `control`       | `FormControl`                 | `undefined` |
| `formGroup`     | `FormGroup`                   | `undefined` |
| `controlName`   | `string`                      | `''`        |
| `disabled`      | `boolean`                     | `false`     |
| `errorMessage`  | `string`                      | `''`        |
| `errorMessages` | `{ [key: string]: string }`   | `{}`        |
| `minValue`      | `string`                      | `''`        |
| `maxValue`      | `string`                      | `''`        |
| `locale`        | `string`                      | `'es'`      |
| `valueFormat`   | `string`                      | `''`        |

**Return value** (when `valueFormat` is empty) depends on `view`:

- `'date'` → `'YYYY-MM-DD'`
- `'month'` → `'YYYY-MM'`
- `'year'` → `'YYYY'`

#### Custom value format (`valueFormat`)

Use `valueFormat` to set the format in which the form control **receives and returns** the date. Supported tokens: `YYYY`, `MM`, `DD`, `HH`, `mm`, `ss`, with any separator.

```html
<!-- control value: '05-05-2026' -->
<shk-date-picker [control]="dateControl" valueFormat="DD-MM-YYYY" />

<!-- control value: '05/05/2026 14:30' -->
<shk-date-picker [control]="dateTimeControl" [showTime]="true" valueFormat="DD/MM/YYYY HH:mm" />

<!-- control value: '05/2026' -->
<shk-date-picker [control]="monthControl" view="month" valueFormat="MM/YYYY" />
```

- Without `valueFormat`, the ISO formats above are used (backwards compatible).
- `minValue` / `maxValue` still use ISO (`YYYY-MM-DD`).
- Values that cannot be parsed are ignored (a `console.warn` is logged) instead of breaking the component.

---

### PriceInput (`shk-price-input`)

Numeric input with toggle between amount (`$`) and percentage (`%`). Uses Angular `model()` for two-way binding.

```html
<shk-price-input
  [(value)]="price"
  [(isPercentage)]="isPercent"
  [label]="'Price'"
  [min]="0"
  [max]="10000"
  [required]="true"
  [showError]="hasError"
  [errorMessage]="'Invalid value'"
/>
```

| Input          | Type             | Default      |
| -------------- | ---------------- | ------------ |
| `value`        | `model<number>`  | **required** |
| `isPercentage` | `model<boolean>` | `false`      |
| `label`        | `string`         | `''`         |
| `inputId`      | `string`         | `''`         |
| `required`     | `boolean`        | `false`      |
| `disabled`     | `boolean`        | `false`      |
| `min`          | `number`         | `0`          |
| `max`          | `number`         | `Infinity`   |
| `showError`    | `boolean`        | `false`      |
| `errorMessage` | `string`         | `''`         |

---

### FileUpload (`shk-file-upload`)

File upload with drag & drop, image preview, file type and size validation.

```html
<shk-file-upload
  [label]="'Upload your photo'"
  [accept]="'image/*'"
  [maxFileSize]="5 * 1024 * 1024"
  [maxFiles]="3"
  [multiple]="true"
  (fileSelected)="onFilesSelected($event)"
  (fileRemoved)="onFileRemoved()"
  (fileError)="onFileError($event)"
/>
```

```typescript
interface FileUploadError {
  type: 'size' | 'type';
  message: string;
  file: File;
}
```

| Input                | Type      | Default                 |
| -------------------- | --------- | ----------------------- |
| `label`              | `string`  | `'Upload file'`         |
| `accept`             | `string`  | `'image/*'`             |
| `maxFileSize`        | `number`  | `2 * 1024 * 1024` (2MB) |
| `maxFiles`           | `number`  | `0` (unlimited)         |
| `multiple`           | `boolean` | `false`                 |
| `fileUploadText`     | `string`  | `'Select file'`         |
| `changeFilesText`    | `string`  | `'Change files'`        |
| `fileRecommendation` | `string`  | `''`                    |

| Output         | Type              |
| -------------- | ----------------- |
| `fileSelected` | `File[]`          |
| `fileRemoved`  | `void`            |
| `fileError`    | `FileUploadError` |
| `fileWarning`  | `FileUploadError` |

---

### Table (`shk-table`)

Data table with sorting, column filter menus (match modes, multiple rules with Match All / Match Any, typed filters), global search, a "Clear" button, optional gridlines with resizable columns (`showGridlines`), pagination, row actions, and header actions. Supports client and server-side mode.

```html
<shk-table
  [data]="users"
  [columns]="columns"
  [loading]="isLoading"
  [serverSide]="true"
  [totalRecords]="totalUsers"
  [rowActions]="rowActions"
  [headerActions]="headerActions"
  [rowsPerPage]="25"
  [showSearch]="true"
  (pageChange)="onPageChange($event)"
  (searchChange)="onSearch($event)"
  (refresh)="loadData()"
/>
```

```typescript
interface Column {
  field: string;                 // dot paths allowed: 'country.name'
  header: string;
  sortable?: boolean;
  filter?: boolean;
  filterPlaceholder?: string;
  width?: string;                // min width on narrow containers
  minWidth?: string;             // min width always (e.g. '12rem')
  defaultSort?: true;
  filterType?: 'text' | 'exact' | 'numeric' | 'date' | 'select' | 'multiselect' | 'boolean' | 'range';
  filterOptions?: { label: string; value: any; image?: string }[];
  filterField?: string;          // property used to filter/sort when different from `field`
  filterMatchMode?: FilterMatchMode;
  showMatchModes?: boolean;      // default true for text/numeric/date
  showOperator?: boolean;        // "Match All / Match Any", default true for text/numeric/date
  showAddButton?: boolean;       // "Add Rule", default true for text/numeric/date
  maxConstraints?: number;       // default 2
  filterMenuTitle?: string;      // e.g. 'Agent Picker'
  filterMin?: number;            // range filter bounds/step (0, 100, 1)
  filterMax?: number;
  filterStep?: number;
  template?: 'text' | 'tag' | 'progress' | 'boolean' | 'date' | 'currency';
  dateFormat?: string;           // template 'date', default 'dd/MM/yyyy'
  currency?: string;             // template 'currency', default 'USD'
  image?: (row: any) => string | undefined; // avatar/flag before the text
  imageWidth?: number;           // default 28
  required?: boolean | ((row: any) => boolean); // with validateRequired: flags rows where it's empty (function = conditional)
  missingMessage?: string;       // text in the empty cell (default "Falta <header>")
  missingSeverity?: 'error' | 'warning'; // mandatory (red) or informative (amber); default: table's missingAsError
  isMissing?: (row: any) => boolean; // custom rule (default: null/undefined/blank/[])
  format?: (row: any) => string;
  tagValue?: (row: any) => string;
  tagSeverity?: (row: any) => 'success' | 'danger' | 'warn' | 'info' | undefined;
  tagStyle?: (row: any) => { [key: string]: string } | undefined;
}

interface TableAction {
  label: string;
  icon: string;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

interface RowAction {
  label: string | ((data: any) => string);
  icon: string | ((data: any) => string);
  onClick: (rowData: any) => void;
  class?: string | ((data: any) => string);
  isVisible?: (rowData: any) => boolean;
  isDisabled?: (rowData: any) => boolean;
}

interface BulkAction {
  label: string;
  icon?: string;
  onClick: (selectedRows: any[]) => void;
  class?: string;
  isVisible?: (selectedRows: any[]) => boolean;
  isDisabled?: (selectedRows: any[]) => boolean;
}

interface PageChangeEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

type FilterMatchMode =
  | 'startsWith' | 'contains' | 'notContains' | 'endsWith' | 'equals' | 'notEquals' // text
  | 'lt' | 'lte' | 'gt' | 'gte'                                                     // numeric
  | 'dateIs' | 'dateIsNot' | 'dateBefore' | 'dateAfter'                             // date
  | 'in' | 'between';                                                               // multiselect / range

interface ColumnFilterState {
  operator: 'and' | 'or';
  rules: { matchMode: FilterMatchMode; value: any }[];
}

interface FilterChangeEvent {
  filters: { [key: string]: any };                  // first active rule value per column
  filterMeta: { [key: string]: ColumnFilterState }; // full state per column
}
```

| Input                | Type                                 | Default        |
| -------------------- | ------------------------------------ | -------------- |
| `data`               | `any[]`                              | `[]`           |
| `columns`            | `Column[]`                           | `[]`           |
| `rowsPerPage`        | `number`                             | `10`           |
| `rowsPerPageOptions` | `number[]`                           | `[10, 25, 50]` |
| `loading`            | `boolean`                            | `false`        |
| `showActionRow`      | `boolean`                            | `true`         |
| `headerActions`      | `TableAction[]`                      | `[]`           |
| `rowActions`         | `RowAction[]`                        | `[]`           |
| `hasShadow`          | `boolean`                            | `true`         |
| `defaultSortField`   | `string`                             | `''`           |
| `defaultSortOrder`   | `number`                             | `1`            |
| `showSearch`         | `boolean`                            | `true`         |
| `searchPlaceholder`  | `string`                             | `''`           |
| `globalFilterFields` | `string[]` (dot paths)               | `[]` (all primitive values) |
| `showGridlines`      | `boolean`                            | `false`        |
| `validateRequired`   | `boolean`                            | `false`        |
| `missingAsError`     | `boolean` (with `validateRequired`)  | `true`         |
| `resizableColumns`   | `boolean` (only with `showGridlines`) | `true`        |
| `columnWidths`       | `Record<string, number>` (two-way `[(columnWidths)]`) | `{}` |
| `stateKey`           | `string` (persists column widths)    | `''`           |
| `stateStorage`       | `'local' \| 'session'`               | `'local'`      |
| `rowHover`           | `boolean`                            | `true`         |
| `showClearButton`    | `boolean`                            | `false`        |
| `showPageReport`     | `boolean`                            | `true`         |
| `showRowsPerPage`    | `boolean`                            | `true`         |
| `emptyMessage`       | `string`                             | `''`           |
| `serverSide`         | `boolean`                            | `false`        |
| `totalRecords`       | `number`                             | `0`            |
| `filters`            | `{ label: string; value: string }[]` | `[]`           |
| `activeFilter`       | `string`                             | `''`           |
| `customTemplates`    | `{ [key: string]: any }`             | `{}`           |
| `selectable`         | `boolean`                            | `false`        |
| `dataKey`            | `string`                             | `'id'`         |
| `isRowSelectable`    | `(row: any) => boolean`              | `undefined`    |
| `bulkActions`        | `BulkAction[]`                       | `[]`           |
| `selection`          | `any[]` (two-way `[(selection)]`)    | `[]`           |

| Output            | Type                |
| ----------------- | ------------------- |
| `pageChange`      | `PageChangeEvent`   |
| `filterChange`    | `FilterChangeEvent` |
| `searchChange`    | `string`            |
| `filterClick`     | `string`            |
| `refresh`         | `void`              |
| `columnResize`    | `{ field: string; width: number \| null }` |
| `selectionChange` | `any[]`             |

**Row selection.** With `[selectable]="true"` a leading checkbox column is rendered. The header checkbox selects/deselects the rows of the current page (indeterminate when partially selected); selection persists across pages and is keyed by `dataKey`. While rows are selected, `bulkActions` appear in the header and receive the selected rows. In client mode, rows removed from `data` are dropped from the selection automatically (not while `loading` is true, nor while `data` is still empty before the first load); in server mode, reset it via `[(selection)]` or `clearSelection()`. The selection is independent of the global search and column filters: rows hidden by a filter stay selected and are passed to `bulkActions` too.

```html
<shk-table [data]="users()" [columns]="columns" [selectable]="true"
  [bulkActions]="bulkActions" [(selection)]="selectedUsers" />
```

i18n keys used: `table.selected` (`{{count}}`), `table.selectAll`, `table.selectRow` (`{{index}}`), `table.clearSelection`.

**Column filters.** Each filterable column shows a filter button that opens a menu:

- `text` / `exact` / `numeric` / `date`: match mode selector, up to `maxConstraints` rules combined with *Match All* / *Match Any*, **Add Rule** / **Remove Rule**, and **Clear** / **Apply** buttons. Changes apply on *Apply* or Enter. Text matching ignores case and accents; the default text match mode is `contains` (`equals` for `exact`).
- `select` / `multiselect`: option list (with optional `image`), applied immediately.
- `boolean`: tri-state checkbox (any → yes → no), applied immediately.
- `range`: two-thumb slider between `filterMin` and `filterMax`, applied on release.

**Missing data validation.** Opt-in with `[validateRequired]="true"` and mark the mandatory columns with `required: true` (or a per-row condition). Each row is checked field by field: the empty cell shows "Falta <header>" (or `missingMessage`) and the whole row is highlighted — red when a field with severity `'error'` is missing, amber when only `'warning'` fields are missing (error wins). Empty means `null`, `undefined`, blank text or empty array; `0` and `false` are valid. Use `isMissing: (row) => boolean` for custom rules.

```typescript
cols: Column[] = [
  { field: 'name', header: 'Nombre', required: true },
  { field: 'email', header: 'Email', required: true, missingMessage: 'Sin correo' },
  // conditional: mandatory only when the row/payload meets the condition
  { field: 'rfc', header: 'RFC', required: (row) => row.tipo === 'empresa' },
];
```

`required` can be a function evaluated per row (and per payload in `validateRow`): when it returns `false` the field is optional for that row; when `true`, it's checked like a regular required field.
```html
<shk-table [data]="users" [columns]="cols" [validateRequired]="true" />
```

Each column sets the severity of its missing value with `missingSeverity`: `'error'` (red, mandatory) or `'warning'` (amber, informative), so mandatory and informative fields can live in the same `columns` array. Columns without it use the table's `missingAsError` (errors by default; `false` = warnings).

```typescript
cols: Column[] = [
  { field: 'email', header: 'Email', required: true },                                // error
  { field: 'phone', header: 'Teléfono', required: true, missingSeverity: 'warning' }, // informative
];
```

**Validating a modal payload.** `validateRow(obj)` returns the `required` columns the object is missing (`[{ field, header, severity }]`, empty when complete); it works even with `validateRequired` off. Combined with the modal's optional `onAccept`, the data coming from a form can be added and flagged:

```typescript
table = viewChild.required(TableComponent);

this.modalSrv.open({
  title: 'Nuevo usuario',
  component: NewUserFormComponent, // submitSuccess.emit(this.form.getRawValue())
  onAccept: (payload) => {
    const missing = this.table().validateRow(payload);
    this.users.update((u) => [...u, payload]); // the row is flagged by validateRequired
    if (missing.length) this.notify('Faltan: ' + missing.map((m) => m.header).join(', '));
  },
});
```

i18n: `table.missing.cell` (Spanish fallback).

**Resizable columns.** With `[showGridlines]="true"` each header has a handle on its right border: drag it to widen/narrow the column (minimum 60px; the table scrolls horizontally when it no longer fits), use the arrow keys on it (Shift = 50px steps), or double click it to go back to the automatic width. Disable it with `[resizableColumns]="false"`. Every change emits `columnResize`. The row actions column can be resized too (its width is stored under the `actions` key); its automatic width fits the most actions visible in a row of the current page (honouring each action's `isVisible`), not every action defined.

To keep the widths, either give the table a `stateKey` (saved in `localStorage` under `<stateKey>:columnWidths`, or `sessionStorage` with `stateStorage="session"`, and restored on load), or bind `[(columnWidths)]` to save them yourself (e.g. in the user's preferences). With both, the stored widths win on load. `resetColumnWidths()` resets every column (and clears the stored state).

```html
<shk-table [data]="customers" [columns]="columns" [showGridlines]="true" stateKey="customers" />

<!-- or handle the persistence yourself -->
<shk-table [data]="customers" [columns]="columns" [showGridlines]="true"
  [(columnWidths)]="widths" (columnResize)="savePreferences()" />
```

With `[showClearButton]="true"`, a **Clear** button next to the search resets the search, every column filter, the sort and the page. In server mode, `filterChange` carries both the simple `filters` map and the full `filterMeta`.

```typescript
columns: Column[] = [
  { field: 'name', header: 'Name', filter: true, filterPlaceholder: 'Search by name' },
  { field: 'agent', header: 'Agent', filter: true, filterType: 'multiselect', filterMenuTitle: 'Agent Picker',
    filterOptions: agents.map((a) => ({ label: a.name, value: a.name, image: a.avatar })), image: (r) => r.avatar },
  { field: 'date', header: 'Date', filter: true, filterType: 'date', template: 'date' },
  { field: 'balance', header: 'Balance', filter: true, filterType: 'numeric', template: 'currency', currency: 'USD' },
  { field: 'status', header: 'Status', filter: true, filterType: 'select', filterOptions: statuses, template: 'tag' },
  { field: 'activity', header: 'Activity', filter: true, filterType: 'range', template: 'progress' },
  { field: 'verified', header: 'Verified', filter: true, filterType: 'boolean', template: 'boolean' },
];
```

```html
<shk-table [data]="customers" [columns]="columns" [showGridlines]="true"
  [globalFilterFields]="['name', 'country.name', 'agent', 'status']" searchPlaceholder="Search keyword" />
```

Filter i18n keys (built-in Spanish fallbacks when missing): `table.clear`, `table.clearFilters`, `table.resizeColumn`, `table.filter.{matchAll, matchAny, addRule, removeRule, apply, clear, any, selectedCount, yes, no}`, `table.filter.matchModes.<mode>`, `table.{firstPage, prevPage, nextPage, lastPage}`.

---

### Modal (`shk-modal`)

Dynamic modal that loads components via `ModalService`. Supports forms, fullscreen expansion, and accept/cancel buttons.

```html
<shk-modal />
```

```typescript
interface ModalConfig {
  title: string;
  component: Type<any>;
  data?: Record<string, any>;
  width?: string;
  showButtons?: boolean;
  showExpandButton?: boolean;
  acceptLabel?: string;
  cancelLabel?: string;
  onClose?: () => void;
  onAccept?: (payload: any) => void; // optional: receives the form payload on accept
}
```

The injected component **must** expose:

- `form?: FormGroup` (optional, for validation)
- `onSubmit()` → calls `submitSuccess` or `submitError`
- `submitSuccess?: EventEmitter<void | any>` (optional; the emitted value is passed to `onAccept`, otherwise `form.getRawValue()` is used)
- `submitError?: EventEmitter<void>` (optional)
- `handleCancel?: () => void` (optional)

```typescript
constructor(private modalSrv: ModalService) {}

openModal() {
  this.modalSrv.open({
    title: 'Edit user',
    component: EditUserComponent,
    data: { userId: 123 },
    width: '600px',
    showButtons: true,
    showExpandButton: true,
  });
}

closeModal() {
  this.modalSrv.close();
}
```

**Service methods:**

| Method                      | Description                        |
| --------------------------- | ---------------------------------- |
| `open(config: ModalConfig)` | Opens a new modal                  |
| `close()`                   | Closes the current modal           |
| `accept()`                  | Closes the modal (alias for close) |
| `clear()`                   | Closes all modals                  |

---

### Notification (`shk-notification`)

Toast notification system with configurable positions and optional progress bar.

```html
<shk-notification position="right-top" />
```

```typescript
interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  progress?: number;
  showProgress?: boolean;
}
```

```typescript
constructor(private notifSrv: NotificationService) {}

showNotif() {
  const id = this.notifSrv.addNotification(
    'Operation successful',
    'success',
    false,  // showProgress
    3000    // duration (ms)
  );
}

updateProgress(id: string, progress: number) {
  this.notifSrv.updateProgress(id, progress);
}
```

| Input      | Type                                        | Default        |
| ---------- | ------------------------------------------- | -------------- |
| `position` | `'center-top' \| 'right-top' \| 'left-top'` | `'center-top'` |

**Service methods:**

| Method                                                  | Description               |
| ------------------------------------------------------- | ------------------------- |
| `addNotification(msg, type?, showProgress?, duration?)` | Adds a notification       |
| `updateProgress(id, progress)`                          | Updates the progress bar  |
| `removeNotification(notification)`                      | Removes a notification    |
| `removeNotificationById(id)`                            | Removes by ID             |
| `clearAll()`                                            | Removes all notifications |

---

### ConfirmDialog (`shk-confirm-dialog`)

Programmatic confirmation dialog. Used via `ConfirmDialogService` which dynamically creates it.

```html
<!-- No need to add it to the template -->
```

```typescript
interface ConfirmConfig {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loadingText?: string;
  type?: 'danger' | 'info' | 'warning';
  showCancel?: boolean;
  loading?: boolean;
}
```

```typescript
constructor(private confirmSrv: ConfirmDialogService) {}

async deleteItem() {
  const confirmed = await this.confirmSrv.confirm({
    title: 'Delete user',
    message: 'Are you sure you want to delete this user?',
    confirmLabel: 'Delete',
    type: 'danger',
  });

  if (confirmed) {
    // proceed with deletion
  }
}
```

| Input          | Type                              | Default                               |
| -------------- | --------------------------------- | ------------------------------------- |
| `title`        | `string`                          | `'Confirm action'`                    |
| `message`      | `string`                          | `'Are you sure you want to proceed?'` |
| `confirmLabel` | `string`                          | `'Confirm'`                           |
| `cancelLabel`  | `string`                          | `'Cancel'`                            |
| `loadingText`  | `string`                          | `'Processing…'`                       |
| `type`         | `'danger' \| 'info' \| 'warning'` | `'danger'`                            |
| `loading`      | `boolean`                         | `false`                               |
| `showCancel`   | `boolean`                         | `true`                                |

| Output   | Type   |
| -------- | ------ |
| `closed` | `void` |

---

### Chart (`shk-chart`)

Chart.js wrapper supporting the main chart types.

```html
<shk-chart [type]="'bar'" [data]="chartData" [options]="chartOptions" />
```

```typescript
import { COLOR_PALETTE, readThemeColors } from 'shirkasoft-ui-components';

const colors = readThemeColors(); // current theme colors
```

| Input     | Type                                                    | Default            |
| --------- | ------------------------------------------------------- | ------------------ |
| `type`    | `'line' \| 'bar' \| 'pie' \| 'doughnut' \| 'polarArea'` | `'bar'`            |
| `data`    | `any`                                                   | `{ datasets: [] }` |
| `options` | `any`                                                   | `{}`               |

**Exported utils:**

| Export              | Description                                    |
| ------------------- | ---------------------------------------------- |
| `COLOR_PALETTE`     | Predefined color array (bg + border)           |
| `readThemeColors()` | Reads current theme colors (`--shk-surface-*`) |

---

### Tooltip (`shk-tooltip`)

Tooltip with two modes: `hover` (CSS positioning) and `fixed` (JS-calculated positioning).

```html
<shk-tooltip [text]="'Additional info'" [position]="'bottom'" [mode]="'hover'">
  <button>Hover me</button>
</shk-tooltip>
```

| Input      | Type                           | Default    |
| ---------- | ------------------------------ | ---------- |
| `text`     | `string`                       | `''`       |
| `position` | `'top' \| 'bottom' \| 'right'` | `'bottom'` |
| `mode`     | `'hover' \| 'fixed'`           | `'hover'`  |
| `offset`   | `number`                       | `8`        |

---

### Sidebar (`shk-sidebar`)

Brand/logo header, round collapse toggle with tooltip, expandable groups with nested children, standalone items, Lucide icons, badges, separators, disabled items, active-item highlighting (`primary`-600 with white text), projected `header`/`content`/`footer` slots, tooltips on collapsed items, and a responsive off-canvas mode below 1024px. Uses the same theme tokens (`--shk-*`) as the rest of the library.

```html
<shk-sidebar
  [items]="items"
  [(collapsed)]="collapsed"
  [activeItemId]="activeId"
  title="WS Admin"
  subtitle="Panel de control"
  logo="/logo.svg"
  [defaultExpanded]="['products']"
  (itemClick)="onItemClick($event)"
>
  <div sidebarFooter>
    <button (click)="logout()">Cerrar sesión</button>
  </div>
</shk-sidebar>
```

```typescript
interface SidebarItem {
  id: string;
  label: string;
  icon?: string; // Lucide icon name
  badge?: string | number;
  disabled?: boolean;
  separator?: boolean; // renders a divider before the item
  route?: string; // navigation target (optional)
  roles?: string[]; // when `userRole` is set, items are filtered
  children?: SidebarItem[]; // renders an expandable group with nested items
}

interface SidebarGroup {
  id?: string;
  label?: string;
  items: SidebarItem[];
}
```

| Input             | Type                        | Default                                       |
| ----------------- | --------------------------- | --------------------------------------------- |
| `items`           | `SidebarItem[]`             | `[]`                                          |
| `groups`          | `SidebarGroup[]`            | `[]` (when set, overrides `items`)            |
| `title`           | `string`                    | `''`                                          |
| `subtitle`        | `string`                    | `''`                                          |
| `logo`            | `string`                    | `''` (image URL shown in the brand header)    |
| `collapsed`       | `model<boolean>`            | `false`                                       |
| `mobileOpen`      | `model<boolean>`            | `false` (off-canvas state on mobile)          |
| `collapsible`     | `boolean`                   | `true`                                        |
| `showToggle`      | `boolean`                   | `true`                                        |
| `responsive`      | `boolean`                   | `true` (off-canvas below 1024px)              |
| `fixed`           | `boolean`                   | `false` (uses `position: fixed` + `h-screen`) |
| `hasShadow`       | `boolean`                   | `true`                                        |
| `expandedWidth`   | `string`                    | `'16rem'`                                     |
| `collapsedWidth`  | `string`                    | `'5rem'`                                      |
| `activeItemId`    | `string`                    | `''`                                          |
| `userRole`        | `string`                    | `''` (filters items by `roles`)               |
| `defaultExpanded` | `string[]`                  | `[]` (groups expanded on init)                |
| `labelPipe`       | `(label: string) => string` | identity (e.g. pass a Transloco translate fn) |
| `expandTooltip`   | `string`                    | `'Expandir'`                                  |
| `collapseTooltip` | `string`                    | `'Colapsar'`                                  |

| Output      | Type          |
| ----------- | ------------- |
| `itemClick` | `SidebarItem` |
| `toggle`    | `boolean`     |

**Projected slots:**

| Slot             | Description                                         |
| ---------------- | --------------------------------------------------- |
| `sidebarHeader`  | Brand/logo area (rendered before the title)         |
| `sidebarContent` | Custom content between the header and the nav       |
| `sidebarFooter`  | Footer area (e.g. logout button); hidden when empty |

> Icons are resolved by name via a Lucide map with a `Menu` fallback. Use `[fixed]="true"` for a full-screen sidebar (as in ws-admin) or leave it embedded in a container for previews.

### Rail Sidebar (`shk-rail-sidebar`)

Sidebar estilo rail + nav, una columna vertical de iconos (una por sección) y un panel con el menú de la sección activa, con subgrupos expandibles, toggle de idioma, botón de logout y colapso.

```html
<shk-rail-sidebar
  [sections]="sections"
  [activeUrl]="router.url"
  [(activeSectionKey)]="activeSectionKey"
  [(collapsed)]="collapsed"
  [activeLang]="transloco.getActiveLang()"
  appName="WAC Bookings"
  logo="/logo.png"
  (sectionSelected)="onSectionSelected($event)"
  (itemClick)="onItemClick($event)"
  (setLang)="onSetLanguage($event)"
  (logoutRequested)="requestLogout()"
/>
```

```ts
interface RailSidebarSection {
  key: string;
  label: string;
  icon?: string; // nombre del icono Lucide
  routerLink?: string; // ruta de la sección (selección automática por URL)
  matchPrefixes?: string[]; // prefijos de URL que activan la sección
  items?: RailSidebarItem[]; // menú del panel cuando la sección está activa
}

interface RailSidebarItem {
  id: string;
  label: string;
  icon?: string;
  routerLink?: string;
  children?: RailSidebarItem[]; // subgrupo expandible
  roles?: string[]; // filtro por rol (userRole)
  badge?: string | number;
  disabled?: boolean;
  separator?: boolean;
}
```

| Input              | Type                   | Default                                                   |
| ------------------ | ---------------------- | --------------------------------------------------------- |
| `sections`         | `RailSidebarSection[]` | `[]`                                                      |
| `activeUrl`        | `string`               | `''` — activa la sección por `matchPrefixes`/`routerLink` |
| `activeSectionKey` | `string` (model)       | `''`                                                      |
| `collapsed`        | `boolean` (model)      | `false`                                                   |
| `activeLang`       | `string`               | `'es'`                                                    |
| `langs`            | `string[]`             | `['es', 'en']` — idiomas al togglear                      |
| `logo`             | `string`               | `''` — imagen del workspace                               |
| `appName`          | `string`               | `''` — título del panel                                   |
| `userRole`         | `string`               | `''` — filtra `items.roles`                               |
| `labelPipe`        | `(label) => string`    | identidad (para transloco)                                |
| `railWidth`        | `string`               | `'4.5rem'`                                                |
| `expandedWidth`    | `string`               | `'16.5rem'`                                               |
| `responsive`       | `boolean`              | `true` — hamburguesa + drawer debajo de `mobileBreakpoint` |
| `mobileBreakpoint` | `number`               | `1024` (px de ancho de ventana)                           |
| `mobileOpen`       | `boolean` (model)      | `false` — drawer abierto en móvil                         |
| `showMobileToggle` | `boolean`              | `true` — botón hamburguesa propio                         |
| `openMenuLabel`    | `string`               | `'Abrir menú'`                                            |
| `closeMenuLabel`   | `string`               | `'Cerrar menú'`                                           |

| Output            | Type                   |
| ----------------- | ---------------------- |
| `sectionSelected` | `{ key, routerLink? }` |
| `itemClick`       | `RailSidebarItem`      |
| `setLang`         | `string`               |
| `logoutRequested` | `void`                 |
| `toggleSidebar`   | `void`                 |
| `workspaceClick`  | `void`                 |

**Móvil.** Con una ventana más angosta que `mobileBreakpoint`, el sidebar no ocupa ancho: muestra un botón hamburguesa (arriba a la izquierda) y el menú completo (rail + panel) se abre como drawer sobre el contenido. Se cierra tocando el fondo, con Escape, con la X del panel o al elegir una opción; mientras está abierto la página no hace scroll. Si tu app ya tiene una barra superior, usa `[showMobileToggle]="false"` y abre/cierra con `[(mobileOpen)]`:

```html
<button class="lg:hidden" (click)="menuOpen.set(true)">☰</button>
<shk-rail-sidebar [sections]="sections" [showMobileToggle]="false" [(mobileOpen)]="menuOpen" />
```

---

### Skeleton (`shk-skeleton`)

Placeholder block shown while content is loading. Rectangular or circular, with `wave`, `pulse` or no animation.

```html
<shk-skeleton height="1.5rem" width="60%" />
<shk-skeleton shape="circle" size="5rem" />
<shk-skeleton width="16rem" height="5rem" borderRadius="12px" animation="pulse" />
```

| Input          | Type                          | Default      |
| -------------- | ----------------------------- | ------------ |
| `shape`        | `'rectangle' \| 'circle'`     | `'rectangle'`|
| `size`         | `string`                      | `''` (circle)|
| `width`        | `string`                      | `'100%'`     |
| `height`       | `string`                      | `'1rem'`     |
| `borderRadius` | `string`                      | `'0.25rem'`  |
| `animation`    | `'wave' \| 'pulse' \| 'none'` | `'wave'`     |
| `style`        | `object`                      | `{}`         |
| `styleClass`   | `string`                      | `''`         |

---

### Tag (`shk-tag`)

Small label used to highlight a value, status or category.

```html
<shk-tag value="Activo" severity="success" [rounded]="true" />
<shk-tag value="Precio" severity="contrast" icon="dollar-sign" />
```

```typescript
type TagSeverity = 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'contrast';
```

| Input        | Type           | Default       |
| ------------ | -------------- | ------------- |
| `value`      | `string \| number` | `''`       |
| `severity`   | `TagSeverity`  | `'secondary'` |
| `rounded`    | `boolean`      | `false`       |
| `icon`       | `string`       | `''` (lucide) |
| `style`      | `object`       | `{}`          |
| `styleClass` | `string`       | `''`          |

---

### Button (`shk-button`)

Generic button with severity variants, lucide icons, sizes and a loading state. Icons are resolved by name from a built-in lucide registry (`plus`, `pencil`, `trash-2`, `search`, `arrow-right`, …).

```html
<shk-button label="Añadir" icon="plus" (onClick)="create()" />
<shk-button label="Eliminar" severity="danger" [outlined]="true" />
<shk-button [label]="loading() ? 'Cargando…' : 'Guardar'" [loading]="loading()" />
<shk-button icon="search" severity="secondary" [rounded]="true" ariaLabel="Buscar" />
```

```typescript
type ButtonSeverity = 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'help' | 'contrast';
type ButtonSize = 'small' | 'large';
type ButtonIconPosition = 'left' | 'right' | 'top' | 'bottom';
```

| Input         | Type               | Default      |
| ------------- | ------------------ | ------------ |
| `label`       | `string`           | `''`         |
| `icon`        | `string`           | `''` (lucide)|
| `iconPos`     | `ButtonIconPosition`| `'left'`     |
| `severity`    | `ButtonSeverity`   | `'primary'`  |
| `outlined`    | `boolean`          | `false`      |
| `text`        | `boolean`          | `false`      |
| `raised`      | `boolean`          | `false`      |
| `rounded`     | `boolean`          | `false`      |
| `size`        | `ButtonSize`       | `undefined`  |
| `disabled`    | `boolean`          | `false`      |
| `loading`     | `boolean`          | `false`      |
| `loadingIcon` | `string`           | `'refresh'`  |
| `loadingText` | `string`           | `''`         |
| `type`        | `'button' \| 'submit' \| 'reset'` | `'button'` |
| `ariaLabel`   | `string`           | `''`         |
| `title`       | `string`           | `''`         |
| `style`       | `object`           | `{}`         |
| `styleClass`  | `string`           | `''`         |

| Output   | Type         |
| -------- | ------------ |
| `onClick`| `MouseEvent` |

---

### Knob (`shk-knob`)

SVG radial knob with pointer drag and keyboard (arrow keys) support. Implements `ControlValueAccessor` (reactive forms / `[(ngModel)]`), and also offers `[(value)]`.

```html
<shk-knob [formControl]="scoreCtrl" [min]="0" [max]="10" [step]="0.5" [size]="120" />
<shk-knob [(value)]="value" valueColor="#3b82f6" rangeColor="#e2e8f0" />
```

| Input         | Type      | Default                          |
| ------------- | --------- | -------------------------------- |
| `value`       | `model<number>` | `0`                        |
| `min`         | `number`  | `0`                              |
| `max`         | `number`  | `100`                            |
| `step`        | `number`  | `1`                              |
| `size`        | `number`  | `100` (px)                       |
| `strokeWidth` | `number`  | `14`                             |
| `valueColor`  | `string`  | `var(--shk-primary-600)`         |
| `rangeColor`  | `string`  | `var(--shk-surface-200)`         |
| `showValue`   | `boolean` | `true`                           |
| `disabled`    | `boolean` | `false`                          |
| `readonly`    | `boolean` | `false`                          |
| `ariaLabel`   | `string`  | `''`                             |

| Output   | Type     |
| -------- | -------- |
| `change` | `number` |
| `end`    | `number` |

---

### Loading (`shk-loading-*`)

A set of reusable loading indicators: spinner, indeterminate/determinate bar, dots and overlay.

```html
<shk-loading-spinner [size]="'2.5rem'" [thickness]="4" label="Cargando…" />
<shk-loading-bar [indeterminate]="true" height="0.5rem" />
<shk-loading-bar [indeterminate]="false" [progress]="progress()" />
<shk-loading-dots [count]="5" label="Enviando…" />
<shk-loading-overlay [visible]="loading" message="Cargando datos…" [backdrop]="'light'">
  <!-- content to cover -->
</shk-loading-overlay>
```

**`shk-loading-spinner`**

| Input      | Type     | Default |
| ---------- | -------- | ------- |
| `size`     | `string` | `'2rem'`|
| `thickness`| `number` | `3`     |
| `color`    | `string` | primary token |
| `label`    | `string` | `''`    |

**`shk-loading-bar`**

| Input          | Type      | Default      |
| -------------- | --------- | ------------ |
| `height`       | `string`  | `'0.25rem'`  |
| `indeterminate`| `boolean` | `true`       |
| `progress`     | `number`  | `0` (0-100)  |
| `color`        | `string`  | primary token|
| `rounded`      | `boolean` | `true`       |

**`shk-loading-dots`**

| Input   | Type     | Default      |
| ------- | -------- | ------------ |
| `size`  | `string` | `'0.5rem'`   |
| `color` | `string` | primary token|
| `count` | `number` | `3`          |
| `label` | `string` | `''`         |

**`shk-loading-overlay`**

| Input        | Type                               | Default        |
| ------------ | ---------------------------------- | -------------- |
| `visible`    | `boolean`                          | `false`        |
| `message`    | `string`                           | `''`           |
| `spinnerSize`| `string`                           | `'2.5rem'`     |
| `color`      | `string`                           | primary token  |
| `backdrop`   | `'transparent' \| 'light' \| 'dark'` | `'transparent'` |

---

### Tabs (`shk-tabs`)

Tabbed content with a PrimeNG-like nested API. Values can be numbers or strings; the active value is two-way bindable.

```html
<shk-tabs [value]="activeTab()" (valueChange)="onTabChange($event)" [scrollable]="true">
  <shk-tablist [scrollable]="true">
    <shk-tab [value]="0">General</shk-tab>
    <shk-tab [value]="1">Detalle</shk-tab>
    <shk-tab [value]="2" [disabled]="true">Bloqueado</shk-tab>
  </shk-tablist>
  <shk-tabpanels>
    <shk-tabpanel [value]="0">Contenido General</shk-tabpanel>
    <shk-tabpanel [value]="1">Contenido Detalle</shk-tabpanel>
  </shk-tabpanels>
</shk-tabs>
```

| Selector      | Inputs                   | Outputs         |
| ------------- | ------------------------ | --------------- |
| `shk-tabs`    | `value` (model), `scrollable` | `valueChange` |
| `shk-tablist` | `scrollable`, `styleClass` | —              |
| `shk-tab`     | `value`, `disabled`, `styleClass` | —        |
| `shk-tabpanels`| —                       | —              |
| `shk-tabpanel`| `value`                  | —              |

> Panels are rendered lazily: only the active panel exists in the DOM.

---

## Development

```bash
# Build the library
pnpm build

# Serve the showcase (demo app)
pnpm serve

# Build the showcase
pnpm build:showcase

# Watch for library changes
pnpm watch
```

### Versioning

```bash
pnpm version:patch   # 1.0.23 → 1.0.24 (creates commit + tag locally)
pnpm version:minor   # 1.0.23 → 1.1.0
pnpm version:major   # 1.0.23 → 2.0.0
```

### Push code (without publishing)

```bash
git push origin main
```

### Push code + publish to npm

```bash
git push origin main --tags
```

---

## Publishing

### CI/CD via GitHub Actions

| Workflow            | Trigger                                       | Description                                                               |
| ------------------- | --------------------------------------------- | ------------------------------------------------------------------------- |
| **Publish to npm**  | Manual (`workflow_dispatch`) or push `v*` tag | Builds library, publishes to npm, builds showcase, deploys to public repo |
| **Deploy Showcase** | Push to `main`/`master` or manual             | Builds library + showcase, deploys to GitHub Pages public repo            |

### Manual publish (without GitHub Actions)

```bash
bash scripts/publish-lib.sh
```

---

## License

MIT © Shirkasoft
