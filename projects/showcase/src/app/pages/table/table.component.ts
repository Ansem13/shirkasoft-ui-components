import { Component, computed, inject, signal } from '@angular/core';
import { TableComponent, Column, TableAction, RowAction, BulkAction } from '@shirkasoft/ui-components/table';


import { LucideEye, LucidePencil, LucideTrash2, LucideCheck, LucideX, LucidePlus, LucideCopy, LucideDownload, LucideShare2, LucideFlag } from '@lucide/angular';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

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
    <div class="max-w-5xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Table</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'tablePage.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'tablePage.users' | transloco" [snippets]="usageUsers">
        <shk-table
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

      <showcase-example [title]="'tablePage.products' | transloco" [snippets]="usageProducts">
        <shk-table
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
