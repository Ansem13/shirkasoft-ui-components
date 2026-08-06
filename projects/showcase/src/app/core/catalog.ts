/**
 * Shirkasoft UI Components — Showcase Catalog
 *
 * Central metadata describing every component surfaced by the playground.
 * Pages, properties panel, source generator and search all read from here,
 * so the experience stays consistent and adding a new component only
 * requires updating this file.
 */

export type ControlType =
  | 'text'
  | 'number'
  | 'boolean'
  | 'select'
  | 'icon'
  | 'color'
  | 'slider';

export interface ComponentProperty {
  /** Property name used in the rendered component and source code. */
  name: string;
  /** Short label shown in the right-hand control panel. */
  label: string;
  /** Friendly description for tooltips / accessibility docs. */
  description?: string;
  type: ControlType;
  /** Allowed values for `select` controls. */
  options?: string[];
  /** Default value used to reset the playground. */
  defaultValue: string | number | boolean;
  /** Visual grouping in the properties panel. */
  group?: string;
}

export interface ComponentExample {
  id: string;
  title: string;
  /** Template HTML used as the live preview body. */
  html: string;
  /** Optional companion TypeScript snippet displayed alongside the HTML. */
  ts?: string;
  description?: string;
}

export interface ComponentApiEvent {
  name: string;
  payload: string;
  description: string;
}

export interface ComponentAccessibility {
  keyboard: string[];
  aria: string[];
  contrast: string;
  focusOrder?: string[];
}

export interface CatalogEntry {
  id: string;
  name: string;
  selector: string;
  description: string;
  longDescription: string;
  category:
    | 'Inputs'
    | 'Buttons'
    | 'Display'
    | 'Feedback'
    | 'Layout'
    | 'Navigation'
    | 'Data'
    | 'Charts'
    | 'Utilities';
  status: 'stable' | 'beta' | 'new';
  version: string;
  tags: string[];
  /** Path under / used by the router. */
  route: string;
  icon: string;
  /** Properties rendered in the auto-generated control panel. */
  properties: ComponentProperty[];
  /** Optional TypeScript snippet injected above the template in the source viewer. */
  importStatement?: string;
  /** Lightweight template string used to render the preview.
   *  Tokens like {{label}} or {{severity}} are replaced with the property values. */
  template: string;
  /** Examples available under the "Examples" tab. */
  examples: ComponentExample[];
  /** Emitted events surfaced in the API tab. */
  events: ComponentApiEvent[];
  /** Accessibility notes. */
  accessibility: ComponentAccessibility;
  /** Approximate bundle impact in KB (used in the performance tab). */
  bundleKb: number;
  /** Dependency list shown in the performance tab. */
  dependencies: string[];
  /** Render-time estimate in milliseconds (used in the performance tab). */
  renderMs: number;
}

export interface ComponentCategoryMeta {
  id: CatalogEntry['category'];
  label: string;
  description: string;
}

/* -------------------------------------------------------------------------- */
/*                              Category metadata                             */
/* -------------------------------------------------------------------------- */

export const CATEGORIES: ComponentCategoryMeta[] = [
  { id: 'Inputs', label: 'Inputs', description: 'Campos de formulario y captura de datos.' },
  { id: 'Buttons', label: 'Buttons', description: 'Acciones y disparadores.' },
  { id: 'Display', label: 'Display', description: 'Visualización de datos y estados.' },
  { id: 'Feedback', label: 'Feedback', description: 'Notificaciones, modales y confirmaciones.' },
  { id: 'Layout', label: 'Layout', description: 'Estructura y composición.' },
  { id: 'Navigation', label: 'Navigation', description: 'Tabs, sidebars y menús.' },
  { id: 'Data', label: 'Data', description: 'Tablas y componentes de datos.' },
  { id: 'Charts', label: 'Charts', description: 'Visualizaciones con Chart.js.' },
  { id: 'Utilities', label: 'Utilities', description: 'Helpers, loaders y más.' },
];

/* -------------------------------------------------------------------------- */
/*                              Catalog entries                               */
/* -------------------------------------------------------------------------- */

export const CATALOG: CatalogEntry[] = [
  {
    id: 'button',
    name: 'Button',
    selector: 'shk-button',
    description: 'Botón genérico con variantes, iconos y estados de carga.',
    longDescription:
      'Componente de botón reutilizable con soporte para severidades, tamaños, iconos Lucide, estados de carga y estilos outlined / text / raised. Totalmente tematizable vía CSS custom properties.',
    category: 'Buttons',
    status: 'stable',
    version: '1.1.0',
    tags: ['action', 'icon', 'form', 'severity'],
    route: '/button',
    icon: 'mouse-pointer-click',
    bundleKb: 4.2,
    renderMs: 0.4,
    dependencies: ['@lucide/angular'],
    properties: [
      {
        name: 'label',
        label: 'Etiqueta',
        description: 'Texto visible dentro del botón.',
        type: 'text',
        defaultValue: 'Acción',
        group: 'General',
      },
      {
        name: 'severity',
        label: 'Variante',
        type: 'select',
        options: ['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'help', 'contrast'],
        defaultValue: 'primary',
        group: 'Apariencia',
      },
      {
        name: 'size',
        label: 'Tamaño',
        type: 'select',
        options: ['small', 'normal', 'large'],
        defaultValue: 'normal',
        group: 'Apariencia',
      },
      {
        name: 'icon',
        label: 'Ícono',
        type: 'icon',
        defaultValue: 'plus',
        group: 'Apariencia',
      },
      {
        name: 'iconPos',
        label: 'Posición del ícono',
        type: 'select',
        options: ['left', 'right', 'top', 'bottom'],
        defaultValue: 'left',
        group: 'Apariencia',
      },
      { name: 'rounded', label: 'Pill', type: 'boolean', defaultValue: false, group: 'Apariencia' },
      { name: 'raised', label: 'Elevación', type: 'boolean', defaultValue: false, group: 'Apariencia' },
      { name: 'outlined', label: 'Outlined', type: 'boolean', defaultValue: false, group: 'Apariencia' },
      { name: 'text', label: 'Sólo texto', type: 'boolean', defaultValue: false, group: 'Apariencia' },
      { name: 'disabled', label: 'Deshabilitado', type: 'boolean', defaultValue: false, group: 'Estado' },
      { name: 'loading', label: 'Cargando', type: 'boolean', defaultValue: false, group: 'Estado' },
    ],
    importStatement: `import { ButtonComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-button [label]="label" [severity]="severity" [size]="size" [icon]="icon" [iconPos]="iconPos" [rounded]="rounded" [raised]="raised" [outlined]="outlined" [text]="text" [disabled]="disabled" [loading]="loading" />`,
    examples: [
      {
        id: 'basic',
        title: 'Básico',
        description: 'Uso simple del botón.',
        html: `<shk-button label="Guardar" icon="save" />`,
        ts: `import { ButtonComponent } from '@shirkasoft/ui-components';

@Component({ imports: [ButtonComponent], template: \`<shk-button label="Guardar" icon="save" />\` })
export class Demo {}`,
      },
      {
        id: 'severities',
        title: 'Severidades',
        description: 'Cada color representa una intención.',
        html: `<div class="flex flex-wrap gap-2">
  <shk-button label="Primary" />
  <shk-button label="Success" severity="success" />
  <shk-button label="Danger" severity="danger" />
  <shk-button label="Warning" severity="warning" />
  <shk-button label="Info" severity="info" />
</div>`,
      },
      {
        id: 'advanced',
        title: 'Avanzado',
        description: 'Estados, íconos y elevación.',
        html: `<div class="flex flex-wrap gap-2">
  <shk-button label="Cargando" icon="refresh" [loading]="true" />
  <shk-button label="Deshabilitado" [disabled]="true" />
  <shk-button label="Outlined" [outlined]="true" severity="danger" icon="trash-2" />
</div>`,
      },
      {
        id: 'enterprise',
        title: 'Enterprise',
        description: 'Patrón recomendado para CTAs principales.',
        html: `<div class="flex gap-2">
  <shk-button label="Cancelar" severity="secondary" [outlined]="true" />
  <shk-button label="Confirmar" severity="primary" icon="check" [raised]="true" />
</div>`,
      },
      {
        id: 'form',
        title: 'Formulario',
        description: 'Integración con formularios reactivos.',
        html: `<form (submit)="onSubmit($event)">
  <shk-button label="Enviar" type="submit" icon="check" />
</form>`,
        ts: `import { FormControl, FormGroup } from '@angular/forms';

form = new FormGroup({ name: new FormControl('') });

onSubmit(e: Event) {
  e.preventDefault();
  console.log(this.form.value);
}`,
      },
      {
        id: 'dark',
        title: 'Dark mode',
        description: 'Se adapta automáticamente con tokens CSS.',
        html: `<div class="dark:bg-zinc-900 p-4 rounded-xl">
  <shk-button label="Acción oscura" icon="sparkles" [raised]="true" />
</div>`,
      },
    ],
    events: [
      { name: 'onClick', payload: 'MouseEvent', description: 'Emitido al hacer click. Se desactiva cuando loading es true.' },
    ],
    accessibility: {
      keyboard: ['Enter / Space — activa el botón', 'Tab — foco visible con outline 2px'],
      aria: ['aria-label', 'aria-busy cuando loading es true'],
      contrast: 'Cumple WCAG AA en todas las severidades (>= 4.5:1).',
      focusOrder: ['Botón'],
    },
  },

  {
    id: 'text-field',
    name: 'Text Field',
    selector: 'shk-text-field',
    description: 'Campo de texto con múltiples modos y validaciones.',
    longDescription:
      'Input accesible con soporte para password, textarea, números, decimales, formato de tarjeta, email y validación reactiva. Totalmente tematizable.',
    category: 'Inputs',
    status: 'stable',
    version: '1.0.0',
    tags: ['form', 'input', 'validation'],
    route: '/text-field',
    icon: 'type',
    bundleKb: 5.1,
    renderMs: 0.6,
    dependencies: ['@angular/forms'],
    properties: [
      { name: 'label', label: 'Etiqueta', type: 'text', defaultValue: 'Correo', group: 'General' },
      { name: 'placeholder', label: 'Placeholder', type: 'text', defaultValue: 'tu@correo.com', group: 'General' },
      {
        name: 'type',
        label: 'Tipo de input',
        type: 'select',
        options: ['text', 'email', 'password', 'tel', 'url', 'search'],
        defaultValue: 'email',
        group: 'General',
      },
      { name: 'disabled', label: 'Deshabilitado', type: 'boolean', defaultValue: false, group: 'Estado' },
      { name: 'numbersOnly', label: 'Sólo números', type: 'boolean', defaultValue: false, group: 'Formato' },
      { name: 'allowDecimals', label: 'Decimales', type: 'boolean', defaultValue: false, group: 'Formato' },
      { name: 'formatCard', label: 'Formato tarjeta', type: 'boolean', defaultValue: false, group: 'Formato' },
      { name: 'isTextArea', label: 'Textarea', type: 'boolean', defaultValue: false, group: 'Formato' },
    ],
    importStatement: `import { TextFieldComponent } from '@shirkasoft/ui-components';
import { ReactiveFormsModule, FormControl } from '@angular/forms';`,
    template: `<shk-text-field [label]="label" [placeholder]="placeholder" [type]="type" [disabled]="disabled" [numbersOnly]="numbersOnly" [allowDecimals]="allowDecimals" [formatCard]="formatCard" [isTextArea]="isTextArea" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-text-field label="Nombre" placeholder="Juan" />` },
      { id: 'password', title: 'Password', html: `<shk-text-field label="Contraseña" type="password" />` },
      {
        id: 'form',
        title: 'Formulario',
        description: 'Uso con reactive forms.',
        html: `<shk-text-field label="Email" type="email" />`,
        ts: `import { ReactiveFormsModule, FormControl, Validators } from '@angular/forms';
emailCtrl = new FormControl('', [Validators.required, Validators.email]);`,
      },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-text-field label="Email" placeholder="ejemplo@mail.com" /></div>` },
    ],
    events: [
      { name: 'valueChange', payload: 'string', description: 'Emitido en cada cambio de valor.' },
      { name: 'blur', payload: 'FocusEvent', description: 'Cuando el campo pierde el foco.' },
    ],
    accessibility: {
      keyboard: ['Tab para navegar', 'Arrow keys en textarea'],
      aria: ['aria-label', 'aria-invalid', 'aria-describedby para mensajes de error'],
      contrast: 'Texto y borde con contraste >= 4.5:1.',
    },
  },

  {
    id: 'toggle',
    name: 'Toggle',
    selector: 'shk-toggle',
    description: 'Switch iOS y checkbox accesibles.',
    longDescription:
      'Componente que combina un toggle estilo iOS y un checkbox con label integrado. Soporta binding bidireccional, formularios reactivos y estados deshabilitados.',
    category: 'Inputs',
    status: 'stable',
    version: '1.0.0',
    tags: ['switch', 'checkbox', 'form'],
    route: '/toggle',
    icon: 'toggle-left',
    bundleKb: 2.3,
    renderMs: 0.2,
    dependencies: [],
    properties: [
      { name: 'label', label: 'Etiqueta', type: 'text', defaultValue: 'Notificaciones', group: 'General' },
      {
        name: 'mode',
        label: 'Modo',
        type: 'select',
        options: ['toggle', 'checkbox'],
        defaultValue: 'toggle',
        group: 'General',
      },
      { name: 'checked', label: 'Activo', type: 'boolean', defaultValue: true, group: 'Estado' },
      { name: 'disabled', label: 'Deshabilitado', type: 'boolean', defaultValue: false, group: 'Estado' },
    ],
    importStatement: `import { ToggleComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-toggle [label]="label" [mode]="mode" [checked]="checked" [disabled]="disabled" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-toggle label="Activar" />` },
      { id: 'checkbox', title: 'Checkbox', html: `<shk-toggle label="Acepto términos" mode="checkbox" />` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-toggle label="Notificaciones" /></div>` },
    ],
    events: [{ name: 'checkedChange', payload: 'boolean', description: 'Cambio del estado checked.' }],
    accessibility: {
      keyboard: ['Space alterna el estado', 'Tab para mover foco'],
      aria: ['role="switch"', 'aria-checked'],
      contrast: 'Track y thumb cumplen WCAG AA.',
    },
  },

  {
    id: 'select',
    name: 'Select',
    selector: 'shk-select',
    description: 'Dropdown con búsqueda y selección múltiple.',
    longDescription:
      'Select potente con búsqueda integrada, soporte para objetos complejos, selección múltiple, estados de carga y accesibilidad completa.',
    category: 'Inputs',
    status: 'stable',
    version: '1.0.0',
    tags: ['dropdown', 'multiselect', 'form'],
    route: '/select',
    icon: 'list-filter',
    bundleKb: 7.4,
    renderMs: 0.9,
    dependencies: [],
    properties: [
      { name: 'placeholder', label: 'Placeholder', type: 'text', defaultValue: 'Selecciona…', group: 'General' },
      { name: 'searchable', label: 'Buscable', type: 'boolean', defaultValue: true, group: 'General' },
      { name: 'multiple', label: 'Múltiple', type: 'boolean', defaultValue: false, group: 'General' },
      { name: 'disabled', label: 'Deshabilitado', type: 'boolean', defaultValue: false, group: 'Estado' },
    ],
    importStatement: `import { SelectComponent, type SelectOption } from '@shirkasoft/ui-components';`,
    template: `<shk-select [placeholder]="placeholder" [searchable]="searchable" [multiple]="multiple" [disabled]="disabled" [options]="options" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-select placeholder="Selecciona un país" [options]="options" />` },
      { id: 'multi', title: 'Múltiple', html: `<shk-select placeholder="Tags" [multiple]="true" [options]="options" />` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-select placeholder="Selecciona…" [options]="options" /></div>` },
    ],
    events: [
      { name: 'valueChange', payload: 'SelectOption | SelectOption[]', description: 'Cambio en la selección.' },
      { name: 'openChange', payload: 'boolean', description: 'Apertura / cierre del dropdown.' },
    ],
    accessibility: {
      keyboard: ['ArrowDown / ArrowUp navegan', 'Enter selecciona', 'Esc cierra'],
      aria: ['role="listbox"', 'aria-expanded', 'aria-activedescendant'],
      contrast: 'Soporta alto contraste.',
    },
  },

  {
    id: 'table',
    name: 'Table',
    selector: 'shk-table',
    description: 'Tabla con paginación, filtros y acciones.',
    longDescription:
      'Componente de tabla con ordenamiento, filtros, paginación cliente/servidor, acciones por fila, selección múltiple y exportación.',
    category: 'Data',
    status: 'stable',
    version: '1.0.0',
    tags: ['data', 'grid', 'pagination'],
    route: '/table',
    icon: 'table',
    bundleKb: 12.6,
    renderMs: 2.4,
    dependencies: [],
    properties: [
      { name: 'pageSize', label: 'Filas por página', type: 'number', defaultValue: 10, group: 'Paginación' },
      { name: 'paginated', label: 'Paginada', type: 'boolean', defaultValue: true, group: 'Paginación' },
      { name: 'selectable', label: 'Seleccionable', type: 'boolean', defaultValue: false, group: 'General' },
      { name: 'striped', label: 'Striped', type: 'boolean', defaultValue: true, group: 'Apariencia' },
    ],
    importStatement: `import { TableComponent, type Column } from '@shirkasoft/ui-components';`,
    template: `<shk-table [pageSize]="pageSize" [paginated]="paginated" [selectable]="selectable" [striped]="striped" [columns]="columns" [data]="data" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-table [columns]="columns" [data]="data" />` },
      { id: 'advanced', title: 'Avanzado', html: `<shk-table [columns]="columns" [data]="data" [paginated]="true" [selectable]="true" />` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-table [columns]="columns" [data]="data" /></div>` },
    ],
    events: [
      { name: 'pageChange', payload: 'PageChangeEvent', description: 'Cambio de página.' },
      { name: 'sortChange', payload: 'SortEvent', description: 'Cambio de orden.' },
      { name: 'filterChange', payload: 'FilterChangeEvent', description: 'Cambio de filtro.' },
    ],
    accessibility: {
      keyboard: ['Tab entre controles', 'Enter para ordenar'],
      aria: ['role="table"', 'aria-sort', 'aria-rowcount'],
      contrast: 'Tokens semánticos consistentes en light y dark.',
    },
  },

  {
    id: 'modal',
    name: 'Modal',
    selector: 'shk-modal',
    description: 'Modal dinámico con componentes embebidos.',
    longDescription:
      'Servicio programático para abrir modales con cualquier componente Angular. Soporta backdrop, cierre con ESC, animaciones y bloqueo de scroll.',
    category: 'Feedback',
    status: 'stable',
    version: '1.0.0',
    tags: ['dialog', 'overlay'],
    route: '/modal',
    icon: 'panels-top-left',
    bundleKb: 3.8,
    renderMs: 0.7,
    dependencies: [],
    properties: [
      { name: 'closable', label: 'Cerrable', type: 'boolean', defaultValue: true, group: 'General' },
      { name: 'dismissableMask', label: 'Cerrar al click fuera', type: 'boolean', defaultValue: true, group: 'General' },
      { name: 'showHeader', label: 'Mostrar header', type: 'boolean', defaultValue: true, group: 'General' },
      { name: 'maximizable', label: 'Maximizable', type: 'boolean', defaultValue: false, group: 'General' },
    ],
    importStatement: `import { ModalComponent, ModalService } from '@shirkasoft/ui-components';`,
    template: `<shk-modal [closable]="closable" [dismissableMask]="dismissableMask" [showHeader]="showHeader" [maximizable]="maximizable" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<!-- Abre vía ModalService.open({ header: 'Hola', content }) -->`, ts: `modalSrv.open({ header: 'Confirmar', content: '¿Continuar?' });` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl">Abre un modal en modo oscuro.</div>` },
    ],
    events: [
      { name: 'onClose', payload: 'void', description: 'Al cerrar el modal.' },
      { name: 'onShow', payload: 'void', description: 'Al mostrar.' },
    ],
    accessibility: {
      keyboard: ['Esc para cerrar', 'Foco atrapado dentro del modal'],
      aria: ['role="dialog"', 'aria-modal="true"', 'aria-labelledby'],
      contrast: 'Backdrop con overlay consistente.',
    },
  },

  {
    id: 'notification',
    name: 'Notification',
    selector: 'shk-notification',
    description: 'Sistema de toasts programático.',
    longDescription:
      'Notificaciones toast configurables con posición, severidad, auto-cierre y acciones.',
    category: 'Feedback',
    status: 'stable',
    version: '1.0.0',
    tags: ['toast', 'alert'],
    route: '/notification',
    icon: 'bell',
    bundleKb: 3.1,
    renderMs: 0.5,
    dependencies: [],
    properties: [
      {
        name: 'position',
        label: 'Posición',
        type: 'select',
        options: ['center-top', 'right-top', 'left-top'],
        defaultValue: 'center-top',
        group: 'General',
      },
      { name: 'life', label: 'Duración (ms)', type: 'number', defaultValue: 3000, group: 'General' },
    ],
    importStatement: `import { NotificationComponent, NotificationService } from '@shirkasoft/ui-components';`,
    template: `<shk-notification [position]="position" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-notification />`, ts: `notificationSrv.addNotification('Guardado', 'success');` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-notification /></div>` },
    ],
    events: [
      { name: 'onClose', payload: 'void', description: 'Cuando la notificación se cierra.' },
    ],
    accessibility: {
      keyboard: ['Tab navega acciones'],
      aria: ['role="status"', 'aria-live="polite"'],
      contrast: 'Borde y fondo con tokens de severidad.',
    },
  },

  {
    id: 'confirm-dialog',
    name: 'Confirm Dialog',
    selector: 'shk-confirm-dialog',
    description: 'Diálogo de confirmación programático.',
    longDescription:
      'Servicio para mostrar diálogos de confirmación con promesas, íconos y severidades.',
    category: 'Feedback',
    status: 'stable',
    version: '1.0.0',
    tags: ['dialog', 'alert', 'confirm'],
    route: '/confirm-dialog',
    icon: 'circle-check',
    bundleKb: 2.7,
    renderMs: 0.4,
    dependencies: [],
    properties: [
      { name: 'acceptLabel', label: 'Aceptar', type: 'text', defaultValue: 'Aceptar', group: 'General' },
      { name: 'rejectLabel', label: 'Cancelar', type: 'text', defaultValue: 'Cancelar', group: 'General' },
    ],
    importStatement: `import { ConfirmDialogService, ConfirmDialogComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-confirm-dialog />`,
    examples: [
      {
        id: 'basic',
        title: 'Básico',
        html: `<!-- Mostrar vía servicio -->`,
        ts: `await confirmSrv.confirm({ message: '¿Eliminar registro?', header: 'Confirmar' });`,
      },
    ],
    events: [],
    accessibility: {
      keyboard: ['Enter confirma', 'Esc rechaza'],
      aria: ['role="alertdialog"', 'aria-labelledby'],
      contrast: 'Botones con severidad semántica.',
    },
  },

  {
    id: 'date-picker',
    name: 'Date Picker',
    selector: 'shk-date-picker',
    description: 'Selector de fecha, mes y año.',
    longDescription:
      'Calendario completo con vistas de día, mes y año, localización y formularios reactivos.',
    category: 'Inputs',
    status: 'stable',
    version: '1.0.0',
    tags: ['date', 'calendar', 'form'],
    route: '/date-picker',
    icon: 'calendar',
    bundleKb: 9.8,
    renderMs: 1.1,
    dependencies: [],
    properties: [
      {
        name: 'view',
        label: 'Vista',
        type: 'select',
        options: ['date', 'month', 'year'],
        defaultValue: 'date',
        group: 'General',
      },
      { name: 'showTime', label: 'Mostrar hora', type: 'boolean', defaultValue: false, group: 'General' },
      { name: 'inline', label: 'Inline', type: 'boolean', defaultValue: false, group: 'General' },
    ],
    importStatement: `import { DatePickerComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-date-picker [view]="view" [showTime]="showTime" [inline]="inline" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-date-picker />` },
      { id: 'inline', title: 'Inline', html: `<shk-date-picker [inline]="true" />` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-date-picker /></div>` },
    ],
    events: [
      { name: 'valueChange', payload: 'Date | string', description: 'Nueva fecha seleccionada.' },
    ],
    accessibility: {
      keyboard: ['Arrow keys navegan', 'Enter selecciona'],
      aria: ['role="application"', 'aria-live'],
      contrast: 'Día seleccionado con contraste >= 4.5:1.',
    },
  },

  {
    id: 'price-input',
    name: 'Price Input',
    selector: 'shk-price-input',
    description: 'Input de precio con toggle % / $.',
    longDescription:
      'Input especializado en capturar precios con conmutador entre moneda y porcentaje.',
    category: 'Inputs',
    status: 'stable',
    version: '1.0.0',
    tags: ['price', 'currency', 'form'],
    route: '/price-input',
    icon: 'dollar-sign',
    bundleKb: 3.4,
    renderMs: 0.5,
    dependencies: [],
    properties: [
      { name: 'label', label: 'Etiqueta', type: 'text', defaultValue: 'Precio', group: 'General' },
      { name: 'mode', label: 'Modo', type: 'select', options: ['currency', 'percent'], defaultValue: 'currency', group: 'General' },
      { name: 'currency', label: 'Moneda', type: 'text', defaultValue: 'USD', group: 'General' },
    ],
    importStatement: `import { PriceInputComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-price-input [label]="label" [mode]="mode" [currency]="currency" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-price-input label="Total" />` },
      { id: 'percent', title: 'Porcentaje', html: `<shk-price-input label="Descuento" mode="percent" />` },
    ],
    events: [
      { name: 'valueChange', payload: 'number', description: 'Valor numérico emitido.' },
    ],
    accessibility: {
      keyboard: ['Tab navega', 'Flechas ajustan valor'],
      aria: ['aria-label', 'aria-valuenow'],
      contrast: 'Inputs consistentes con tokens.',
    },
  },

  {
    id: 'file-upload',
    name: 'File Upload',
    selector: 'shk-file-upload',
    description: 'Subida de archivos con drag & drop.',
    longDescription:
      'Input para subir archivos con soporte de drag & drop, múltiples archivos, validación de tipo y progreso.',
    category: 'Inputs',
    status: 'stable',
    version: '1.0.0',
    tags: ['upload', 'file', 'drag'],
    route: '/file-upload',
    icon: 'upload',
    bundleKb: 6.7,
    renderMs: 1.0,
    dependencies: [],
    properties: [
      { name: 'multiple', label: 'Múltiple', type: 'boolean', defaultValue: true, group: 'General' },
      { name: 'accept', label: 'Tipos aceptados', type: 'text', defaultValue: 'image/*', group: 'General' },
      { name: 'maxSize', label: 'Tamaño máx (MB)', type: 'number', defaultValue: 5, group: 'Validación' },
    ],
    importStatement: `import { FileUploadComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-file-upload [multiple]="multiple" [accept]="accept" [maxSize]="maxSize" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-file-upload />` },
      { id: 'image', title: 'Sólo imágenes', html: `<shk-file-upload accept="image/*" />` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-file-upload /></div>` },
    ],
    events: [
      { name: 'filesSelected', payload: 'File[]', description: 'Archivos seleccionados.' },
    ],
    accessibility: {
      keyboard: ['Enter / Space abre el selector'],
      aria: ['role="button"', 'aria-label'],
      contrast: 'Estados hover y active diferenciados.',
    },
  },

  {
    id: 'chart',
    name: 'Chart',
    selector: 'shk-chart',
    description: 'Gráficos basados en Chart.js.',
    longDescription:
      'Wrapper de Chart.js con tipos bar, line, pie, doughnut, radar y área, totalmente personalizable y reactivo.',
    category: 'Charts',
    status: 'stable',
    version: '1.0.0',
    tags: ['chart', 'chartjs', 'data'],
    route: '/chart',
    icon: 'chart-column',
    bundleKb: 64.0,
    renderMs: 4.2,
    dependencies: ['chart.js'],
    properties: [
      {
        name: 'type',
        label: 'Tipo',
        type: 'select',
        options: ['bar', 'line', 'pie', 'doughnut', 'radar'],
        defaultValue: 'bar',
        group: 'General',
      },
      { name: 'height', label: 'Altura', type: 'number', defaultValue: 300, group: 'Apariencia' },
      { name: 'responsive', label: 'Responsive', type: 'boolean', defaultValue: true, group: 'Apariencia' },
    ],
    importStatement: `import { ChartComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-chart [type]="type" [height]="height" [responsive]="responsive" [data]="chartData" [options]="chartOptions" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-chart type="bar" [data]="chartData" />` },
      { id: 'line', title: 'Line', html: `<shk-chart type="line" [data]="chartData" />` },
      { id: 'pie', title: 'Pie', html: `<shk-chart type="doughnut" [data]="chartData" />` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-chart type="bar" [data]="chartData" /></div>` },
    ],
    events: [
      { name: 'chartReady', payload: 'Chart', description: 'Cuando la instancia está lista.' },
    ],
    accessibility: {
      keyboard: ['Tab navega la leyenda'],
      aria: ['role="img"', 'aria-label'],
      contrast: 'Paleta generada con WCAG en mente.',
    },
  },

  {
    id: 'tooltip',
    name: 'Tooltip',
    selector: 'shk-tooltip',
    description: 'Tooltips accesibles y tematizables.',
    longDescription:
      'Tooltip ligero que aparece al hacer hover o focus, con posiciones configurables y animaciones suaves.',
    category: 'Display',
    status: 'stable',
    version: '1.0.0',
    tags: ['hover', 'hint'],
    route: '/tooltip',
    icon: 'message-square',
    bundleKb: 1.9,
    renderMs: 0.3,
    dependencies: [],
    properties: [
      {
        name: 'position',
        label: 'Posición',
        type: 'select',
        options: ['top', 'bottom', 'right'],
        defaultValue: 'top',
        group: 'General',
      },
      { name: 'text', label: 'Texto', type: 'text', defaultValue: 'Información útil', group: 'General' },
    ],
    importStatement: `import { TooltipComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-tooltip [text]="text" [position]="position"><button>Hover me</button></shk-tooltip>`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-tooltip text="Hola"><button>Hover</button></shk-tooltip>` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-tooltip text="Hola oscuro"><button>Hover</button></shk-tooltip></div>` },
    ],
    events: [
      { name: 'show', payload: 'void', description: 'Cuando aparece.' },
      { name: 'hide', payload: 'void', description: 'Cuando se oculta.' },
    ],
    accessibility: {
      keyboard: ['Focus muestra el tooltip'],
      aria: ['role="tooltip"', 'aria-describedby'],
      contrast: 'Tooltip oscuro cumple WCAG AAA.',
    },
  },

  {
    id: 'sidebar',
    name: 'Sidebar',
    selector: 'shk-sidebar',
    description: 'Panel lateral con contenido proyectado.',
    longDescription:
      'Sidebar con proyección de contenido, soporte para header, footer y animaciones.',
    category: 'Layout',
    status: 'stable',
    version: '1.0.0',
    tags: ['layout', 'panel'],
    route: '/sidebar',
    icon: 'layout-dashboard',
    bundleKb: 2.4,
    renderMs: 0.4,
    dependencies: [],
    properties: [
      { name: 'position', label: 'Posición', type: 'select', options: ['left', 'right'], defaultValue: 'left', group: 'General' },
      { name: 'visible', label: 'Visible', type: 'boolean', defaultValue: true, group: 'Estado' },
      { name: 'fullHeight', label: 'Pantalla completa', type: 'boolean', defaultValue: false, group: 'Apariencia' },
    ],
    importStatement: `import { SidebarComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-sidebar [position]="position" [visible]="visible" [fullHeight]="fullHeight">Contenido</shk-sidebar>`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-sidebar>Contenido del sidebar</shk-sidebar>` },
      { id: 'right', title: 'Derecha', html: `<shk-sidebar position="right">Contenido</shk-sidebar>` },
    ],
    events: [
      { name: 'visibleChange', payload: 'boolean', description: 'Cambio de visibilidad.' },
    ],
    accessibility: {
      keyboard: ['Esc para cerrar'],
      aria: ['role="complementary"', 'aria-label'],
      contrast: 'Tokens de superficie consistentes.',
    },
  },

  {
    id: 'rail-sidebar',
    name: 'Rail Sidebar',
    selector: 'shk-rail-sidebar',
    description: 'Barra lateral compacta y colapsable.',
    longDescription:
      'Sidebar tipo rail con secciones, íconos y colapsado controlado.',
    category: 'Navigation',
    status: 'stable',
    version: '1.0.0',
    tags: ['navigation', 'compact'],
    route: '/rail-sidebar',
    icon: 'panel-left',
    bundleKb: 2.8,
    renderMs: 0.4,
    dependencies: [],
    properties: [
      { name: 'collapsed', label: 'Colapsado', type: 'boolean', defaultValue: false, group: 'Estado' },
    ],
    importStatement: `import { RailSidebarComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-rail-sidebar [collapsed]="collapsed" [items]="items" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-rail-sidebar [items]="items" />` },
    ],
    events: [
      { name: 'itemSelect', payload: 'RailSidebarItem', description: 'Item seleccionado.' },
    ],
    accessibility: {
      keyboard: ['Tab y Enter navegan'],
      aria: ['role="navigation"'],
      contrast: 'Tokens consistentes.',
    },
  },

  {
    id: 'timeline',
    name: 'Timeline',
    selector: 'shk-timeline',
    description: 'Línea de tiempo con items y plantillas.',
    longDescription:
      'Timeline vertical con eventos, marcadores personalizados, acciones y plantillas.',
    category: 'Display',
    status: 'stable',
    version: '1.0.0',
    tags: ['history', 'events'],
    route: '/timeline',
    icon: 'clock',
    bundleKb: 4.4,
    renderMs: 0.7,
    dependencies: [],
    properties: [
      {
        name: 'align',
        label: 'Alineación',
        type: 'select',
        options: ['left', 'right', 'alternate'],
        defaultValue: 'alternate',
        group: 'Apariencia',
      },
    ],
    importStatement: `import { TimelineComponent, type TimelineItem } from '@shirkasoft/ui-components';`,
    template: `<shk-timeline [align]="align" [value]="events" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-timeline [value]="events" />` },
      { id: 'dark', title: 'Dark mode', html: `<div class="dark p-4 rounded-xl"><shk-timeline [value]="events" /></div>` },
    ],
    events: [
      { name: 'itemAction', payload: 'TimelineAction', description: 'Click en una acción.' },
    ],
    accessibility: {
      keyboard: ['Tab navega items'],
      aria: ['role="list"'],
      contrast: 'Marcadores semánticos.',
    },
  },

  {
    id: 'fieldset',
    name: 'Fieldset',
    selector: 'shk-fieldset',
    description: 'Contenedor colapsable con leyenda.',
    longDescription:
      'Fieldset con leyenda, header colapsable, toggle y acciones.',
    category: 'Layout',
    status: 'stable',
    version: '1.0.0',
    tags: ['form', 'container'],
    route: '/fieldset',
    icon: 'square-stack',
    bundleKb: 1.7,
    renderMs: 0.2,
    dependencies: [],
    properties: [
      { name: 'legend', label: 'Leyenda', type: 'text', defaultValue: 'Información', group: 'General' },
      { name: 'toggleable', label: 'Colapsable', type: 'boolean', defaultValue: true, group: 'General' },
      { name: 'collapsed', label: 'Colapsado', type: 'boolean', defaultValue: false, group: 'Estado' },
    ],
    importStatement: `import { FieldsetComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-fieldset [legend]="legend" [toggleable]="toggleable" [collapsed]="collapsed">Contenido</shk-fieldset>`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-fieldset legend="Datos personales">Contenido</shk-fieldset>` },
    ],
    events: [],
    accessibility: {
      keyboard: ['Tab navega'],
      aria: ['role="group"', 'aria-labelledby'],
      contrast: 'Bordes consistentes.',
    },
  },

  {
    id: 'wizard',
    name: 'Wizard',
    selector: 'shk-wizard',
    description: 'Asistente multi-paso con stepper.',
    longDescription:
      'Wizard con stepper, validación por paso, navegación prev/next y soporte de bindings.',
    category: 'Navigation',
    status: 'stable',
    version: '1.0.0',
    tags: ['stepper', 'form'],
    route: '/wizard',
    icon: 'git-branch',
    bundleKb: 5.6,
    renderMs: 0.8,
    dependencies: [],
    properties: [{ name: 'linear', label: 'Lineal', type: 'boolean', defaultValue: true, group: 'General' }],
    importStatement: `import { WizardComponent, ShkWizardStepContent, type WizardStep } from '@shirkasoft/ui-components';`,
    template: `<shk-wizard [steps]="steps" [linear]="linear" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-wizard [steps]="steps" />` },
    ],
    events: [
      { name: 'stepChange', payload: 'WizardStep', description: 'Cambio de paso.' },
    ],
    accessibility: {
      keyboard: ['Arrow keys navegan'],
      aria: ['role="tablist"'],
      contrast: 'Pasos activos con tokens.',
    },
  },

  {
    id: 'skeleton',
    name: 'Skeleton',
    selector: 'shk-skeleton',
    description: 'Placeholders con shimmer.',
    longDescription:
      'Placeholders animados para estados de carga con formas, tamaños y animaciones configurables.',
    category: 'Display',
    status: 'stable',
    version: '1.0.0',
    tags: ['loading', 'placeholder'],
    route: '/skeleton',
    icon: 'box',
    bundleKb: 1.1,
    renderMs: 0.1,
    dependencies: [],
    properties: [
      {
        name: 'shape',
        label: 'Forma',
        type: 'select',
        options: ['rectangle', 'circle'],
        defaultValue: 'rectangle',
        group: 'Apariencia',
      },
      { name: 'width', label: 'Ancho', type: 'text', defaultValue: '100%', group: 'Apariencia' },
      { name: 'height', label: 'Alto', type: 'text', defaultValue: '16px', group: 'Apariencia' },
    ],
    importStatement: `import { SkeletonComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-skeleton [shape]="shape" [width]="width" [height]="height" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-skeleton width="100%" height="16px" />` },
    ],
    events: [],
    accessibility: {
      keyboard: ['No interactivo'],
      aria: ['aria-busy="true"'],
      contrast: 'Tokens neutros.',
    },
  },

  {
    id: 'tag',
    name: 'Tag',
    selector: 'shk-tag',
    description: 'Etiquetas con severidades e íconos.',
    longDescription:
      'Componente de etiqueta para resaltar información con severidades, íconos y variantes rounded.',
    category: 'Display',
    status: 'stable',
    version: '1.0.0',
    tags: ['badge', 'label'],
    route: '/tag',
    icon: 'tag',
    bundleKb: 1.3,
    renderMs: 0.1,
    dependencies: [],
    properties: [
      { name: 'label', label: 'Texto', type: 'text', defaultValue: 'Nuevo', group: 'General' },
      {
        name: 'severity',
        label: 'Severidad',
        type: 'select',
        options: ['secondary', 'success', 'info', 'warning', 'danger', 'contrast'],
        defaultValue: 'secondary',
        group: 'Apariencia',
      },
      { name: 'rounded', label: 'Pill', type: 'boolean', defaultValue: true, group: 'Apariencia' },
      { name: 'icon', label: 'Ícono', type: 'icon', defaultValue: 'sparkles', group: 'Apariencia' },
    ],
    importStatement: `import { TagComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-tag [label]="label" [severity]="severity" [rounded]="rounded" [icon]="icon" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-tag label="Nuevo" icon="sparkles" />` },
      { id: 'severities', title: 'Severidades', html: `<shk-tag label="Success" severity="success" />` },
    ],
    events: [],
    accessibility: {
      keyboard: ['No interactivo por defecto'],
      aria: ['role="status" opcional'],
      contrast: 'Tokens de severidad consistentes.',
    },
  },

  {
    id: 'knob',
    name: 'Knob',
    selector: 'shk-knob',
    description: 'Dial circular con soporte de formularios.',
    longDescription:
      'Knob circular arrastrable con valor máximo, paso y binding reactivo.',
    category: 'Inputs',
    status: 'beta',
    version: '1.1.0',
    tags: ['dial', 'range'],
    route: '/knob',
    icon: 'gauge',
    bundleKb: 2.0,
    renderMs: 0.3,
    dependencies: [],
    properties: [
      { name: 'min', label: 'Mínimo', type: 'number', defaultValue: 0, group: 'General' },
      { name: 'max', label: 'Máximo', type: 'number', defaultValue: 100, group: 'General' },
      { name: 'step', label: 'Paso', type: 'number', defaultValue: 1, group: 'General' },
      { name: 'value', label: 'Valor', type: 'number', defaultValue: 42, group: 'Estado' },
    ],
    importStatement: `import { KnobComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-knob [min]="min" [max]="max" [step]="step" [value]="value" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-knob [value]="42" />` },
    ],
    events: [
      { name: 'valueChange', payload: 'number', description: 'Cambio del valor.' },
    ],
    accessibility: {
      keyboard: ['Arrow keys ajustan', 'Home / End a min / max'],
      aria: ['role="slider"', 'aria-valuenow'],
      contrast: 'Anillo y fondo consistentes.',
    },
  },

  {
    id: 'tabs',
    name: 'Tabs',
    selector: 'shk-tabs',
    description: 'Pestañas accesibles con activación por valor.',
    longDescription:
      'Sistema de tabs con activación por valor, navegación con teclado y lazy loading opcional.',
    category: 'Navigation',
    status: 'stable',
    version: '1.0.0',
    tags: ['tabs', 'navigation'],
    route: '/tabs',
    icon: 'layers',
    bundleKb: 2.9,
    renderMs: 0.4,
    dependencies: [],
    properties: [
      {
        name: 'value',
        label: 'Activa',
        type: 'select',
        options: ['tab1', 'tab2', 'tab3'],
        defaultValue: 'tab1',
        group: 'Estado',
      },
    ],
    importStatement: `import { TabsComponent, TablistComponent, TabComponent, TabpanelsComponent, TabPanelComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-tabs [value]="value" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-tabs [value]="value" />` },
    ],
    events: [
      { name: 'valueChange', payload: 'string', description: 'Cambio de tab.' },
    ],
    accessibility: {
      keyboard: ['Arrow keys navegan', 'Home / End extremos'],
      aria: ['role="tablist"', 'aria-selected'],
      contrast: 'Tokens activos consistentes.',
    },
  },

  {
    id: 'loading',
    name: 'Loading',
    selector: 'shk-loading-spinner',
    description: 'Spinners, barras, overlay y dots.',
    longDescription:
      'Set de loaders: spinner, barra de progreso, overlay y dots animados.',
    category: 'Feedback',
    status: 'stable',
    version: '1.0.0',
    tags: ['spinner', 'loader'],
    route: '/loading',
    icon: 'loader',
    bundleKb: 1.8,
    renderMs: 0.2,
    dependencies: [],
    properties: [
      { name: 'size', label: 'Tamaño', type: 'number', defaultValue: 32, group: 'Apariencia' },
      { name: 'color', label: 'Color', type: 'color', defaultValue: '#10b981', group: 'Apariencia' },
    ],
    importStatement: `import { LoadingSpinnerComponent, LoadingBarComponent, LoadingDotsComponent, LoadingOverlayComponent } from '@shirkasoft/ui-components';`,
    template: `<shk-loading-spinner [size]="size" [color]="color" />`,
    examples: [
      { id: 'basic', title: 'Básico', html: `<shk-loading-spinner />` },
      { id: 'overlay', title: 'Overlay', html: `<shk-loading-overlay [visible]="true" />` },
    ],
    events: [],
    accessibility: {
      keyboard: ['No interactivo'],
      aria: ['role="status"', 'aria-busy="true"'],
      contrast: 'Tokens neutrales.',
    },
  },
];

/* -------------------------------------------------------------------------- */
/*                                  Helpers                                   */
/* -------------------------------------------------------------------------- */

export const CATALOG_BY_ID: Record<string, CatalogEntry> = CATALOG.reduce(
  (acc, entry) => {
    acc[entry.id] = entry;
    return acc;
  },
  {} as Record<string, CatalogEntry>,
);

export const CATALOG_BY_ROUTE: Record<string, CatalogEntry> = CATALOG.reduce(
  (acc, entry) => {
    acc[entry.route] = entry;
    return acc;
  },
  {} as Record<string, CatalogEntry>,
);

export function componentsByCategory(): { meta: ComponentCategoryMeta; items: CatalogEntry[] }[] {
  return CATEGORIES.map((meta) => ({
    meta,
    items: CATALOG.filter((c) => c.category === meta.id),
  })).filter((group) => group.items.length > 0);
}

export function searchCatalog(query: string): CatalogEntry[] {
  if (!query.trim()) return CATALOG;
  const q = query.toLowerCase();
  return CATALOG.filter((c) => {
    if (
      c.name.toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q) ||
      c.tags.some((t) => t.toLowerCase().includes(q)) ||
      c.selector.toLowerCase().includes(q)
    ) {
      return true;
    }
    return c.properties.some(
      (p) => p.name.toLowerCase().includes(q) || p.label.toLowerCase().includes(q),
    );
  });
}