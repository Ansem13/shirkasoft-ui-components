import { Component } from '@angular/core';
import { TableComponent, Column, TableAction, RowAction } from '@shirkasoft/ui-components';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
}

@Component({
  selector: 'showcase-table',
  standalone: true,
  imports: [TableComponent, ShowcaseUsage],
  template: `
    <div class="max-w-5xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Table</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Tabla con paginación, sorting, filtros, búsqueda y acciones.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Usuarios</h3>
        <shk-table
          [data]="users"
          [columns]="cols"
          [rowsPerPage]="5"
          [rowActions]="rowActions"
          [headerActions]="headerActions"
          [showSearch]="true"
          searchPlaceholder="Buscar usuarios..."
        />
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Productos</h3>
        <shk-table
          [data]="products"
          [columns]="productCols"
          [rowsPerPage]="5"
        />
      </section>
    </div>
  `,
})
export class TablePage {
  cols: Column[] = [
    { field: 'id', header: 'ID', width: '70px', sortable: true },
    { field: 'name', header: 'Nombre', sortable: true, filter: true },
    { field: 'email', header: 'Email', sortable: true, filter: true },
    { field: 'role', header: 'Rol', sortable: true, filter: true, filterType: 'select', filterOptions: [
      { label: 'Admin', value: 'Admin' },
      { label: 'Editor', value: 'Editor' },
      { label: 'Viewer', value: 'Viewer' },
    ]},
    { field: 'status', header: 'Estado', template: 'tag', tagValue: (r: User) => r.status, tagSeverity: (r: User) => r.status === 'Activo' ? 'success' : r.status === 'Inactivo' ? 'danger' : 'warn' },
  ];

  users: User[] = [
    { id: 1, name: 'Ana García', email: 'ana@email.com', role: 'Admin', status: 'Activo' },
    { id: 2, name: 'Carlos López', email: 'carlos@email.com', role: 'Editor', status: 'Activo' },
    { id: 3, name: 'María Díaz', email: 'maria@email.com', role: 'Viewer', status: 'Inactivo' },
    { id: 4, name: 'Juan Pérez', email: 'juan@email.com', role: 'Editor', status: 'Activo' },
    { id: 5, name: 'Laura Sánchez', email: 'laura@email.com', role: 'Admin', status: 'Pending' },
    { id: 6, name: 'Pedro Ramírez', email: 'pedro@email.com', role: 'Viewer', status: 'Activo' },
    { id: 7, name: 'Sofía Torres', email: 'sofia@email.com', role: 'Editor', status: 'Inactivo' },
    { id: 8, name: 'Diego Morales', email: 'diego@email.com', role: 'Viewer', status: 'Activo' },
  ];

  productCols: Column[] = [
    { field: 'id', header: '#', width: '60px' },
    { field: 'product', header: 'Producto', sortable: true },
    { field: 'price', header: 'Precio', sortable: true },
    { field: 'stock', header: 'Stock', sortable: true },
    { field: 'category', header: 'Categoría' },
  ];

  products = [
    { id: 1, product: 'Laptop Pro', price: '$1,299', stock: 15, category: 'Electrónica' },
    { id: 2, product: 'Monitor 4K', price: '$599', stock: 8, category: 'Electrónica' },
    { id: 3, product: 'Teclado Mecánico', price: '$149', stock: 42, category: 'Accesorios' },
    { id: 4, product: 'Mouse Inalámbrico', price: '$79', stock: 33, category: 'Accesorios' },
    { id: 5, product: 'Audífonos BT', price: '$249', stock: 21, category: 'Audio' },
  ];

  rowActions: RowAction[] = [
    { label: 'Editar', icon: 'edit', onClick: (row) => alert(`Editar: ${row.name}`) },
    { label: 'Eliminar', icon: 'delete', onClick: (row) => alert(`Eliminar: ${row.name}`) },
  ];

  headerActions: TableAction[] = [
    { label: 'Nuevo usuario', icon: 'plus', onClick: () => alert('Crear nuevo usuario') },
  ];

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { TableComponent, Column, RowAction, TableAction } from 'shirkasoft-ui-components';

@Component({
  // ...
  imports: [TableComponent],
})
export class AppComponent {
  cols: Column[] = [
    { field: 'name', header: 'Nombre', sortable: true, filter: true },
    { field: 'email', header: 'Email' },
  ];
  users = [{ name: 'Ana García', email: 'ana@email.com' }];
  rowActions: RowAction[] = [
    { label: 'Editar', icon: 'edit', onClick: (row) => this.edit(row) },
  ];
}`,
    },
    {
      file: 'app.component.html',
      code: `<shk-table
  [data]="users"
  [columns]="cols"
  [rowsPerPage]="5"
  [rowActions]="rowActions"
  [headerActions]="headerActions"
  [showSearch]="true"
  searchPlaceholder="Buscar..."
/>`,
    },
  ];
}