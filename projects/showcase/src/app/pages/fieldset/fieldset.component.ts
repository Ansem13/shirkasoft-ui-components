import { Component, inject, signal } from '@angular/core';
import {
  FieldsetComponent,
  FieldsetHeaderAction,
  TableComponent,
  Column,
  NotificationService,
} from '@shirkasoft/ui-components';
import { LucideInfo, LucidePencil, LucidePlus } from '@lucide/angular';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-fieldset',
  standalone: true,
  imports: [FieldsetComponent, TableComponent, ShowcaseExample],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Fieldset</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Contenedor colapsable con leyenda, badge, acciones y contenido proyectado.
          Colapsado por defecto (cambiable con <code class="_shk-text-primary">[collapsed]</code>).
        </p>
      </div>

      <showcase-example title="Colapsados por defecto" [snippets]="usageCollapsed">
        <div class="space-y-4">
          <shk-fieldset legend="Excursiones" badge="2">
            <shk-table [data]="excursions" [columns]="excursionColumns" [hasShadow]="false" emptyMessage="Sin excursiones" />
          </shk-fieldset>

          <shk-fieldset legend="Temporadas" badge="1">
            <shk-table [data]="seasons" [columns]="seasonColumns" [hasShadow]="false" emptyMessage="Sin temporadas" />
          </shk-fieldset>
        </div>
      </showcase-example>

      <showcase-example title="Expandido por defecto" [snippets]="usageExpanded">
        <shk-fieldset legend="Datos generales" [collapsed]="false" [icon]="LucideInfo">
          <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)] leading-relaxed">
            Contenido visible desde el inicio. Puedes proyectar cualquier contenido: formularios,
            tablas, gráficos u otros componentes.
          </p>
        </shk-fieldset>
      </showcase-example>

      <showcase-example title="No colapsable" [snippets]="usageNotToggleable">
        <shk-fieldset legend="Términos y condiciones" [toggleable]="false" [showToggleIcon]="false">
          <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)] leading-relaxed">
            Este fieldset no se puede colapsar: no hay icono ni es posible hacer clic en la cabecera.
          </p>
        </shk-fieldset>
      </showcase-example>

      <showcase-example title="Badge, acciones y binding bidireccional" [snippets]="usageActions">
        <div class="space-y-4">
          <shk-fieldset
            legend="Proveedores"
            badge="3"
            [headerActions]="headerActions"
            [(collapsed)]="controlCollapsed"
          >
            <ul class="space-y-1 text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)]">
              <li>· AeroBus S.A.</li>
              <li>· Palace Hotels</li>
              <li>· Madrid Walks</li>
            </ul>
          </shk-fieldset>
          <div class="flex items-center gap-2 text-xs _shk-text-surface-500 dark:[color:var(--shk-surface-500)]">
            <span>Estado:</span>
            <span class="font-semibold _shk-text-primary">{{ controlCollapsed() ? 'colapsado' : 'expandido' }}</span>
            <button
              type="button"
              (click)="controlCollapsed.set(!controlCollapsed())"
              class="px-2 py-1 rounded-md text-xs font-medium border _shk-border _shk-text-surface-700 dark:[color:var(--shk-surface-700)] hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] transition-colors"
            >
              Alternar desde fuera
            </button>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
})
export class FieldsetPage {
  private notificationSrv = inject(NotificationService);
  protected LucideInfo = LucideInfo;

  controlCollapsed = signal(true);

  excursions = [
    { name: 'Paseo por el Retiro', description: 'Tour guiado por el parque', min_pax: 2, max_pax: 20 },
    { name: 'Toledo clásico', description: 'Excursión de día completo', min_pax: 4, max_pax: 30 },
  ];

  seasons = [{ code: 'ALTA', start_date: '2026-06-01', end_date: '2026-09-30' }];

  excursionColumns: Column[] = [
    { field: 'name', header: 'Nombre' },
    { field: 'description', header: 'Descripción' },
    { field: 'min_pax', header: 'Mín. pax' },
    { field: 'max_pax', header: 'Máx. pax' },
  ];

  seasonColumns: Column[] = [
    { field: 'code', header: 'Código' },
    { field: 'start_date', header: 'Inicio' },
    { field: 'end_date', header: 'Fin' },
  ];

  headerActions: FieldsetHeaderAction[] = [
    {
      label: 'Añadir proveedor',
      icon: LucidePlus,
      onClick: () => this.notify('Añadir proveedor'),
    },
    {
      label: 'Editar',
      icon: LucidePencil,
      onClick: () => this.notify('Editar proveedores'),
    },
  ];

  usageCollapsed: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-fieldset legend="Excursiones" badge="2">
  <shk-table [data]="excursions" [columns]="columns" [hasShadow]="false" />
</shk-fieldset>`,
    },
  ];

  usageExpanded: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-fieldset legend="Datos generales" [collapsed]="false" [icon]="LucideInfo">
  <p>Contenido visible desde el inicio.</p>
</shk-fieldset>`,
    },
  ];

  usageNotToggleable: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-fieldset legend="Términos y condiciones" [toggleable]="false" [showToggleIcon]="false">
  <p>Este fieldset no se puede colapsar.</p>
</shk-fieldset>`,
    },
  ];

  usageActions: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-fieldset
  legend="Proveedores"
  badge="3"
  [headerActions]="headerActions"
  [(collapsed)]="controlCollapsed"
>
  <ul>...</ul>
</shk-fieldset>

<!-- Estado enlazado -->
<span>{{ controlCollapsed() ? 'colapsado' : 'expandido' }}</span>`,
    },
    {
      file: 'app.component.ts',
      code: `import { FieldsetComponent, FieldsetHeaderAction } from '@shirkasoft/ui-components';
import { LucidePlus, LucidePencil } from '@lucide/angular';

controlCollapsed = signal(true);

headerActions: FieldsetHeaderAction[] = [
  { label: 'Añadir proveedor', icon: LucidePlus, onClick: () => this.addSupplier() },
  { label: 'Editar', icon: LucidePencil, onClick: () => this.edit() },
];`,
    },
  ];

  private notify(message: string) {
    this.notificationSrv.addNotification(message, 'success');
  }
}
