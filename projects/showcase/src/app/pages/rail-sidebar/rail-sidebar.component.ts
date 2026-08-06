import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RailSidebarComponent, RailSidebarSection } from '@shirkasoft/ui-components';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-rail-sidebar',
  standalone: true,
  imports: [CommonModule, RailSidebarComponent, ShowcaseExample],
  template: `
    <div class="max-w-5xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Rail Sidebar
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Rail de iconos por sección + panel de menú con subgrupos expandibles, toggle de idioma,
          logout y colapso.
        </p>
      </div>

      <showcase-example title="Rail SideBar" [snippets]="usage">
        <div
          class="rounded-xl border _shk-border dark:[border-color:var(--shk-surface-200)] overflow-hidden flex"
        >
          <shk-rail-sidebar
            [sections]="sections"
            [activeUrl]="activeUrl()"
            [(activeSectionKey)]="activeSectionKey"
            [(collapsed)]="collapsed"
            activeLang="es"
            appName=" Shirkasoft UI Components"
            logo="/logo-sh.png"
            class="h-[560px]"
            (sectionSelected)="onSectionSelected($event)"
            (itemClick)="onItemClick($event)"
          ></shk-rail-sidebar>
          <div class="flex-1 p-6">
            <p class="text-sm _shk-text-surface-400">
              Sección:
              <span
                class="font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >{{ activeSectionKey() }}</span
              >
            </p>
            <p class="text-sm _shk-text-surface-400 mt-1">
              Colapsado:
              <span
                class="font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >{{ collapsed() ? 'sí' : 'no' }}</span
              >
            </p>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
  styles: [
    `
      :host ::ng-deep shk-rail-sidebar {
        display: block;
      }
    `,
  ],
})
export class RailSidebarPage {
  collapsed = signal(false);
  activeSectionKey = signal('dashboard');
  activeUrl = signal('/admin/dashboard');

  sections: RailSidebarSection[] = [
    {
      key: 'dashboard',
      label: 'Dashboard',
      icon: 'chart-pie',
      routerLink: '/admin/dashboard',
      matchPrefixes: ['/admin/dashboard'],
      items: [
        { id: 'general', label: 'General', icon: 'chart-pie', routerLink: '/admin/dashboard' },
        {
          id: 'diagnosis',
          label: 'Diagnóstico',
          icon: 'chart-line',
          routerLink: '/admin/dashboard/diagnosis',
        },
      ],
    },
    {
      key: 'contracting',
      label: 'Contratos',
      icon: 'briefcase',
      routerLink: '/admin/contracting',
      matchPrefixes: ['/admin/contracting', '/admin/suppliers', '/admin/contract-gamas'],
      items: [
        { id: 'suppliers', label: 'Proveedores', icon: 'truck', routerLink: '/admin/suppliers' },
        {
          id: 'contracts',
          label: 'Contratos',
          icon: 'file-contract',
          children: [
            {
              id: 'contracts-list',
              label: 'Listado',
              icon: 'file-text',
              routerLink: '/admin/contracting/contracts',
            },
            {
              id: 'contracts-offers',
              label: 'Ofertas',
              icon: 'tags',
              routerLink: '/admin/contracting/ofertas',
            },
          ],
        },
        {
          id: 'tour-packages',
          label: 'Paquetes Turísticos',
          icon: 'package',
          routerLink: '/admin/contracting/tour-packages',
        },
      ],
    },
    {
      key: 'revenue',
      label: 'Revenue Intelligence',
      icon: 'dollar-sign',
      routerLink: '/admin/revenue/dashboard',
      matchPrefixes: ['/admin/revenue'],
      items: [
        {
          id: 'revenue-dashboard',
          label: 'Dashboard',
          icon: 'chart-pie',
          routerLink: '/admin/revenue/dashboard',
        },
        {
          id: 'revenue-cost',
          label: 'Config. Costes',
          icon: 'wallet',
          routerLink: '/admin/revenue/cost-config',
        },
        {
          id: 'revenue-rules',
          label: 'Reglas de Margen',
          icon: 'percent',
          routerLink: '/admin/revenue/profit-rules',
        },
        {
          id: 'revenue-sim',
          label: 'Simulador',
          icon: 'sliders',
          routerLink: '/admin/revenue/simulate',
        },
      ],
    },
    {
      key: 'reservas',
      label: 'Reservas',
      icon: 'calendar',
      routerLink: '/admin/sistemadereservas',
      matchPrefixes: ['/admin/sistemadereservas'],
      items: [
        {
          id: 'reservations',
          label: 'Reservaciones',
          icon: 'calendar-check',
          routerLink: '/admin/sistemadereservas/reservations',
        },
      ],
    },
    {
      key: 'usuarios',
      label: 'Usuarios',
      icon: 'users',
      routerLink: '/admin/user-management',
      matchPrefixes: ['/admin/user-management'],
      items: [
        {
          id: 'user-management',
          label: 'Gestión usuarios',
          icon: 'users',
          routerLink: '/admin/user-management',
        },
      ],
    },
    {
      key: 'admin',
      label: 'Administración',
      icon: 'shield',
      matchPrefixes: ['/admin/client-management', '/admin/plans'],
      items: [
        {
          id: 'clients',
          label: 'Clientes',
          icon: 'building',
          routerLink: '/admin/client-management',
        },
        {
          id: 'plans-admin',
          label: 'Planes admin',
          icon: 'layer-group',
          routerLink: '/admin/plans/plans-admin',
        },
        {
          id: 'subscriptions',
          label: 'Suscripciones',
          icon: 'file-invoice-dollar',
          routerLink: '/admin/plans/subscriptions-admin',
        },
        {
          id: 'modules',
          label: 'Módulos admin',
          icon: 'puzzle-piece',
          routerLink: '/admin/plans/modules-admin',
        },
      ],
    },
  ];

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { RailSidebarComponent, RailSidebarSection } from 'shirkasoft-ui-components';

const sections: RailSidebarSection[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: 'chart-pie',
    routerLink: '/admin/dashboard',
    matchPrefixes: ['/admin/dashboard'],
    items: [
      { id: 'general', label: 'General', icon: 'chart-pie', routerLink: '/admin/dashboard' },
      { id: 'diagnosis', label: 'Diagnóstico', icon: 'chart-line', routerLink: '/admin/dashboard/diagnosis' },
    ],
  },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-rail-sidebar
  [sections]="sections"
  [activeUrl]="router.url"
  [(activeSectionKey)]="activeSectionKey"
  [(collapsed)]="collapsed"
  [activeLang]="transloco.getActiveLang()"
  appName=" Shirkasoft UI Components"
  logo="/logo.png"
  (sectionSelected)="onSectionSelected($event)"
  (itemClick)="onItemClick($event)"
  (setLang)="onSetLanguage($event)"
  (logoutRequested)="requestLogout()"
/>`,
    },
  ];

  onSectionSelected(event: { key: string; routerLink?: string }): void {
    this.activeSectionKey.set(event.key);
    if (event.routerLink) {
      this.activeUrl.set(event.routerLink);
    }
  }

  onItemClick(item: any): void {
    if (item.routerLink) {
      this.activeUrl.set(item.routerLink);
    }
  }
}
