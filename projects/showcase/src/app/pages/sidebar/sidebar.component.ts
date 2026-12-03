import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarComponent, SidebarItem } from '@shirkasoft/ui-components/sidebar';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  LucideBot,
  LucideBox,
  LucideBuilding2,
  LucideCalculator,
  LucideChartLine,
  LucideDollarSign,
  ShkIconDirective,
  LucideHome,
  LucideLogOut,
  LucidePercent,
  LucideReceipt,
  LucideShieldCheck,
  LucideStar,
  LucideTag,
  LucideTags,
  LucideTruck,
  LucideUserCog,
  LucideUsers,
  LucideWarehouse,
} from '@shirkasoft/ui-components/icons';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-sidebar',
  standalone: true,
  imports: [CommonModule, SidebarComponent, ShowcaseExample, ShkIconDirective, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Sidebar
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          {{ 'sidebar.desc' | transloco }}
        </p>
      </div>

      <showcase-example [title]="'sidebar.full' | transloco" [snippets]="usage">
        <div
          class="relative flex h-[560px] rounded-xl border _shk-border dark:[border-color:var(--shk-surface-200)] overflow-hidden"
        >
          <shk-sidebar
            [items]="navItems()"
            [(collapsed)]="collapsed"
            [(mobileOpen)]="mobileOpen"
            [activeItemId]="activeId()"
            [title]="'sidebar.appTitle' | transloco"
            [subtitle]="'sidebar.controlPanel' | transloco"
            logo="/logo-sh.png"
            [defaultExpanded]="['products']"
            (itemClick)="onItemClick($event)"
            [class.sidebar-preview-closed]="!mobileOpen()"
            class="h-full"
          >
            <div
              sidebarFooter
              class="px-3 py-2 border-t _shk-border dark:[border-color:var(--shk-surface-200)]"
            >
              <button
                (click)="activeId.set('logout')"
                class="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20 transition-colors cursor-pointer"
              >
                <svg [shkIcon]="getIcon('log-out')" class="w-5 h-5 shrink-0"></svg>
                <span [class.hidden]="collapsed()">{{ 'sidebar.logout' | transloco }}</span>
              </button>
            </div>
          </shk-sidebar>
          <div class="flex-1 min-w-0 p-6">
            <div class="flex items-center gap-3 lg:hidden mb-4">
              <button
                (click)="mobileOpen.update((v) => !v)"
                class="p-2 -ml-2 rounded-lg hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] _shk-text-surface-600 transition-colors"
                [attr.aria-label]="'sidebar.openMenu' | transloco"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              </button>
              <span class="text-sm font-medium _shk-text-surface-600">{{ 'sidebar.menu' | transloco }}</span>
            </div>
            <p class="text-sm _shk-text-surface-400">
              {{ 'sidebar.selected' | transloco }}
              <span
                class="font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >{{ activeId() }}</span
              >
            </p>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
  styles: [
    `
      :host ::ng-deep shk-sidebar {
        display: block;
        position: relative;
      }

      @media (max-width: 1023px) {
        :host ::ng-deep shk-sidebar {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          z-index: 40;
        }

        :host ::ng-deep shk-sidebar.sidebar-preview-closed {
          pointer-events: none;
        }
      }
    `,
  ],
})
export class SidebarPage {
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  collapsed = signal(false);
  mobileOpen = signal(false);
  activeId = signal('home');

  protected getIcon(name: string): any {
    const icons: Record<string, any> = {
      'log-out': LucideLogOut,
    };
    return icons[name];
  }

  protected navItems = computed<SidebarItem[]>(() => {
    void this.translations();
    const t = this.transloco.translate.bind(this.transloco);
    return [
      { id: 'home', label: t('sidebar.items.home'), icon: LucideHome },
      {
        id: 'company',
        label: t('sidebar.items.company'),
        icon: LucideBuilding2,
        children: [
          { id: 'company-settings', label: t('sidebar.items.companySettings'), icon: LucideBuilding2 },
          { id: 'warehouse', label: t('sidebar.items.warehouse'), icon: LucideWarehouse },
        ],
      },
      {
        id: 'contacts',
        label: t('sidebar.items.contacts'),
        icon: LucideUsers,
        children: [
          { id: 'client', label: t('sidebar.items.clients'), icon: LucideUsers },
          { id: 'provider', label: t('sidebar.items.providers'), icon: LucideTruck },
        ],
      },
      {
        id: 'products',
        label: t('sidebar.items.products'),
        icon: LucideBox,
        children: [
          { id: 'product-category', label: t('sidebar.items.categories'), icon: LucideTags },
          { id: 'product-subcategory', label: t('sidebar.items.subcategories'), icon: LucideTag },
          { id: 'product', label: t('sidebar.items.products'), icon: LucideBox },
          { id: 'review', label: t('sidebar.items.reviews'), icon: LucideStar },
        ],
      },
      { id: 'order', label: t('sidebar.items.orders'), icon: LucideReceipt },
      { id: 'chatbot', label: t('sidebar.items.chatbot'), icon: LucideBot },
      {
        id: 'revenue',
        label: t('sidebar.items.revenue'),
        icon: LucideChartLine,
        children: [
          { id: 'revenue-dashboard', label: t('sidebar.items.dashboard'), icon: LucideChartLine },
          { id: 'revenue-cost-config', label: t('sidebar.items.costs'), icon: LucideDollarSign },
          { id: 'revenue-profit-rules', label: t('sidebar.items.profitRules'), icon: LucidePercent },
          { id: 'revenue-simulator', label: t('sidebar.items.simulator'), icon: LucideCalculator },
        ],
      },
      {
        id: 'security',
        label: t('sidebar.items.security'),
        icon: LucideShieldCheck,
        roles: ['ADMIN'],
        children: [{ id: 'users', label: t('sidebar.items.users'), icon: LucideUserCog }],
      },
    ];
  });

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { SidebarComponent, SidebarItem } from 'shirkasoft-ui-components/sidebar';
import { LucideHome, LucideBox, LucideTags, LucideReceipt } from '@shirkasoft/ui-components/icons';

const items: SidebarItem[] = [
  { id: 'home', label: 'Inicio', icon: LucideHome },
  {
    id: 'products',
    label: 'Productos',
    icon: LucideBox,
    children: [
      { id: 'product-category', label: 'Categorías', icon: LucideTags },
      { id: 'product', label: 'Productos', icon: LucideBox },
    ],
  },
  { id: 'order', label: 'Pedidos', icon: LucideReceipt },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-sidebar
  [items]="items"
  [(collapsed)]="collapsed"
  [(mobileOpen)]="mobileOpen"
  [activeItemId]="activeId"
  title="WS Admin"
  subtitle="Panel de control"
  logo="/logo.svg"
  [defaultExpanded]="['products']"
  (itemClick)="onItemClick($event)"
>
  <div sidebarFooter>
    <button (click)="logout()">Cerrar sesión</button>
  </div>
</shk-sidebar>

<!-- Botón hamburguesa para abrir el sidebar en móvil (<1024px) -->
<button class="lg:hidden" (click)="mobileOpen = !mobileOpen">☰ Menú</button>`,
    },
  ];

  onItemClick(item: any): void {
    this.activeId.set(item.id);
  }
}
