import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  BreadcrumbComponent,
  BreadcrumbItem,
  BreadcrumbService,
  ButtonComponent,
} from '@shirkasoft/ui-components';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-breadcrumb',
  standalone: true,
  imports: [
    CommonModule,
    BreadcrumbComponent,
    ButtonComponent,
    ShowcaseExample,
  ],
  template: `
    <div class="max-w-5xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Breadcrumb
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Indicador de ruta jerárquica con soporte de enlaces y separadores personalizables.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example title="Básico" [snippets]="snippetsBasic" layout="inline">
          <shk-breadcrumb [items]="basicItems" />
        </showcase-example>

        <showcase-example title="Sin servicio (items estáticos)" [snippets]="snippetsStatic" layout="inline">
          <shk-breadcrumb [items]="staticItems" [useService]="false" />
        </showcase-example>

        <showcase-example title="Separadores" [snippets]="snippetsSeparators">
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <span class="text-xs _shk-text-surface-400 w-16 shrink-0">chevron</span>
              <shk-breadcrumb [items]="basicItems" separator="chevron" />
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs _shk-text-surface-400 w-16 shrink-0">slash</span>
              <shk-breadcrumb [items]="basicItems" separator="slash" />
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs _shk-text-surface-400 w-16 shrink-0">arrow</span>
              <shk-breadcrumb [items]="basicItems" separator="arrow" />
            </div>
          </div>
        </showcase-example>

        <showcase-example title="Rutas largas" [snippets]="snippetsLong" layout="inline">
          <shk-breadcrumb [items]="longItems" />
        </showcase-example>

        <showcase-example
          title="Con BreadcrumbService (dinámico)"
          [snippets]="snippetsService"
        >
          <div class="space-y-3 w-full">
            <shk-breadcrumb />
            <div class="flex flex-wrap gap-2">
              <shk-button
                label="Inicio"
                size="small"
                severity="secondary"
                (onClick)="setBreadcrumbs('home')"
              />
              <shk-button
                label="Proveedores"
                size="small"
                severity="secondary"
                (onClick)="setBreadcrumbs('suppliers')"
              />
              <shk-button
                label="Detalle"
                size="small"
                severity="secondary"
                (onClick)="setBreadcrumbs('detail')"
              />
              <shk-button
                label="Limpiar"
                size="small"
                severity="secondary"
                (onClick)="clearBreadcrumbs()"
              />
            </div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class BreadcrumbPage {
  private readonly breadcrumbService = inject(BreadcrumbService);

  basicItems: BreadcrumbItem[] = [
    { label: 'Inicio', route: '/' },
    { label: 'Administración', route: '/admin' },
    { label: 'Proveedores' },
  ];

  staticItems: BreadcrumbItem[] = [
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Configuración', route: '/settings' },
    { label: 'Usuarios', route: '/settings/users' },
    { label: 'Perfil' },
  ];

  longItems: BreadcrumbItem[] = [
    { label: 'Inicio', route: '/' },
    { label: 'Administración', route: '/admin' },
    { label: 'Contratación', route: '/admin/contracting' },
    { label: 'Ofertas', route: '/admin/contracting/offers' },
    { label: 'Guía de oferta', route: '/admin/contracting/offers/guide' },
    { label: 'Temporada 2025 / Detalle' },
  ];

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" />`,
    },
    {
      file: 'app.component.ts',
      code: `items: BreadcrumbItem[] = [
  { label: 'Inicio', route: '/' },
  { label: 'Administración', route: '/admin' },
  { label: 'Proveedores' },
];`,
    },
  ];

  snippetsSeparators: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" separator="chevron" />
<shk-breadcrumb [items]="items" separator="slash" />
<shk-breadcrumb [items]="items" separator="arrow" />`,
    },
  ];

  snippetsStatic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" [useService]="false" />`,
    },
  ];

  snippetsService: ShowcaseSnippet[] = [
    {
      file: 'layout.component.html',
      code: `<shk-breadcrumb />`,
    },
    {
      file: 'feature.component.ts',
      code: `private breadcrumbService = inject(BreadcrumbService);

ngOnInit() {
  this.breadcrumbService.set([
    { label: 'Inicio', route: '/' },
    { label: 'Proveedores', route: '/admin/suppliers' },
    { label: this.supplierName },
  ]);
}`,
    },
  ];

  snippetsLong: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" />`,
    },
  ];

  setBreadcrumbs(kind: 'home' | 'suppliers' | 'detail'): void {
    if (kind === 'home') {
      this.breadcrumbService.set([{ label: 'Inicio', route: '/' }]);
    } else if (kind === 'suppliers') {
      this.breadcrumbService.set([
        { label: 'Inicio', route: '/' },
        { label: 'Administración', route: '/admin' },
        { label: 'Proveedores', route: '/admin/suppliers' },
      ]);
    } else {
      this.breadcrumbService.set([
        { label: 'Inicio', route: '/' },
        { label: 'Administración', route: '/admin' },
        { label: 'Proveedores', route: '/admin/suppliers' },
        { label: 'Hotel Playa Azul' },
      ]);
    }
  }

  clearBreadcrumbs(): void {
    this.breadcrumbService.clear();
  }
}
