import { Component, computed, inject, signal } from '@angular/core';
import { FieldsetComponent, FieldsetHeaderAction } from '@shirkasoft/ui-components/fieldset';

import { NotificationService } from '@shirkasoft/ui-components/notification';

import { TableComponent, Column } from '@shirkasoft/ui-components/table';


import { LucideInfo, LucidePencil, LucidePlus } from '@shirkasoft/ui-components/icons';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-fieldset',
  standalone: true,
  imports: [FieldsetComponent, TableComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Fieldset</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          {{ 'fieldset.desc' | transloco }}
        </p>
      </div>

      <showcase-example [title]="'fieldset.collapsedByDefault' | transloco" [snippets]="usageCollapsed">
        <div class="space-y-4">
          <shk-fieldset [legend]="'fieldset.excursions' | transloco" badge="2">
            <shk-table [data]="excursions()" [columns]="excursionColumns()" [hasShadow]="false" [emptyMessage]="'fieldset.noExcursions' | transloco" />
          </shk-fieldset>

          <shk-fieldset [legend]="'fieldset.seasons' | transloco" badge="1">
            <shk-table [data]="seasons" [columns]="seasonColumns()" [hasShadow]="false" [emptyMessage]="'fieldset.noSeasons' | transloco" />
          </shk-fieldset>
        </div>
      </showcase-example>

      <showcase-example [title]="'fieldset.expandedByDefault' | transloco" [snippets]="usageExpanded">
        <shk-fieldset [legend]="'fieldset.generalData' | transloco" [collapsed]="false" [icon]="LucideInfo">
          <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)] leading-relaxed">
            {{ 'fieldset.expandedContent' | transloco }}
          </p>
        </shk-fieldset>
      </showcase-example>

      <showcase-example [title]="'fieldset.notToggleable' | transloco" [snippets]="usageNotToggleable">
        <shk-fieldset [legend]="'fieldset.terms' | transloco" [toggleable]="false" [showToggleIcon]="false">
          <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)] leading-relaxed">
            {{ 'fieldset.notCollapsible' | transloco }}
          </p>
        </shk-fieldset>
      </showcase-example>

      <showcase-example [title]="'fieldset.badgeActions' | transloco" [snippets]="usageActions">
        <div class="space-y-4">
          <shk-fieldset
            [legend]="'fieldset.suppliers' | transloco"
            badge="3"
            [headerActions]="headerActions()"
            [(collapsed)]="controlCollapsed"
          >
            <ul class="space-y-1 text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)]">
              <li>· AeroBus S.A.</li>
              <li>· Palace Hotels</li>
              <li>· Madrid Walks</li>
            </ul>
          </shk-fieldset>
          <div class="flex items-center gap-2 text-xs _shk-text-surface-500 dark:[color:var(--shk-surface-500)]">
            <span>{{ 'fieldset.status' | transloco }}</span>
            <span class="font-semibold _shk-text-primary">
              {{ controlCollapsed() ? ('fieldset.collapsed' | transloco) : ('fieldset.expanded' | transloco) }}
            </span>
            <button
              type="button"
              (click)="controlCollapsed.set(!controlCollapsed())"
              class="px-2 py-1 rounded-md text-xs font-medium border _shk-border _shk-text-surface-700 dark:[color:var(--shk-surface-700)] hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] transition-colors"
            >
              {{ 'fieldset.toggleOutside' | transloco }}
            </button>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
})
export class FieldsetPage {
  private notificationSrv = inject(NotificationService);
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });
  protected LucideInfo = LucideInfo;

  controlCollapsed = signal(true);

  private rawExcursions = [
    { name: 'fieldset.excursionRows.retiro', description: 'fieldset.excursionRows.retiroDesc', min_pax: 2, max_pax: 20 },
    { name: 'fieldset.excursionRows.toledo', description: 'fieldset.excursionRows.toledoDesc', min_pax: 4, max_pax: 30 },
  ];

  protected excursions = computed(() => {
    void this.translations();
    return this.rawExcursions.map((e) => ({
      ...e,
      name: this.transloco.translate(e.name),
      description: this.transloco.translate(e.description),
    }));
  });

  seasons = [{ code: 'ALTA', start_date: '2026-06-01', end_date: '2026-09-30' }];

  protected excursionColumns = computed<Column[]>(() => {
    void this.translations();
    return [
      { field: 'name', header: this.transloco.translate('fieldset.cols.name') },
      { field: 'description', header: this.transloco.translate('fieldset.cols.description') },
      { field: 'min_pax', header: this.transloco.translate('fieldset.cols.minPax') },
      { field: 'max_pax', header: this.transloco.translate('fieldset.cols.maxPax') },
    ];
  });

  protected seasonColumns = computed<Column[]>(() => {
    void this.translations();
    return [
      { field: 'code', header: this.transloco.translate('fieldset.cols.code') },
      { field: 'start_date', header: this.transloco.translate('fieldset.cols.start') },
      { field: 'end_date', header: this.transloco.translate('fieldset.cols.end') },
    ];
  });

  protected headerActions = computed<FieldsetHeaderAction[]>(() => {
    void this.translations();
    return [
      {
        label: this.transloco.translate('fieldset.addSupplier'),
        icon: LucidePlus,
        onClick: () => this.notify(this.transloco.translate('fieldset.addSupplier')),
      },
      {
        label: this.transloco.translate('fieldset.edit'),
        icon: LucidePencil,
        onClick: () => this.notify(this.transloco.translate('fieldset.editSuppliers')),
      },
    ];
  });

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
      code: `import { FieldsetComponent, FieldsetHeaderAction } from '@shirkasoft/ui-components/fieldset';


import { LucidePlus, LucidePencil } from '@shirkasoft/ui-components/icons';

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
