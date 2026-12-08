import {
  Component,
  ChangeDetectionStrategy,
  ElementRef,
  HostListener,
  Injector,
  PLATFORM_ID,
  afterNextRender,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ShkIconDirective, LucideMenu, LucideX } from 'shirkasoft-ui-components/icons';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';
import { TooltipComponent } from 'shirkasoft-ui-components/tooltip';
import { ShkLabels } from 'shirkasoft-ui-components/config';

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

/** Counter used to generate unique element ids per instance. */
let nextRailId = 0;

/**
 * Narrow "rail" sidebar that expands into sections. Supports sections, roles,
 * language switching, collapse/expand and responsive tooltips. Below
 * `mobileBreakpoint` it turns into an off-canvas drawer opened from a
 * hamburger button, so it doesn't take any width from the page.
 */
@Component({
  selector: 'shk-rail-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ShkIconDirective, TooltipComponent],
  templateUrl: './rail-sidebar.component.html',
  styleUrls: ['./rail-sidebar.component.css'],
  host: {
    '[class.rail-is-mobile]': 'isMobile()',
  },
})
export class RailSidebarComponent {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly injector = inject(Injector);
  /** Unique id of the drawer (for aria-controls). */
  protected readonly uid = `shk-rail-${nextRailId++}`;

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
  workspaceTooltip = input<string | undefined>(undefined);
  /** Tooltip for the logout action. */
  logoutTooltip = input<string | undefined>(undefined);
  /** Tooltip for collapsing the sidebar. */
  collapseTooltip = input<string | undefined>(undefined);
  /**
   * Kept for backwards compatibility: the toggle only renders while a section
   * is expanded, so there is no expand control to label.
   */
  expandTooltip = input<string | undefined>(undefined);

  /** Turns the sidebar into a hamburger + drawer below `mobileBreakpoint`. */
  responsive = input<boolean>(true);
  /** Viewport width (px) under which the mobile drawer is used. */
  mobileBreakpoint = input<number>(1024);
  /**
   * Renders the built-in hamburger button on mobile. Set it to false when the
   * app has its own top bar and toggles `[(mobileOpen)]` itself.
   */
  showMobileToggle = input<boolean>(true);
  /** Mobile drawer open state, bindable with [(mobileOpen)]. */
  mobileOpen = model<boolean>(false);
  /** Accessible label of the hamburger button. */
  openMenuLabel = input<string | undefined>(undefined);
  /** Accessible label of the drawer close button. */
  closeMenuLabel = input<string | undefined>(undefined);

  private readonly labels = inject(ShkLabels);

  // ---------- Resolved labels (input override → translation key → English) ----------
  protected readonly homeText = computed(
    () => this.workspaceTooltip() ?? this.labels.get('ui.railSidebar.home', 'Home'),
  );
  protected readonly logoutText = computed(
    () => this.logoutTooltip() ?? this.labels.get('ui.railSidebar.logout', 'Sign out'),
  );
  protected readonly collapseText = computed(
    () => this.collapseTooltip() ?? this.labels.get('ui.railSidebar.collapse', 'Collapse'),
  );
  protected readonly openMenuText = computed(
    () => this.openMenuLabel() ?? this.labels.get('ui.railSidebar.openMenu', 'Open menu'),
  );
  protected readonly closeMenuText = computed(
    () => this.closeMenuLabel() ?? this.labels.get('ui.railSidebar.closeMenu', 'Close menu'),
  );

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
  protected readonly closeIcon = LucideX;

  /** Current viewport width (updated on resize). */
  private viewportWidth = signal(this.isBrowser ? window.innerWidth : Number.MAX_SAFE_INTEGER);
  /** Whether the mobile drawer mode is active. */
  protected isMobile = computed(
    () => this.responsive() && this.viewportWidth() < this.mobileBreakpoint(),
  );
  /** Whether the section panel is shown (always in the mobile drawer). */
  protected expanded = computed(() => this.isMobile() || !this.collapsed());

  private hamburgerBtn = viewChild<ElementRef<HTMLButtonElement>>('hamburger');
  private closeBtn = viewChild<ElementRef<HTMLButtonElement>>('closeBtn');
  /** Set of group ids currently expanded. */
  protected expandedGroups = signal<Set<string>>(new Set());

  constructor() {
    // Leaving mobile mode closes the drawer.
    effect(() => {
      if (!this.isMobile() && untracked(this.mobileOpen)) this.mobileOpen.set(false);
    });

    // Lock the page scroll while the drawer is open.
    effect((onCleanup) => {
      if (!this.isBrowser || !(this.isMobile() && this.mobileOpen())) return;
      const body = document.body;
      const previous = body.style.overflow;
      body.style.overflow = 'hidden';
      onCleanup(() => (body.style.overflow = previous));
    });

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
    this.expanded() ? this.expandedWidth() : this.railWidth(),
  );

  @HostListener('window:resize')
  protected onResize(): void {
    if (this.isBrowser) this.viewportWidth.set(window.innerWidth);
  }

  @HostListener('document:keydown.escape')
  protected onEscape(): void {
    if (this.isMobile() && this.mobileOpen()) this.closeMobile();
  }

  /** Opens the mobile drawer and moves the focus into it. */
  openMobile(): void {
    this.mobileOpen.set(true);
    afterNextRender(() => this.closeBtn()?.nativeElement.focus(), { injector: this.injector });
  }

  /** Closes the mobile drawer and gives the focus back to the hamburger. */
  closeMobile(): void {
    if (!this.mobileOpen()) return;
    this.mobileOpen.set(false);
    afterNextRender(() => this.hamburgerBtn()?.nativeElement.focus(), { injector: this.injector });
  }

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
    if (!this.isMobile() && this.collapsed()) {
      this.collapsed.set(false);
      this.toggleSidebar.emit(false);
    }
  }

  /** Emits `itemClick` for a navigation item (skipping disabled items). */
  protected onItemClick(item: RailSidebarItem): void {
    if (item.disabled) return;
    this.itemClick.emit(item);
    if (this.isMobile()) this.closeMobile();
  }

  /** Emits `workspaceClick` and expands the sidebar if it was collapsed. */
  protected onWorkspace(): void {
    this.workspaceClick.emit();
    if (!this.isMobile() && this.collapsed()) {
      this.collapsed.set(false);
      this.toggleSidebar.emit(false);
    }
  }

  /** Emits `logoutRequested` (closing the mobile drawer). */
  protected onLogout(): void {
    this.logoutRequested.emit();
    if (this.isMobile()) this.closeMobile();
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
    if (this.isMobile()) {
      this.closeMobile();
      return;
    }
    this.collapsed.update((v) => !v);
    this.toggleSidebar.emit(this.collapsed());
  }
}
