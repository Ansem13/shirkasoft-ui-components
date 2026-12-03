import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RailSidebarComponent, RailSidebarSection } from '@shirkasoft/ui-components/rail-sidebar';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  LucideBriefcase,
  LucideBuilding,
  LucideCalendar,
  LucideCalendarCheck,
  LucideChartLine,
  LucideChartPie,
  LucideDollarSign,
  LucideFileSignature,
  LucideFileText,
  LucideLayers,
  LucidePackage,
  LucidePercent,
  LucidePuzzle,
  LucideReceipt,
  LucideShield,
  LucideSliders,
  LucideTags,
  LucideTruck,
  LucideUsers,
  LucideWallet,
} from '@shirkasoft/ui-components/icons';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-rail-sidebar',
  standalone: true,
  imports: [CommonModule, RailSidebarComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Rail Sidebar
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          {{ 'railSidebar.desc' | transloco }}
        </p>
      </div>

      <showcase-example [title]="'railSidebar.title' | transloco" [snippets]="usage">
        <div
          class="rounded-xl border _shk-border dark:[border-color:var(--shk-surface-200)] overflow-hidden flex"
        >
          <shk-rail-sidebar
            [sections]="sections()"
            [activeUrl]="activeUrl()"
            [(activeSectionKey)]="activeSectionKey"
            [(collapsed)]="collapsed"
            [activeLang]="transloco.getActiveLang()"
            appName=" Shirkasoft UI Components"
            logo="/logo-sh.png"
            [logoutTooltip]="'sidebar.logout' | transloco"
            class="h-[560px]"
            (sectionSelected)="onSectionSelected($event)"
            (itemClick)="onItemClick($event)"
            (setLang)="onSetLang($event)"
          ></shk-rail-sidebar>
          <div class="flex-1 min-w-0 p-6 max-lg:pt-16">
            <p class="text-sm _shk-text-surface-400">
              {{ 'railSidebar.section' | transloco }}
              <span
                class="font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >{{ activeSectionKey() }}</span
              >
            </p>
            <p class="text-sm _shk-text-surface-400 mt-1">
              {{ 'railSidebar.collapsed' | transloco }}
              <span
                class="font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >{{ collapsed() ? ('railSidebar.yes' | transloco) : ('railSidebar.no' | transloco) }}</span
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
  protected transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  collapsed = signal(false);
  activeSectionKey = signal('dashboard');
  activeUrl = signal('/admin/dashboard');

  protected sections = computed<RailSidebarSection[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      {
        key: 'dashboard',
        label: t('railSidebar.items.dashboard'),
        icon: LucideChartPie,
        routerLink: '/admin/dashboard',
        matchPrefixes: ['/admin/dashboard'],
        items: [
          { id: 'general', label: t('railSidebar.items.general'), icon: LucideChartPie, routerLink: '/admin/dashboard' },
          {
            id: 'diagnosis',
            label: t('railSidebar.items.diagnosis'),
            icon: LucideChartLine,
            routerLink: '/admin/dashboard/diagnosis',
          },
        ],
      },
      {
        key: 'contracting',
        label: t('railSidebar.items.contracting'),
        icon: LucideBriefcase,
        routerLink: '/admin/contracting',
        matchPrefixes: ['/admin/contracting', '/admin/suppliers', '/admin/contract-gamas'],
        items: [
          { id: 'suppliers', label: t('railSidebar.items.suppliers'), icon: LucideTruck, routerLink: '/admin/suppliers' },
          {
            id: 'contracts',
            label: t('railSidebar.items.contracts'),
            icon: LucideFileSignature,
            children: [
              {
                id: 'contracts-list',
                label: t('railSidebar.items.list'),
                icon: LucideFileText,
                routerLink: '/admin/contracting/contracts',
              },
              {
                id: 'contracts-offers',
                label: t('railSidebar.items.offers'),
                icon: LucideTags,
                routerLink: '/admin/contracting/ofertas',
              },
            ],
          },
          {
            id: 'tour-packages',
            label: t('railSidebar.items.tourPackages'),
            icon: LucidePackage,
            routerLink: '/admin/contracting/tour-packages',
          },
        ],
      },
      {
        key: 'revenue',
        label: t('railSidebar.items.revenue'),
        icon: LucideDollarSign,
        routerLink: '/admin/revenue/dashboard',
        matchPrefixes: ['/admin/revenue'],
        items: [
          {
            id: 'revenue-dashboard',
            label: t('railSidebar.items.dashboard'),
            icon: LucideChartPie,
            routerLink: '/admin/revenue/dashboard',
          },
          {
            id: 'revenue-cost',
            label: t('railSidebar.items.costConfig'),
            icon: LucideWallet,
            routerLink: '/admin/revenue/cost-config',
          },
          {
            id: 'revenue-rules',
            label: t('railSidebar.items.profitRules'),
            icon: LucidePercent,
            routerLink: '/admin/revenue/profit-rules',
          },
          {
            id: 'revenue-sim',
            label: t('railSidebar.items.simulator'),
            icon: LucideSliders,
            routerLink: '/admin/revenue/simulate',
          },
        ],
      },
      {
        key: 'reservas',
        label: t('railSidebar.items.reservas'),
        icon: LucideCalendar,
        routerLink: '/admin/sistemadereservas',
        matchPrefixes: ['/admin/sistemadereservas'],
        items: [
          {
            id: 'reservations',
            label: t('railSidebar.items.reservations'),
            icon: LucideCalendarCheck,
            routerLink: '/admin/sistemadereservas/reservations',
          },
        ],
      },
      {
        key: 'usuarios',
        label: t('railSidebar.items.usuarios'),
        icon: LucideUsers,
        routerLink: '/admin/user-management',
        matchPrefixes: ['/admin/user-management'],
        items: [
          {
            id: 'user-management',
            label: t('railSidebar.items.userManagement'),
            icon: LucideUsers,
            routerLink: '/admin/user-management',
          },
        ],
      },
      {
        key: 'admin',
        label: t('railSidebar.items.admin'),
        icon: LucideShield,
        matchPrefixes: ['/admin/client-management', '/admin/plans'],
        items: [
          {
            id: 'clients',
            label: t('railSidebar.items.clients'),
            icon: LucideBuilding,
            routerLink: '/admin/client-management',
          },
          {
            id: 'plans-admin',
            label: t('railSidebar.items.plansAdmin'),
            icon: LucideLayers,
            routerLink: '/admin/plans/plans-admin',
          },
          {
            id: 'subscriptions',
            label: t('railSidebar.items.subscriptions'),
            icon: LucideReceipt,
            routerLink: '/admin/plans/subscriptions-admin',
          },
          {
            id: 'modules',
            label: t('railSidebar.items.modules'),
            icon: LucidePuzzle,
            routerLink: '/admin/plans/modules-admin',
          },
        ],
      },
    ];
  });

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { RailSidebarComponent, RailSidebarSection } from 'shirkasoft-ui-components/rail-sidebar';
import { LucideChartPie, LucideChartLine } from '@shirkasoft/ui-components/icons';

const sections: RailSidebarSection[] = [
  {
    key: 'dashboard',
    label: 'Dashboard',
    icon: LucideChartPie,
    routerLink: '/admin/dashboard',
    matchPrefixes: ['/admin/dashboard'],
    items: [
      { id: 'general', label: 'General', icon: LucideChartPie, routerLink: '/admin/dashboard' },
      { id: 'diagnosis', label: 'Diagnóstico', icon: LucideChartLine, routerLink: '/admin/dashboard/diagnosis' },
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

  onSetLang(lang: string): void {
    this.transloco.setActiveLang(lang);
    localStorage.setItem('shk-lang', lang);
  }
}
