import {
  Component,
  computed,
  effect,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideDynamicIcon } from '@lucide/angular';
import {
  LucideShield,
  LucideBuilding,
  LucideBuilding2,
  LucideLayers,
  LucidePuzzle,
  LucideChartPie,
  LucideChartLine,
  LucideCreditCard,
  LucideIdCard,
  LucideBriefcase,
  LucideTruck,
  LucideTags,
  LucideTag,
  LucidePackage,
  LucideBox,
  LucideDollarSign,
  LucideWallet,
  LucidePercent,
  LucideSliders,
  LucideSearch,
  LucideCalendar,
  LucideCalendarCheck,
  LucideUsers,
  LucideUserCog,
  LucideGlobe,
  LucideLogOut,
  LucidePanelRight,
  LucideHome,
  LucideReceipt,
  LucideBot,
  LucideStar,
  LucideBanknote,
  LucideFileText,
  LucideUser,
  LucideMenu,
  LucideChevronDown,
  LucideX,
} from '@lucide/angular';
import { TooltipComponent } from '../tooltip/tooltip.component';

const ICONS: Record<string, any> = {
  shield: LucideShield,
  building: LucideBuilding,
  'building-2': LucideBuilding2,
  'layer-group': LucideLayers,
  'puzzle-piece': LucidePuzzle,
  'chart-pie': LucideChartPie,
  'chart-line': LucideChartLine,
  'credit-card': LucideCreditCard,
  'id-card': LucideIdCard,
  briefcase: LucideBriefcase,
  truck: LucideTruck,
  tags: LucideTags,
  tag: LucideTag,
  package: LucidePackage,
  box: LucideBox,
  'dollar-sign': LucideDollarSign,
  wallet: LucideWallet,
  percent: LucidePercent,
  sliders: LucideSliders,
  search: LucideSearch,
  calendar: LucideCalendar,
  'calendar-check': LucideCalendarCheck,
  users: LucideUsers,
  'user-cog': LucideUserCog,
  globe: LucideGlobe,
  'log-out': LucideLogOut,
  logout: LucideLogOut,
  'panel-right': LucidePanelRight,
  home: LucideHome,
  receipt: LucideReceipt,
  bot: LucideBot,
  star: LucideStar,
  'file-invoice-dollar': LucideBanknote,
  'file-contract': LucideFileText,
  user: LucideUser,
  menu: LucideMenu,
  'chevron-down': LucideChevronDown,
  x: LucideX,
};

function getIcon(name?: string): any {
  if (!name) return null;
  return ICONS[name] ?? LucideMenu;
}

export interface RailSidebarItem {
  id: string;
  label: string;
  icon?: string;
  routerLink?: string;
  children?: RailSidebarItem[];
  roles?: string[];
  badge?: string | number;
  disabled?: boolean;
  separator?: boolean;
}

export interface RailSidebarSection {
  key: string;
  label: string;
  icon?: string;
  routerLink?: string;
  matchPrefixes?: string[];
  items?: RailSidebarItem[];
}

export interface RailSidebarSectionEvent {
  key: string;
  routerLink?: string;
}

@Component({
  selector: 'shk-rail-sidebar',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon, TooltipComponent],
  templateUrl: './rail-sidebar.component.html',
  styleUrls: ['./rail-sidebar.component.css'],
})
export class RailSidebarComponent {
  sections = input<RailSidebarSection[]>([]);
  activeUrl = input<string>('');
  activeSectionKey = model<string>('');
  collapsed = model<boolean>(false);
  activeLang = input<string>('es');
  langs = input<string[]>(['es', 'en']);
  logo = input<string>('');
  appName = input<string>('');
  userRole = input<string>('');
  labelPipe = input<(label: string) => string>((label: string) => label);
  railWidth = input<string>('4.5rem');
  expandedWidth = input<string>('16.5rem');
  workspaceTooltip = input<string>('Inicio');
  logoutTooltip = input<string>('Cerrar sesión');
  collapseTooltip = input<string>('Colapsar');
  expandTooltip = input<string>('Expandir');

  sectionSelected = output<RailSidebarSectionEvent>();
  itemClick = output<RailSidebarItem>();
  setLang = output<string>();
  logoutRequested = output<void>();
  toggleSidebar = output<boolean>();
  workspaceClick = output<void>();

  protected getIcon = getIcon;
  protected expandedGroups = signal<Set<string>>(new Set());

  constructor() {
    effect(() => {
      const url = this.activeUrl();
      if (!url) return;
      const section = this.sections().find((s) => {
        if (s.matchPrefixes?.length) {
          return s.matchPrefixes.some((prefix) => url.startsWith(prefix));
        }
        return s.routerLink ? url.startsWith(s.routerLink) : false;
      });
      if (section) {
        this.activeSectionKey.set(section.key);
      }
    });
  }

  protected width = computed(() =>
    this.collapsed() ? this.railWidth() : this.expandedWidth(),
  );

  protected activeSection = computed<RailSidebarSection | null>(
    () =>
      this.sections().find((s) => s.key === this.activeSectionKey()) ?? null,
  );

  protected navItems = computed<RailSidebarItem[]>(() => {
    const role = this.userRole();
    const items = this.activeSection()?.items ?? [];
    return items.filter((item) => {
      if (!item.roles || item.roles.length === 0) return true;
      return role ? item.roles.includes(role) : false;
    });
  });

  protected label(label: string): string {
    return this.labelPipe()(label);
  }

  protected isSectionActive(section: RailSidebarSection): boolean {
    return section.key === this.activeSectionKey();
  }

  protected isItemActive(item: RailSidebarItem): boolean {
    if (!item.routerLink) return false;
    return this.bestMatchItem() === item;
  }

  protected isGroupActive(item: RailSidebarItem): boolean {
    return (
      item.children?.some(
        (c) => c.routerLink && this.matchesUrl(c.routerLink, this.activeUrl()),
      ) ?? false
    );
  }

  private matchesUrl(routerLink: string, url: string): boolean {
    return url === routerLink || url.startsWith(routerLink + '/');
  }

  private bestMatchItem(): RailSidebarItem | null {
    const url = this.activeUrl();
    let best: RailSidebarItem | null = null;
    for (const item of this.navItems()) {
      if (item.routerLink && this.matchesUrl(item.routerLink, url)) {
        if (!best || item.routerLink.length > best.routerLink!.length) {
          best = item;
        }
      }
      for (const child of item.children ?? []) {
        if (!child.routerLink || !this.matchesUrl(child.routerLink, url)) continue;
        if (!best || child.routerLink.length > best.routerLink!.length) {
          best = child;
        }
      }
    }
    return best;
  }

  protected isGroupExpanded(item: RailSidebarItem): boolean {
    return this.expandedGroups().has(item.id);
  }

  protected toggleGroup(item: RailSidebarItem): void {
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

  protected onSectionClick(section: RailSidebarSection): void {
    this.activeSectionKey.set(section.key);
    this.sectionSelected.emit({ key: section.key, routerLink: section.routerLink });
    if (this.collapsed()) {
      this.collapsed.set(false);
      this.toggleSidebar.emit(false);
    }
  }

  protected onItemClick(item: RailSidebarItem): void {
    if (item.disabled) return;
    this.itemClick.emit(item);
  }

  protected onWorkspace(): void {
    this.workspaceClick.emit();
    if (this.collapsed()) {
      this.collapsed.set(false);
      this.toggleSidebar.emit(false);
    }
  }

  protected onToggleLang(): void {
    const langs = this.langs();
    if (langs.length === 0) return;
    const idx = langs.indexOf(this.activeLang());
    const next = langs[(idx + 1) % langs.length] ?? langs[0];
    this.setLang.emit(next);
  }

  protected onToggleSidebar(): void {
    this.collapsed.update((v) => !v);
    this.toggleSidebar.emit(this.collapsed());
  }
}
