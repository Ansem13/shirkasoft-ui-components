import {
  Component,
  HostListener,
  Inject,
  PLATFORM_ID,
  computed,
  effect,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LucideDynamicIcon } from '@lucide/angular';
import {
  LucideHouse,
  LucideHome,
  LucideWarehouse,
  LucideBuilding,
  LucideBuilding2,
  LucideTruck,
  LucideUsers,
  LucideUser,
  LucideBox,
  LucidePackage,
  LucideTags,
  LucideTag,
  LucideReceipt,
  LucideBot,
  LucideSettings,
  LucideMenu,
  LucideChevronsLeft,
  LucideChevronsRight,
  LucideChevronDown,
  LucideChevronLeft,
  LucideChevronRight,
  LucideLogOut,
  LucideLayoutDashboard,
  LucideLineChart,
  LucideBarChart3,
  LucideStar,
  LucideDollarSign,
  LucidePercent,
  LucideCalculator,
  LucideSearch,
  LucideShieldCheck,
  LucideUserCog,
  LucideX,
} from '@lucide/angular';
import { TooltipComponent } from '../tooltip/tooltip.component';

const ICONS: Record<string, any> = {
  house: LucideHouse,
  home: LucideHome,
  dashboard: LucideLayoutDashboard,
  warehouse: LucideWarehouse,
  building: LucideBuilding,
  'building-2': LucideBuilding2,
  truck: LucideTruck,
  users: LucideUsers,
  user: LucideUser,
  clients: LucideUsers,
  box: LucideBox,
  product: LucidePackage,
  package: LucidePackage,
  tags: LucideTags,
  tag: LucideTag,
  receipt: LucideReceipt,
  orders: LucideReceipt,
  bot: LucideBot,
  settings: LucideSettings,
  config: LucideSettings,
  menu: LucideMenu,
  'line-chart': LucideLineChart,
  'bar-chart-3': LucideBarChart3,
  star: LucideStar,
  'dollar-sign': LucideDollarSign,
  percent: LucidePercent,
  calculator: LucideCalculator,
  search: LucideSearch,
  'shield-check': LucideShieldCheck,
  'user-cog': LucideUserCog,
  'chevrons-left': LucideChevronsLeft,
  'chevrons-right': LucideChevronsRight,
  'chevron-down': LucideChevronDown,
  'chevron-left': LucideChevronLeft,
  'chevron-right': LucideChevronRight,
  'log-out': LucideLogOut,
  logout: LucideLogOut,
  x: LucideX,
};

function getIcon(name?: string): any {
  if (!name) return null;
  return ICONS[name] ?? LucideMenu;
}

export interface SidebarItem {
  id: string;
  label: string;
  icon?: string;
  route?: string;
  children?: SidebarItem[];
  roles?: string[];
  badge?: string | number;
  disabled?: boolean;
  separator?: boolean;
}

export interface SidebarGroup {
  id?: string;
  label?: string;
  items: SidebarItem[];
}

@Component({
  selector: 'shk-sidebar',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon, TooltipComponent],
  templateUrl: './sidebar.component.html',
  styles: [
    `
      :host {
        display: block;
      }

      .sidebar-transition {
        transition:
          width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
          transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      .sidebar-scroll {
        overflow-y: auto;
        overflow-x: visible;
      }

      @media (min-width: 1024px) {
        .sidebar-mobile-transform {
          transform: none !important;
        }
      }
    `,
  ],
})
export class SidebarComponent {
  items = input<SidebarItem[]>([]);
  groups = input<SidebarGroup[]>([]);
  title = input<string>('');
  subtitle = input<string>('');
  logo = input<string>('');
  activeItemId = input<string>('');
  userRole = input<string>('');
  collapsible = input<boolean>(true);
  showToggle = input<boolean>(true);
  responsive = input<boolean>(true);
  fixed = input<boolean>(false);
  hasShadow = input<boolean>(true);
  expandedWidth = input<string>('16rem');
  collapsedWidth = input<string>('5rem');
  defaultExpanded = input<string[]>([]);
  labelPipe = input<(label: string) => string>((label: string) => label);
  expandTooltip = input<string>('Expandir');
  collapseTooltip = input<string>('Colapsar');

  collapsed = model<boolean>(false);
  mobileOpen = model<boolean>(false);

  itemClick = output<SidebarItem>();
  toggle = output<boolean>();

  protected getIcon = getIcon;
  protected selectedId = signal('');
  protected expandedGroups = signal<Set<string>>(new Set());

  private isBrowser = isPlatformBrowser(this.platformId);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    effect(() => {
      this.selectedId.set(this.activeItemId());
    });

    effect(() => {
      const active = this.activeItemId();
      if (!active) return;
      const parent = this.navItems().find((item) =>
        item.children?.some((c) => c.id === active),
      );
      if (parent) {
        this.expandedGroups.update((set) => {
          if (set.has(parent.id)) return set;
          const next = new Set(set);
          next.add(parent.id);
          return next;
        });
      }
    });

    effect(() => {
      const defs = this.defaultExpanded();
      if (!defs.length) return;
      this.expandedGroups.update((set) => {
        const next = new Set(set);
        defs.forEach((id) => next.add(id));
        return next;
      });
    });
  }

  protected width = computed(() =>
    this.collapsed() ? this.collapsedWidth() : this.expandedWidth(),
  );

  protected navItems = computed<SidebarItem[]>(() => {
    const role = this.userRole();
    const base = this.groups().length
      ? this.groups().flatMap((g) => g.items)
      : this.items();
    return base.filter((item) => {
      if (!item.roles || item.roles.length === 0) return true;
      return role ? item.roles.includes(role) : false;
    });
  });

  @HostListener('window:resize', ['$event'])
  onResize(_event: Event): void {
    if (this.responsive() && this.isBrowser && window.innerWidth < 1024) {
      this.mobileOpen.set(false);
    }
  }

  protected label(item: SidebarItem): string {
    return this.labelPipe()(item.label);
  }

  protected isItemActive(item: SidebarItem): boolean {
    return !!item.id && item.id === this.selectedId();
  }

  protected isGroupActive(item: SidebarItem): boolean {
    return item.children?.some((c) => c.id === this.selectedId()) ?? false;
  }

  protected isGroupExpanded(item: SidebarItem): boolean {
    return this.expandedGroups().has(item.id);
  }

  protected toggleGroup(item: SidebarItem): void {
    this.expandedGroups.update((set) => {
      const next = new Set(set);
      if (next.has(item.id)) {
        next.delete(item.id);
      } else {
        next.add(item.id);
      }
      return next;
    });
  }

  protected onItemClick(item: SidebarItem): void {
    if (item.disabled) return;
    this.selectedId.set(item.id);
    this.itemClick.emit(item);
    if (this.responsive() && this.isBrowser && window.innerWidth < 1024) {
      this.mobileOpen.set(false);
    }
  }

  protected onToggle(): void {
    if (this.responsive() && this.isBrowser && window.innerWidth < 1024) {
      this.mobileOpen.update((v) => !v);
    } else {
      this.collapsed.update((v) => !v);
      this.toggle.emit(this.collapsed());
    }
  }
}
