# Shirkasoft UI Components

<p align="center">
  Creado por <a href="https://shirkasoft.com" target="_blank"><strong>Shirkasoft</strong></a>
</p>

Librería de componentes UI para Angular 21+ con **Tailwind CSS**, **standalone components**, señales (Angular signals) y soporte de **tema claro/oscuro** mediante CSS custom properties.

## Instalación

```bash
pnpm add shirkasoft-ui-components
# o
npm install shirkasoft-ui-components
```

### Dependencias pares

| Paquete | Versión mínima |
|---|---|
| @angular/common | ^21.2.0 |
| @angular/core | ^21.2.0 |
| @angular/forms | ^21.2.0 |
| rxjs | ^7.8.0 |
| @jsverse/transloco | >= 8.0.0 |
| @lucide/angular | ^1.17.0 |
| chart.js | ^4.4.0 |

## Configuración del tema

Importar el tema en `styles.css` global:

```css
@import '@shirkasoft/ui-components/theme.css';
```

El tema se basa en variables CSS `--shk-*`. Para personalizar colores, sobrescribí las variables en `:root` (modo claro) y `.dark` (modo oscuro):

```css
:root {
  --shk-primary-500: #3b82f6;
  --shk-primary-600: #2563eb;
  /* ... */
}
```

### Dark mode

Agregá la clase `dark` al elemento `<html>` para activar el modo oscuro.

```typescript
document.documentElement.classList.toggle('dark');
```

---

## Componentes

| # | Componente | Selector | ControlValueAccessor | Servicio asociado |
|---|---|---|---|---|
| 1 | TextField | `shk-text-field` | ✅ | — |
| 2 | Toggle | `shk-toggle` | ✅ | — |
| 3 | Select | `shk-select` | ✅ | — |
| 4 | DatePicker | `shk-date-picker` | ✅ | — |
| 5 | PriceInput | `shk-price-input` | — | — |
| 6 | FileUpload | `shk-file-upload` | — | — |
| 7 | Table | `shk-table` | — | — |
| 8 | Modal | `shk-modal` | — | `ModalService` |
| 9 | Notification | `shk-notification` | — | `NotificationService` |
| 10 | ConfirmDialog | `shk-confirm-dialog` | — | `ConfirmDialogService` |
| 11 | Chart | `shk-chart` | — | — |
| 12 | Tooltip | `shk-tooltip` | — | — |

---

### TextField (`shk-text-field`)

Campo de texto con soporte para input, textarea, password, búsqueda, formato de tarjeta de crédito, y validación de errores. Implementa `ControlValueAccessor`.

```html
<shk-text-field
  [label]="'Nombre'"
  [control]="myControl"
  [type]="'text'"
  [placeholder]="'Ingresá tu nombre'"
  [disabled]="false"
  [errorMessages]="{ required: 'Campo obligatorio' }"
  [isTextArea]="false"
  [searchMode]="false"
  (searchButtonClick)="onSearch()"
/>
```

| Input | Tipo | Default |
|---|---|---|
| `id` | `string` | `''` |
| `label` | `string` | `''` |
| `type` | `string` | `'text'` |
| `placeholder` | `string` | `''` |
| `disabled` | `boolean` | `false` |
| `control` | `FormControl` | `undefined` |
| `formGroup` | `FormGroup` | `undefined` |
| `errorMessage` | `string` | `''` |
| `errorMessages` | `{ [key: string]: string }` | `{}` |
| `isTextArea` | `boolean` | `false` |
| `textAreaHeight` | `string` | `'h-28'` |
| `searchMode` | `boolean` | `false` |
| `searchButtonClick` | `output<void>` | — |
| `numbersOnly` | `boolean` | `false` |
| `allowDecimals` | `boolean` | `false` |
| `maxLength` | `number` | `undefined` |
| `formatCard` | `boolean` | `false` |
| `preventNegative` | `boolean` | `false` |
| `displayValue` | `string` | `''` |
| `autocomplete` | `string` | `'new-password'` |

> También expone `inputElement` y `textareaElement` como `viewChild`.

---

### Toggle (`shk-toggle`)

Switch o checkbox. Implementa `ControlValueAccessor`.

```html
<shk-toggle
  [label]="'Activar notificaciones'"
  [mode]="'toggle'"
  [(checked)]="isChecked"
  (checkedChange)="onChange($event)"
/>
```

| Input | Tipo | Default |
|---|---|---|
| `label` | `string` | `''` |
| `mode` | `'toggle' \| 'checkbox'` | `'toggle'` |
| `checked` | `boolean` | `undefined` |

| Output | Tipo |
|---|---|
| `checkedChange` | `boolean` |

---

### Select (`shk-select`)

Dropdown seleccionable con búsqueda, paginación, selección múltiple, opciones personalizadas y validación. Implementa `ControlValueAccessor`.

```html
<shk-select
  [options]="options"
  [label]="'País'"
  [control]="countryControl"
  [multiple]="false"
  [isSearchable]="true"
  [usePagination]="true"
  [itemsPerPage]="10"
  [allowCustomEntries]="false"
  [placeholder]="'Seleccionar...'"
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

| Input | Tipo | Default |
|---|---|---|
| `options` | `SelectOption[]` | `[]` |
| `label` | `string` | `undefined` |
| `placeholder` | `string` | `'Seleccionar...'` |
| `disabled` | `boolean` | `false` |
| `control` | `FormControl` | `undefined` |
| `formGroup` | `FormGroup` | `undefined` |
| `multiple` | `boolean` | `false` |
| `isSearchable` | `boolean` | `false` |
| `usePagination` | `boolean` | `false` |
| `itemsPerPage` | `number` | `10` |
| `allowCustomEntries` | `boolean` | `false` |
| `isLoading` | `boolean` | `false` |
| `isAllDataLoaded` | `boolean` | `false` |
| `preserveSearchOnLoad` | `boolean` | `false` |
| `dropdownUpward` | `boolean` | `false` |
| `showEmptyOption` | `boolean` | `true` |
| `emptyMessageKey` | `string` | `'common.no_records'` |
| `validCombinations` | `string[][]` | `undefined` |
| `errorMessages` | `{ [key: string]: string }` | `{ required: 'Este campo es requerido' }` |

| Output | Tipo |
|---|---|
| `selectionChange` | `any` |
| `search` | `string` |

---

### DatePicker (`shk-date-picker`)

Selector de fecha, mes o año. Implementa `ControlValueAccessor`. Soporta formatos `'date'`, `'month'`, `'year'`.

```html
<shk-date-picker
  [label]="'Fecha de inicio'"
  [control]="dateControl"
  [view]="'date'"
  [locale]="'es'"
  [minValue]="'2024-01-01'"
  [maxValue]="'2026-12-31'"
/>
```

| Input | Tipo | Default |
|---|---|---|
| `id` | `string` | `''` |
| `label` | `string` | `''` |
| `placeholder` | `string` | `''` |
| `view` | `'date' \| 'month' \| 'year'` | `'date'` |
| `control` | `FormControl` | `undefined` |
| `formGroup` | `FormGroup` | `undefined` |
| `disabled` | `boolean` | `false` |
| `errorMessage` | `string` | `''` |
| `errorMessages` | `{ [key: string]: string }` | `{}` |
| `minValue` | `string` | `''` |
| `maxValue` | `string` | `''` |
| `locale` | `string` | `'es'` |

**Valor devuelto** según el `view`:
- `'date'` → `'YYYY-MM-DD'`
- `'month'` → `'YYYY-MM'`
- `'year'` → `'YYYY'`

---

### PriceInput (`shk-price-input`

Input numérico con toggle entre modo monto (`$`) y porcentaje (`%`). Usa `model()` para doble vinculación.

```html
<shk-price-input
  [(value)]="price"
  [(isPercentage)]="isPercent"
  [label]="'Precio'"
  [min]="0"
  [max]="10000"
  [required]="true"
  [showError]="hasError"
  [errorMessage]="'Valor inválido'"
/>
```

| Input | Tipo | Default |
|---|---|---|
| `value` | `model<number>` | **required** |
| `isPercentage` | `model<boolean>` | `false` |
| `label` | `string` | `''` |
| `inputId` | `string` | `''` |
| `required` | `boolean` | `false` |
| `disabled` | `boolean` | `false` |
| `min` | `number` | `0` |
| `max` | `number` | `Infinity` |
| `showError` | `boolean` | `false` |
| `errorMessage` | `string` | `''` |

---

### FileUpload (`shk-file-upload`)

Subida de archivos con arrastrar y soltar, vista previa de imágenes, validación de tipo y tamaño.

```html
<shk-file-upload
  [label]="'Subí tu foto'"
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

| Input | Tipo | Default |
|---|---|---|
| `label` | `string` | `'Cargar archivo'` |
| `accept` | `string` | `'image/*'` |
| `maxFileSize` | `number` | `2 * 1024 * 1024` (2MB) |
| `maxFiles` | `number` | `0` (sin límite) |
| `multiple` | `boolean` | `false` |
| `fileUploadText` | `string` | `'Seleccionar archivo'` |
| `changeFilesText` | `string` | `'Cambiar archivos'` |
| `fileRecommendation` | `string` | `''` |

| Output | Tipo |
|---|---|
| `fileSelected` | `File[]` |
| `fileRemoved` | `void` |
| `fileError` | `FileUploadError` |
| `fileWarning` | `FileUploadError` |

---

### Table (`shk-table`)

Tabla de datos con ordenamiento, filtros por columna, búsqueda global, paginación, acciones por fila y acciones de cabecera. Soporta modo cliente y servidor.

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

interface PageChangeEvent {
  first: number;
  rows: number;
  page: number;
  pageCount: number;
}

interface FilterChangeEvent {
  filters: { [key: string]: any };
}
```

| Input | Tipo | Default |
|---|---|---|
| `data` | `any[]` | `[]` |
| `columns` | `Column[]` | `[]` |
| `rowsPerPage` | `number` | `10` |
| `rowsPerPageOptions` | `number[]` | `[10, 25, 50]` |
| `loading` | `boolean` | `false` |
| `showActionRow` | `boolean` | `true` |
| `headerActions` | `TableAction[]` | `[]` |
| `rowActions` | `RowAction[]` | `[]` |
| `hasShadow` | `boolean` | `true` |
| `defaultSortField` | `string` | `''` |
| `defaultSortOrder` | `number` | `1` |
| `showSearch` | `boolean` | `true` |
| `searchPlaceholder` | `string` | `''` |
| `emptyMessage` | `string` | `''` |
| `serverSide` | `boolean` | `false` |
| `totalRecords` | `number` | `0` |
| `filters` | `{ label: string; value: string }[]` | `[]` |
| `activeFilter` | `string` | `''` |
| `customTemplates` | `{ [key: string]: any }` | `{}` |

| Output | Tipo |
|---|---|
| `pageChange` | `PageChangeEvent` |
| `filterChange` | `FilterChangeEvent` |
| `searchChange` | `string` |
| `filterClick` | `string` |
| `refresh` | `void` |

---

### Modal (`shk-modal`)

Modal dinámico que carga componentes a partir de un `ModalService`. Soporta formularios, expansión a pantalla completa y botones de aceptar/cancelar.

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
}
```

El componente inyectado **debe** exponer:
- `form?: FormGroup` (opcional, para validación)
- `onSubmit()` → llama `submitSuccess` o `submitError`
- `submitSuccess?: EventEmitter<void>` (opcional)
- `submitError?: EventEmitter<void>` (opcional)
- `handleCancel?: () => void` (opcional)

```typescript
constructor(private modalSrv: ModalService) {}

openModal() {
  this.modalSrv.open({
    title: 'Editar usuario',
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

**Métodos del servicio:**

| Método | Descripción |
|---|---|
| `open(config: ModalConfig)` | Abre un nuevo modal |
| `close()` | Cierra el modal actual |
| `accept()` | Cierra el modal (alias de close) |
| `clear()` | Cierra todos los modales |

---

### Notification (`shk-notification`)

Sistema de notificaciones toast con posiciones configurables y barra de progreso opcional.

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
    'Operación exitosa',
    'success',
    false,  // showProgress
    3000    // duration (ms)
  );
}

updateProgress(id: string, progress: number) {
  this.notifSrv.updateProgress(id, progress);
}
```

| Input | Tipo | Default |
|---|---|---|
| `position` | `'center-top' \| 'right-top' \| 'left-top'` | `'center-top'` |

**Métodos del servicio:**

| Método | Descripción |
|---|---|
| `addNotification(msg, type?, showProgress?, duration?)` | Agrega una notificación |
| `updateProgress(id, progress)` | Actualiza la barra de progreso |
| `removeNotification(notification)` | Elimina una notificación |
| `removeNotificationById(id)` | Elimina por ID |
| `clearAll()` | Elimina todas las notificaciones |

---

### ConfirmDialog (`shk-confirm-dialog`)

Diálogo de confirmación programático. Se usa a través del `ConfirmDialogService` que lo crea dinámicamente.

```html
<!-- No hace falta agregarlo al template -->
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
    title: 'Eliminar usuario',
    message: '¿Estás seguro de eliminar este usuario?',
    confirmLabel: 'Eliminar',
    type: 'danger',
  });

  if (confirmed) {
    // proceder con la eliminación
  }
}
```

| Input | Tipo | Default |
|---|---|---|
| `title` | `string` | `'Confirmar acción'` |
| `message` | `string` | `'¿Está seguro de realizar esta acción?'` |
| `confirmLabel` | `string` | `'Confirmar'` |
| `cancelLabel` | `string` | `'Cancelar'` |
| `loadingText` | `string` | `'Procesando…'` |
| `type` | `'danger' \| 'info' \| 'warning'` | `'danger'` |
| `loading` | `boolean` | `false` |
| `showCancel` | `boolean` | `true` |

| Output | Tipo |
|---|---|
| `closed` | `void` |

---

### Chart (`shk-chart`)

Wrapper de Chart.js que soporta los tipos de gráfico principales.

```html
<shk-chart
  [type]="'bar'"
  [data]="chartData"
  [options]="chartOptions"
/>
```

```typescript
import { COLOR_PALETTE, readThemeColors } from 'shirkasoft-ui-components';

const colors = readThemeColors(); // colores del tema actual
```

| Input | Tipo | Default |
|---|---|---|
| `type` | `'line' \| 'bar' \| 'pie' \| 'doughnut' \| 'polarArea'` | `'bar'` |
| `data` | `any` | `{ datasets: [] }` |
| `options` | `any` | `{}` |

**Utils exportadas:**

| Export | Descripción |
|---|---|
| `COLOR_PALETTE` | Array de colores predefinidos (bg + border) |
| `readThemeColors()` | Lee colores del tema actual (`--shk-surface-*`) |

---

### Tooltip (`shk-tooltip`)

Tooltip con dos modos: `hover` (posicionamiento CSS) y `fixed` (posicionamiento calculado con JS).

```html
<shk-tooltip [text]="'Info adicional'" [position]="'bottom'" [mode]="'hover'">
  <button>Pasar el mouse</button>
</shk-tooltip>
```

| Input | Tipo | Default |
|---|---|---|
| `text` | `string` | `''` |
| `position` | `'top' \| 'bottom' \| 'right'` | `'bottom'` |
| `mode` | `'hover' \| 'fixed'` | `'hover'` |
| `offset` | `number` | `8` |

---

## Desarrollo

```bash
# Construir la librería
pnpm build

# Servir la showcase (app de demostración)
pnpm serve

# Construir la showcase
pnpm build:showcase

# Escuchar cambios en la librería
pnpm watch
```

### Versionado

```bash
pnpm version:patch   # 1.0.22 → 1.0.23
pnpm version:minor   # 1.0.22 → 1.1.0
pnpm version:major   # 1.0.22 → 2.0.0
```

---

## Publicación

CI/CD vía GitHub Actions:
- Al pushear un tag `v*` se publica a npm automáticamente.
- Al pushear a `main`/`master` se despliega la showcase a GitHub Pages.

Manual:

```bash
bash scripts/publish-lib.sh
```

---

## Licencia

MIT © Shirkasoft
