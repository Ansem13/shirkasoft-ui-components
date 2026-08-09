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
import { LucideDynamicIcon, LucideMenu } from '@lucide/angular';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';
import { TooltipComponent } from 'shirkasoft-ui-components/tooltip';

export interface RailSidebarItem {
  id: string;
  label: string;
  icon?: string | any;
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
  icon?: string | any;
  routerLink?: string;
  matchPrefixes?: string[];
  items?: RailSidebarItem[];
}

export interface RailSidebarSectionEvent {
  key: string;
  routerLink?: string;
}

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Narrow "rail" sidebar that expands into sections. Supports sections, roles,
 * language switching, collapse/expand and responsive tooltips.
 */
@Component({
  selector: 'shk-rail-sidebar',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon, TooltipComponent],
  templateUrl: './rail-sidebar.component.html',
  styleUrls: ['./rail-sidebar.component.css'],
})
export class RailSidebarComponent {
  /** Sections presented as expandable areas of the rail. */
  sections = input<RailSidebarSection[]>([]);
  /** Current location url used to detect the active section/item. */
  activeUrl = input<string>('');
  /** Key of the active section, bindable with [(activeSectionKey)]. */
  activeSectionKey = model<string>('');
  /** Collapsed (rail only) state, bindable with [(collapsed)]. */
  collapsed = model<boolean>(false);
  /** Active language code. */
  activeLang = input<string>('es');
  /** Languages available in the language switcher. */
  langs = input<string[]>(['es', 'en']);
  /** Brand logo image/url. */
  logo = input<string>('');
  /** Application name shown when expanded. */
  appName = input<string>('');
  /** Role used to filter items that declare `roles`. */
  userRole = input<string>('');
  /** Optional transform applied to item labels (e.g. i18n). */
  labelPipe = input<(label: string) => string>((label: string) => label);
  /** Width of the collapsed rail. */
  railWidth = input<string>('4.5rem');
  /** Width when a section is expanded. */
  expandedWidth = input<string>('16.5rem');
  /** Tooltip for the workspace/home action. */
  workspaceTooltip = input<string>('Inicio');
  /** Tooltip for the logout action. */
  logoutTooltip = input<string>('Cerrar sesión');
  /** Tooltip for collapsing the sidebar. */
  collapseTooltip = input<string>('Colapsar');
  /** Tooltip for expanding the sidebar. */
  expandTooltip = input<string>('Expandir');

  /** Emitted when a section is selected, with its key and optional route. */
  sectionSelected = output<RailSidebarSectionEvent>();
  /** Emitted when a navigation item is clicked. */
  itemClick = output<RailSidebarItem>();
  /** Emitted with the next language code when the user switches language. */
  setLang = output<string>();
  /** Emitted when the user requests to log out. */
  logoutRequested = output<void>();
  /** Emitted with the new collapsed state after toggling. */
  toggleSidebar = output<boolean>();
  /** Emitted when the workspace/home entry is clicked. */
  workspaceClick = output<void>();

  protected getIcon = (name: any) => getIconFromCentral(name, LucideMenu);
  /** Set of group ids currently expanded. */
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

  /** Current sidebar width depending on the collapsed state. */
  protected width = computed(() =>
    this.collapsed() ? this.railWidth() : this.expandedWidth(),
  );

  /** The section currently selected. */
  protected activeSection = computed<RailSidebarSection | null>(
    () =>
      this.sections().find((s) => s.key === this.activeSectionKey()) ?? null,
  );

  /** Items of the active section, filtered by role. */
  protected navItems = computed<RailSidebarItem[]>(() => {
    const role = this.userRole();
    const items = this.activeSection()?.items ?? [];
    return items.filter((item) => {
      if (!item.roles || item.roles.length === 0) return true;
      return role ? item.roles.includes(role) : false;
    });
  });

  /** Applies the `labelPipe` transform to a label. */
  protected label(label: string): string {
    return this.labelPipe()(label);
  }

  /** Whether the section matches the active key. */
  protected isSectionActive(section: RailSidebarSection): boolean {
    return section.key === this.activeSectionKey();
  }

  /** Whether the item is the best route match for the active url. */
  protected isItemActive(item: RailSidebarItem): boolean {
    if (!item.routerLink) return false;
    return this.bestMatchItem() === item;
  }

  /** Whether one of the item's children matches the active url. */
  protected isGroupActive(item: RailSidebarItem): boolean {
    return (
      item.children?.some(
        (c) => c.routerLink && this.matchesUrl(c.routerLink, this.activeUrl()),
      ) ?? false
    );
  }

  /** Exact or prefix match between a router link and the active url. */
  private matchesUrl(routerLink: string, url: string): boolean {
    return url === routerLink || url.startsWith(routerLink + '/');
  }

  /** Longest (most specific) item whose route matches the active url. */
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

  /** Whether a group is expanded. */
  protected isGroupExpanded(item: RailSidebarItem): boolean {
    return this.expandedGroups().has(item.id);
  }

  /** Toggles the expanded state of a group. */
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

  /** Selects a section, emits `sectionSelected` and expands the rail when collapsed. */
  protected onSectionClick(section: RailSidebarSection): void {
    this.activeSectionKey.set(section.key);
    this.sectionSelected.emit({ key: section.key, routerLink: section.routerLink });
    if (this.collapsed()) {
      this.collapsed.set(false);
      this.toggleSidebar.emit(false);
    }
  }

  /** Emits `itemClick` for a navigation item (skipping disabled items). */
  protected onItemClick(item: RailSidebarItem): void {
    if (item.disabled) return;
    this.itemClick.emit(item);
  }

  /** Emits `workspaceClick` and expands the sidebar if it was collapsed. */
  protected onWorkspace(): void {
    this.workspaceClick.emit();
    if (this.collapsed()) {
      this.collapsed.set(false);
      this.toggleSidebar.emit(false);
    }
  }

  /** Cycles to the next language and emits `setLang`. */
  protected onToggleLang(): void {
    const langs = this.langs();
    if (langs.length === 0) return;
    const idx = langs.indexOf(this.activeLang());
    const next = langs[(idx + 1) % langs.length] ?? langs[0];
    this.setLang.emit(next);
  }

  /** Toggles collapse and emits `toggleSidebar`. */
  protected onToggleSidebar(): void {
    this.collapsed.update((v) => !v);
    this.toggleSidebar.emit(this.collapsed());
  }
}
