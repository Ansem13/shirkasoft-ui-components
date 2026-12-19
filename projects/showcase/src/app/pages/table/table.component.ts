import { Component, computed, inject, signal, viewChild } from '@angular/core';
import { TableComponent, Column, TableAction, RowAction, BulkAction, RowValidation } from '@shirkasoft/ui-components/table';
import type { TagSeverity } from '@shirkasoft/ui-components/tag';
import { ModalService } from '@shirkasoft/ui-components/modal';
import { NotificationService } from '@shirkasoft/ui-components/notification';
import { NewUserFormComponent } from './new-user-form.component';


import { LucideEye, LucidePencil, LucideTrash2, LucideCheck, LucideX, LucidePlus, LucideCopy, LucideDownload, LucideShare2, LucideFlag } from '@shirkasoft/ui-components/icons';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

interface Customer {
  id: number;
  name: string;
  country: string;
  agent: string;
  date: Date;
  balance: number;
  status: 'unqualified' | 'qualified' | 'new' | 'negotiation' | 'renewal' | 'proposal';
  activity: number;
  verified: boolean;
}

const AGENTS = ['Amy Elsner', 'Anna Fali', 'Asiya Javayant', 'Bernardo Dominic', 'Elwin Sharvill', 'Ioni Bowcher', 'Ivan Magalhaes', 'Onyama Limba', 'Stephen Shaw', 'Xuxue Feng'];
const AGENT_COLORS = ['#f97316', '#8b5cf6', '#06b6d4', '#ef4444', '#10b981', '#ec4899', '#3b82f6', '#eab308', '#14b8a6', '#6366f1'];
const COUNTRIES = ['Algeria', 'Egypt', 'Panama', 'Slovenia', 'South Africa', 'Paraguay', 'Germany', 'Cuba', 'Spain', 'Mexico', 'Argentina', 'Japan'];
const STATUSES: Customer['status'][] = ['unqualified', 'qualified', 'new', 'negotiation', 'renewal', 'proposal'];
const FIRST = ['James', 'Josephine', 'Art', 'Lenna', 'Donette', 'Simona', 'Mitsue', 'Leota', 'Sage', 'Kris', 'Minna', 'Abel', 'Kiley', 'Graciela', 'Cammy', 'Mattie', 'Meaghan', 'Gladys', 'Yuki', 'Fletcher'];
const LAST = ['Butt', 'Darakjy', 'Venere', 'Paprocki', 'Foller', 'Morasca', 'Tollner', 'Dilliard', 'Wieser', 'Marrier', 'Amigon', 'Maclead', 'Caldarera', 'Ruta', 'Albares', 'Poquette', 'Garufi', 'Rim', 'Whobrey', 'Flosi'];

/** Avatar with the agent's initials as an inline SVG (no external images). */
function agentAvatar(name: string): string {
  const i = AGENTS.indexOf(name);
  const initials = name.split(' ').map((p) => p[0]).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32"><circle cx="16" cy="16" r="16" fill="${AGENT_COLORS[i] ?? '#71717a'}"/><text x="16" y="20.5" font-family="sans-serif" font-size="12" font-weight="600" fill="#fff" text-anchor="middle">${initials}</text></svg>`;
  return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
}

/** Deterministic sample customers data. */
function buildCustomers(count: number): Customer[] {
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  return Array.from({ length: count }, (_, i) => ({
    id: 1000 + i,
    name: `${FIRST[i % FIRST.length]} ${LAST[(i * 7) % LAST.length]}`,
    country: COUNTRIES[Math.floor(rnd() * COUNTRIES.length)],
    agent: AGENTS[Math.floor(rnd() * AGENTS.length)],
    date: new Date(2015 + Math.floor(rnd() * 5), Math.floor(rnd() * 12), 1 + Math.floor(rnd() * 28)),
    balance: Math.round(rnd() * 100000 * 100) / 100,
    status: STATUSES[Math.floor(rnd() * STATUSES.length)],
    activity: Math.floor(rnd() * 100),
    verified: rnd() > 0.5,
  }));
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  bio: string;
}

@Component({
  selector: 'showcase-table',
  standalone: true,
  imports: [TableComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Table</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'tablePage.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'tablePage.filtering' | transloco" [snippets]="usageFiltering">
        <shk-table
          ariaLabel="Customers"
          [hasShadow]="false"
          [data]="customers"
          [columns]="customerCols()"
          [rowsPerPage]="10"
          [showGridlines]="true"
          stateKey="showcase-customers"
          [showActionRow]="false"
          [globalFilterFields]="['name', 'country', 'agent', 'status']"
          [searchPlaceholder]="'tablePage.searchKeyword' | transloco"
          [emptyMessage]="'tablePage.noCustomers' | transloco"
        />
      </showcase-example>

      <showcase-example [title]="'tablePage.rowSeverity' | transloco" [snippets]="usageMissing">
        <div class="space-y-2">
          <p class="text-xs _shk-text-surface-400">{{ 'tablePage.rowSeverityDesc' | transloco }}</p>
          <div class="flex flex-wrap items-center gap-3">
            @for (item of severityLegend(); track item.severity) {
              <span class="inline-flex items-center gap-1.5 text-xs _shk-text-surface-600">
                <span
                  class="inline-block h-4 w-6 rounded border"
                  [style.background-color]="item.bg"
                  [style.border-color]="item.color"
                ></span>
                {{ item.label }}
              </span>
            }
            <span class="inline-flex items-center gap-1.5 text-xs _shk-text-surface-400">
              · {{ 'tablePage.rowSeverityHint' | transloco }}
            </span>
          </div>
          <shk-table
            ariaLabel="Issues"
            #issuesTable
            [hasShadow]="false"
            [data]="issueUsers()"
            [columns]="validationCols()"
            [rowValidations]="rowValidations"
            [rowActions]="issueRowActions()"
            [rowsPerPage]="5"
            [rowsPerPageOptions]="[5, 10, 25]"
            [headerActions]="issuesHeaderActions()"
          />
        </div>
      </showcase-example>

      <showcase-example [title]="'tablePage.users' | transloco" [snippets]="usageUsers">
        <shk-table
          ariaLabel="Users"
          [hasShadow]="false"
          [data]="users"
          [columns]="cols()"
          [rowsPerPage]="5"
          [rowsPerPageOptions]="[5, 10, 25, 50]"
          [rowActions]="rowActions()"
          [headerActions]="headerActions()"
          [showSearch]="true"
          [searchPlaceholder]="'tablePage.searchUsers' | transloco"
        />
      </showcase-example>

      <showcase-example [title]="'tablePage.selection' | transloco" [snippets]="usageSelection">
        <shk-table
          ariaLabel="Selectable users"
          [hasShadow]="false"
          [data]="selectableUsers()"
          [columns]="cols()"
          [rowsPerPage]="5"
          [rowsPerPageOptions]="[5, 10, 25, 50]"
          [selectable]="true"
          [isRowSelectable]="isUserSelectable"
          [bulkActions]="bulkActions()"
          [(selection)]="selectedUsers"
          [showActionRow]="false"
        />
      </showcase-example>

      <showcase-example [title]="'tablePage.productsTitle' | transloco" [snippets]="usageProducts">
        <shk-table
          ariaLabel="Products"
          [hasShadow]="false"
          [data]="products()"
          [columns]="productCols()"
          [rowsPerPage]="5"
          [rowsPerPageOptions]="[5, 10, 25, 50]"
        />
      </showcase-example>
    </div>
  `,
})
export class TablePage {
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  protected customers = buildCustomers(40);

  protected customerCols = computed<Column[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    const statusSeverity: Record<string, TagSeverity> = {
      unqualified: 'danger',
      qualified: 'success',
      new: 'info',
      negotiation: 'warning',
      renewal: 'secondary',
      proposal: 'contrast',
    };
    return [
      { field: 'name', header: t('tablePage.customer'), minWidth: '12rem', sortable: true, filter: true, filterPlaceholder: t('tablePage.searchByName') },
      { field: 'country', header: t('tablePage.country'), minWidth: '12rem', filter: true, filterPlaceholder: t('tablePage.searchByCountry') },
      {
        field: 'agent',
        header: t('tablePage.agent'),
        minWidth: '14rem',
        filter: true,
        filterType: 'multiselect',
        filterMenuTitle: t('tablePage.agentPicker'),
        filterOptions: AGENTS.map((a) => ({ label: a, value: a, image: agentAvatar(a) })),
        image: (r: Customer) => agentAvatar(r.agent),
      },
      { field: 'date', header: t('tablePage.date'), minWidth: '10rem', filter: true, filterType: 'date', template: 'date' },
      { field: 'balance', header: t('tablePage.balance'), minWidth: '10rem', sortable: true, filter: true, filterType: 'numeric', template: 'currency', currency: 'USD' },
      {
        field: 'status',
        header: t('tablePage.status'),
        minWidth: '12rem',
        filter: true,
        filterType: 'select',
        filterOptions: STATUSES.map((s) => ({ label: t('tablePage.customerStatus.' + s), value: s })),
        template: 'tag',
        tagValue: (r: Customer) => t('tablePage.customerStatus.' + r.status),
        tagSeverity: (r: Customer) => statusSeverity[r.status],
      },
      { field: 'activity', header: t('tablePage.activity'), minWidth: '12rem', filter: true, filterType: 'range', template: 'progress' },
      { field: 'verified', header: t('tablePage.verified'), minWidth: '8rem', filter: true, filterType: 'boolean', template: 'boolean' },
    ];
  });

  usageFiltering: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `customerCols: Column[] = [
  { field: 'name', header: 'Nombre', filter: true, filterPlaceholder: 'Buscar por nombre' }, // texto: modos + reglas
  { field: 'country', header: 'País', filter: true },
  {
    field: 'agent', header: 'Agente', filter: true,
    filterType: 'multiselect', filterMenuTitle: 'Selector de agente',
    filterOptions: agents.map((a) => ({ label: a.name, value: a.name, image: a.avatar })),
    image: (row) => row.avatar,
  },
  { field: 'date', header: 'Fecha', filter: true, filterType: 'date', template: 'date' },
  { field: 'balance', header: 'Saldo', filter: true, filterType: 'numeric', template: 'currency', currency: 'USD' },
  { field: 'status', header: 'Estado', filter: true, filterType: 'select', filterOptions: statuses, template: 'tag', tagSeverity: (r) => severity[r.status] },
  { field: 'activity', header: 'Actividad', filter: true, filterType: 'range', template: 'progress' },
  { field: 'verified', header: 'Verificado', filter: true, filterType: 'boolean', template: 'boolean' },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-table
  [data]="customers"
  [columns]="customerCols"
  [rowsPerPage]="10"
  [showGridlines]="true"
  stateKey="clientes"  <!-- guarda los anchos de columna en localStorage -->
  [globalFilterFields]="['name', 'country', 'agent', 'status']"
  searchPlaceholder="Buscar palabra clave"
/>`,
    },
  ];

  users: User[] = [
    { id: 1, name: 'Ana García', email: 'ana@email.com', role: 'Admin', status: 'Activo', bio: 'Desarrolladora full stack con 8 años de experiencia en Angular, React y Node.js. Líder técnica del equipo de frontend.' },
    { id: 2, name: 'Carlos López', email: 'carlos@email.com', role: 'Editor', status: 'Activo', bio: 'Editor de contenido especializado en documentación técnica y tutoriales de programación para desarrolladores junior.' },
    { id: 3, name: 'María Díaz', email: 'maria@email.com', role: 'Viewer', status: 'Inactivo', bio: 'Viewer con acceso de solo lectura al panel de administración. Cuenta desactivada por cambio de departamento.' },
    { id: 4, name: 'Juan Pérez', email: 'juan@email.com', role: 'Editor', status: 'Activo', bio: 'Responsable de la sección de blog y publicaciones técnicas. Gestiona el calendario editorial semanal.' },
    { id: 5, name: 'Laura Sánchez', email: 'laura@email.com', role: 'Admin', status: 'Pending', bio: 'Administradora en proceso de verificación de identidad. Pendiente de activación completa de permisos de sistema.' },
    { id: 6, name: 'Pedro Ramírez', email: 'pedro@email.com', role: 'Viewer', status: 'Activo', bio: 'Consultor externo con acceso temporal para revisión de métricas del dashboard y reportes de analytics.' },
    { id: 7, name: 'Sofía Torres', email: 'sofia@email.com', role: 'Editor', status: 'Inactivo', bio: 'Ex editora del módulo de productos. Su cuenta fue desactivada tras finalizar el contrato de consultoría.' },
    { id: 8, name: 'Diego Morales', email: 'diego@email.com', role: 'Viewer', status: 'Activo', bio: 'Analista de datos con acceso al módulo de reportes. Especializado en visualización de datos con Chart.js y D3.' },
  ];

  private modalSrv = inject(ModalService);
  private notificationSrv = inject(NotificationService);
  private issuesTable = viewChild.required<TableComponent>('issuesTable');

  protected issuesHeaderActions = computed<TableAction[]>(() => {
    void this.translations();
    return [{ label: this.transloco.translate('tablePage.newUser'), icon: LucidePlus, onClick: () => this.openNewUser() }];
  });

  /** Opens the modal and adds whatever it returns, flagging what's wrong with it. */
  private openNewUser() {
    const t = this.transloco.translate.bind(this.transloco);
    this.modalSrv.open({
      title: t('tablePage.newUser'),
      component: NewUserFormComponent,
      width: '480px',
      onAccept: (payload) => {
        const issues = this.issuesTable().validateRow(payload);
        this.issueUsers.update((users) => [
          ...users,
          { id: Math.max(0, ...users.map((u) => u.id ?? 0)) + 1, status: 'Activo', ...payload },
        ]);
        if (!issues.length) {
          this.notificationSrv.addNotification(t('tablePage.savedOk'), 'success');
          return;
        }
        // The notification follows the worst severity of the row.
        const severity = issues.some((i) => i.severity === 'critical')
          ? 'error'
          : issues.some((i) => i.severity === 'moderate')
            ? 'warning'
            : 'info';
        this.notificationSrv.addNotification(
          t('tablePage.savedWithIssues', { issues: issues.map((i) => i.message ?? i.field).join(' · ') }),
          severity,
        );
      },
    });
  }

  protected issueUsers = signal<Partial<User>[]>([
    { id: 1, name: 'Ana García', email: 'ana@email.com', role: 'Admin', status: 'Activo' },
    { id: 2, name: '', email: 'carlos@email.com', role: 'Editor', status: 'Activo' }, // critical
    { id: 3, name: 'María Díaz', email: '', role: 'Viewer', status: 'Inactivo' }, // moderate
    { id: 4, name: 'Juan Pérez', email: 'juan@email.com', role: '', status: 'Activo' }, // low
    { id: 5, name: '', email: 'laura@email.com', role: '', status: 'Pending' }, // critical wins
    { id: 6, name: 'Pedro Ramírez', email: 'pedro@email.com', role: 'Viewer', status: 'Activo' },
  ]);

  /**
   * One rule per payload field: the key is the field, the rule is the
   * condition that makes the row a problem and its severity.
   */
  protected rowValidations: Record<string, RowValidation> = {
    name: {
      condition: (value) => !String(value ?? '').trim(),
      severity: 'critical',
      message: 'tablePage.validation.nameRequired',
    },
    email: {
      condition: (value) => !String(value ?? '').trim(),
      severity: 'moderate',
      message: 'tablePage.validation.emailRequired',
      messageParams: (value, row) => ({ name: row.name || '—' }),
    },
    role: {
      condition: (value) => !value,
      severity: 'low',
      message: 'tablePage.validation.roleRecommended',
    },
  };

  /** Color legend of the demo: the same tone the row gets painted with. */
  protected severityLegend = computed(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      {
        severity: 'low',
        color: 'var(--shk-info-600)',
        bg: 'color-mix(in srgb, var(--shk-info-600) 22%, transparent)',
        label: t('tablePage.severity.low'),
      },
      {
        severity: 'moderate',
        color: 'var(--shk-warning-400)',
        bg: 'color-mix(in srgb, var(--shk-warning-400) 32%, transparent)',
        label: t('tablePage.severity.moderate'),
      },
      {
        severity: 'critical',
        color: 'var(--shk-error-500)',
        bg: 'color-mix(in srgb, var(--shk-error-500) 20%, transparent)',
        label: t('tablePage.severity.critical'),
      },
    ];
  });

  /** Demo row actions: the severity indicator sits before them. */
  protected issueRowActions = computed<RowAction[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      {
        label: t('tablePage.edit'),
        icon: LucidePencil,
        onClick: (row: User) => alert(t('tablePage.editAlert', { name: row.name || '—' })),
      },
      {
        label: t('tablePage.delete'),
        icon: LucideTrash2,
        onClick: (row: User) => alert(t('tablePage.deleteAlert', { name: row.name || '—' })),
        class: 'text-red-600 dark:text-red-400',
      },
    ];
  });

  protected validationCols = computed<Column[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      { field: 'id', header: 'ID', width: '70px' },
      { field: 'name', header: t('tablePage.name') },
      { field: 'email', header: 'Email' },
      { field: 'role', header: t('tablePage.role') },
      {
        field: 'status',
        header: t('tablePage.status'),
        template: 'tag',
        tagValue: (r: User) => t('tablePage.statuses.' + r.status),
        tagSeverity: (r: User) => (r.status === 'Activo' ? 'success' : r.status === 'Inactivo' ? 'danger' : 'warning'),
      },
    ];
  });

  usageMissing: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `// One rule per payload field: the key is the field (dot paths allowed).
rowValidations: Record<string, RowValidation> = {
  name:  { condition: (value) => !String(value ?? '').trim(), severity: 'critical', message: 'users.nameRequired' },
  email: { condition: (value) => !String(value ?? '').trim(), severity: 'moderate',
           message: 'users.emailRequired', messageParams: (value, row) => ({ name: row.name || '—' }) },
  role:  { condition: (value) => !value, severity: 'low', message: 'users.roleRecommended' },
};`,
    },
    {
      file: 'app.component.html',
      code: `<!-- The severity indicator sits in the actions column, before the row actions. -->
<shk-table #table [data]="users()" [columns]="cols"
           [rowValidations]="rowValidations" [rowActions]="rowActions" />`,
    },
    {
      file: 'modal (onAccept)',
      code: `this.modalSrv.open({
  title: 'Nuevo usuario',
  component: NewUserFormComponent, // emite submitSuccess.emit(form.getRawValue())
  onAccept: (payload) => {
    const issues = this.table().validateRow(payload); // [{ field, severity, message }]
    this.users.update((u) => [...u, payload]);        // la fila queda pintada por severidad
    if (issues.length) this.notify(issues.map((i) => i.message).join(' · '), 'warning');
  },
});`,
    },
  ];

  protected selectableUsers = signal<User[]>([...this.users]);
  protected selectedUsers = signal<User[]>([]);
  protected isUserSelectable = (row: User) => row.role !== 'Admin';

  protected bulkActions = computed<BulkAction[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      {
        label: t('tablePage.exportSelected'),
        icon: LucideDownload,
        onClick: (rows: User[]) => alert(t('tablePage.bulkExportAlert', { count: rows.length })),
      },
      {
        label: t('tablePage.deleteSelected'),
        icon: LucideTrash2,
        class: '!bg-red-600 hover:!bg-red-700',
        onClick: (rows: User[]) => {
          if (!confirm(t('tablePage.bulkDeleteAlert', { count: rows.length, names: rows.map((r) => r.name).join(', ') }))) return;
          const ids = new Set(rows.map((r) => r.id));
          this.selectableUsers.update((users) => users.filter((u) => !ids.has(u.id)));
        },
      },
    ];
  });

  protected cols = computed<Column[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      { field: 'id', header: 'ID', width: '70px', sortable: true },
      { field: 'name', header: t('tablePage.name'), sortable: true, filter: true },
      { field: 'email', header: 'Email', sortable: true, filter: true },
      {
        field: 'role',
        header: t('tablePage.role'),
        sortable: true,
        filter: true,
        filterType: 'select',
        filterOptions: [
          { label: t('tablePage.roleAdmin'), value: 'Admin' },
          { label: t('tablePage.roleEditor'), value: 'Editor' },
          { label: t('tablePage.roleViewer'), value: 'Viewer' },
        ],
      },
      {
        field: 'status',
        header: t('tablePage.status'),
        template: 'tag',
        tagValue: (r: User) => this.transloco.translate('tablePage.statuses.' + r.status),
        tagSeverity: (r: User) =>
          r.status === 'Activo' ? 'success' : r.status === 'Inactivo' ? 'danger' : 'warning',
      },
      { field: 'bio', header: 'Biografía', width: '280px' },
    ];
  });

  protected productCols = computed<Column[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      { field: 'id', header: '#', width: '60px' },
      { field: 'product', header: t('tablePage.product'), sortable: true },
      { field: 'price', header: t('tablePage.price'), sortable: true },
      { field: 'stock', header: t('tablePage.stock'), sortable: true },
      { field: 'category', header: t('tablePage.category') },
    ];
  });

  protected products = computed(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      { id: 1, product: t('tablePage.products.laptop'), price: '$1,299', stock: 15, category: t('tablePage.products.electronics') },
      { id: 2, product: t('tablePage.products.monitor'), price: '$599', stock: 8, category: t('tablePage.products.electronics') },
      { id: 3, product: t('tablePage.products.keyboard'), price: '$149', stock: 42, category: t('tablePage.products.accessories') },
      { id: 4, product: t('tablePage.products.mouse'), price: '$79', stock: 33, category: t('tablePage.products.accessories') },
      { id: 5, product: t('tablePage.products.headphones'), price: '$249', stock: 21, category: t('tablePage.products.audio') },
    ];
  });

  protected rowActions = computed<RowAction[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      { label: t('tablePage.view'), icon: LucideEye, onClick: (row) => alert(t('tablePage.viewAlert', { name: row.name })) },
      { label: t('tablePage.edit'), icon: LucidePencil, onClick: (row) => alert(t('tablePage.editAlert', { name: row.name })) },
      { label: t('tablePage.delete'), icon: LucideTrash2, onClick: (row) => alert(t('tablePage.deleteAlert', { name: row.name })) },
      {
        label: t('tablePage.dynamicStatus'),
        icon: (row: any) => (row.status === 'Activo' ? LucideCheck : LucideX),
        onClick: (row) => alert(t('tablePage.statusAlert', { name: row.name })),
      },
      { label: 'Copiar', icon: LucideCopy, onClick: (row) => alert('Copiar: ' + row.name) },
      { label: 'Exportar', icon: LucideDownload, onClick: (row) => alert('Exportar: ' + row.name) },
      { label: 'Compartir', icon: LucideShare2, onClick: (row) => alert('Compartir: ' + row.name) },
      { label: 'Reportar', icon: LucideFlag, onClick: (row) => alert('Reportar: ' + row.name) },
    ];
  });

  protected headerActions = computed<TableAction[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      { label: t('tablePage.newUser'), icon: LucidePlus, onClick: () => alert(t('tablePage.createUser')) },
    ];
  });

  usageUsers: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `// 8 row actions para demostrar el dropdown de "más opciones"
rowActions: RowAction[] = [
  { label: 'Ver', icon: LucideEye, onClick: (row) => this.view(row) },
  { label: 'Editar', icon: LucidePencil, onClick: (row) => this.edit(row) },
  { label: 'Eliminar', icon: LucideTrash2, onClick: (row) => this.remove(row) },
  { label: 'Estado', icon: (row) => row.status === 'Activo' ? LucideCheck : LucideX, onClick: (row) => this.toggle(row) },
  { label: 'Copiar', icon: LucideCopy, onClick: (row) => this.copy(row) },
  { label: 'Exportar', icon: LucideDownload, onClick: (row) => this.export(row) },
  { label: 'Compartir', icon: LucideShare2, onClick: (row) => this.share(row) },
  { label: 'Reportar', icon: LucideFlag, onClick: (row) => this.report(row) },
];
// → Se muestran los primeros 4 y el resto en dropdown ⋮`,
    },
    {
      file: 'app.component.html',
      code: `<shk-table
  [data]="users"
  [columns]="cols"
  [rowsPerPage]="5"
  [rowsPerPageOptions]="[5, 10, 25, 50]"
  [rowActions]="rowActions"
  [headerActions]="headerActions"
  [showSearch]="true"
  searchPlaceholder="Buscar usuarios..."
/>`,
    },
  ];

  usageSelection: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `selectedUsers = signal<User[]>([]);
isUserSelectable = (row: User) => row.role !== 'Admin';

bulkActions: BulkAction[] = [
  { label: 'Exportar', icon: LucideDownload, onClick: (rows) => this.export(rows) },
  {
    label: 'Eliminar',
    icon: LucideTrash2,
    class: '!bg-red-600 hover:!bg-red-700',
    onClick: (rows) => this.deleteMany(rows), // al quitar filas de [data] se limpian de la selección
  },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-table
  [data]="users()"
  [columns]="cols"
  [selectable]="true"
  dataKey="id"
  [isRowSelectable]="isUserSelectable"
  [bulkActions]="bulkActions"
  [(selection)]="selectedUsers"
/>`,
    },
  ];

  usageProducts: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `productCols: Column[] = [
  { field: 'id', header: '#', width: '60px' },
  { field: 'product', header: 'Producto', sortable: true },
  { field: 'price', header: 'Precio', sortable: true },
  { field: 'stock', header: 'Stock', sortable: true },
  { field: 'category', header: 'Categoría' },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-table [data]="products" [columns]="productCols" [rowsPerPage]="5" [rowsPerPageOptions]="[5, 10, 25, 50]" />`,
    },
  ];
}
