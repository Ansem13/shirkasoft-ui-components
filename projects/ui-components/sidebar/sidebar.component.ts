import {
  Component,
  ChangeDetectionStrategy,
  HostListener,
  PLATFORM_ID,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LucideLayoutDashboard, ShkIconDirective, LucideMenu, LucideHouse, LucideWarehouse } from 'shirkasoft-ui-components/icons';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';
import { TooltipComponent } from 'shirkasoft-ui-components/tooltip';
import { ShkLabels } from 'shirkasoft-ui-components/config';

export interface SidebarItem {
  id: string;
  label: string;
  icon?: string | any;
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

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

let nextSidebarId = 0;

/**
 * Collapsible vertical navigation sidebar with groups, icons, badges,
 * role-based filtering, responsive mobile drawer and tooltips.
 */
@Component({
  selector: 'shk-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink, ShkIconDirective, TooltipComponent],
  templateUrl: './sidebar.component.html',
  styles: [
    `
      :host {
        display: block;
      }

      .shk-sidebar-backdrop {
        position: fixed;
        inset: 0;
        z-index: 30;
        background-color: rgb(0 0 0 / 0.5);
      }
      @media (min-width: 1024px) {
        .shk-sidebar-backdrop {
          display: none;
        }
      }

      .shk-sidebar {
        top: 0;
        left: 0;
        display: flex;
        flex-direction: column;
        flex-shrink: 0;
        z-index: 40;
        background-color: #fff;
        border-right: 1px solid var(--shk-surface-200);
      }
      :host-context(.dark) .shk-sidebar {
        background-color: var(--shk-surface-50);
      }
      .shk-sidebar-fixed {
        position: fixed;
        height: 100vh;
      }
      .shk-sidebar-relative {
        position: relative;
        height: 100%;
      }
      .shk-sidebar-shadow {
        box-shadow:
          0 1px 3px 0 rgb(0 0 0 / 0.1),
          0 1px 2px -1px rgb(0 0 0 / 0.1);
      }

      .sidebar-transition {
        transition:
          width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
          transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      }

      @media (min-width: 1024px) {
        .sidebar-mobile-transform {
          transform: none !important;
        }
      }

      /* Closed off-canvas drawer (below lg): hide it once the slide-out ends so
         its z-index never paints over the host app and its links are not
         reachable with Tab while it is off screen. */
      @media (max-width: 1023.98px) {
        .sidebar-mobile-closed {
          visibility: hidden;
          transition:
            width 0.3s cubic-bezier(0.4, 0, 0.2, 1),
            transform 0.3s cubic-bezier(0.4, 0, 0.2, 1),
            visibility 0s linear 0.3s;
        }
      }

      .shk-sidebar-brand {
        display: flex;
        align-items: center;
        /* Match your app header with --shk-sidebar-brand-height. */
        height: var(--shk-sidebar-brand-height, 5rem);
        padding: 0 1rem;
        border-bottom: 1px solid var(--shk-surface-200);
        flex-shrink: 0;
      }
      .shk-sidebar-brand-inner {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        overflow: hidden;
      }
      .shk-sidebar-logo {
        width: 4rem;
        height: 4rem;
        flex-shrink: 0;
        object-fit: contain;
      }
      .shk-sidebar-brand-text {
        display: flex;
        flex-direction: column;
        line-height: 1.25;
        white-space: nowrap;
      }
      .shk-sidebar-title {
        font-size: 1.125rem;
        line-height: 1.75rem;
        font-weight: 700;
        color: var(--shk-surface-800);
      }
      .shk-sidebar-subtitle {
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-500);
      }

      .shk-sidebar-toggle {
        position: absolute;
        right: -0.75rem;
        top: 5rem;
        z-index: 50;
        width: 1.5rem;
        height: 1.5rem;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 9999px;
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        box-shadow:
          0 4px 6px -1px rgb(0 0 0 / 0.1),
          0 2px 4px -2px rgb(0 0 0 / 0.1);
        color: var(--shk-surface-600);
        cursor: pointer;
        transition:
          background-color 0.15s ease,
          color 0.15s ease;
      }
      @media (max-width: 1023.98px) {
        .shk-sidebar-toggle {
          display: none;
        }
      }
      :host-context(.dark) .shk-sidebar-toggle {
        background-color: var(--shk-surface-100);
      }
      .shk-sidebar-toggle:hover {
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-700);
      }
      :host-context(.dark) .shk-sidebar-toggle:hover {
        background-color: var(--shk-surface-200);
        color: var(--shk-primary-400);
      }
      .shk-sidebar-toggle svg {
        width: 0.75rem;
        height: 0.75rem;
      }
      .shk-sidebar-toggle-tip {
        position: absolute;
        left: 100%;
        top: 50%;
        transform: translateY(-50%);
        margin-left: 0.25rem;
        padding: 0.25rem 0.5rem;
        font-size: 0.75rem;
        line-height: 1rem;
        background-color: var(--shk-tooltip-bg);
        color: var(--shk-tooltip-text);
        border-radius: 0.25rem;
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.15s ease;
        pointer-events: none;
        z-index: 9999;
        box-shadow:
          0 10px 15px -3px rgb(0 0 0 / 0.1),
          0 4px 6px -4px rgb(0 0 0 / 0.1);
      }
      .shk-sidebar-toggle:hover .shk-sidebar-toggle-tip {
        opacity: 1;
      }

      .shk-sidebar-nav {
        flex: 1;
        overflow-y: auto;
        overflow-x: visible;
        padding: 1rem 0.75rem;
        scrollbar-width: thin;
        scrollbar-color: var(--shk-scrollbar-thumb) transparent;
      }
      .shk-sidebar-nav::-webkit-scrollbar {
        width: 8px;
        height: 8px;
      }
      .shk-sidebar-nav::-webkit-scrollbar-thumb {
        background: var(--shk-scrollbar-thumb);
        border-radius: 9999px;
        border: 2px solid transparent;
        background-clip: content-box;
      }
      .shk-sidebar-list,
      .shk-sidebar-children {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .shk-sidebar-list > li + li {
        margin-top: 0.25rem;
      }
      .shk-sidebar-separator {
        margin: 0.5rem 0;
        border-top: 1px solid var(--shk-surface-200);
      }
      hr.shk-sidebar-separator {
        border: 0;
        border-top: 1px solid var(--shk-surface-200);
      }
      .shk-sidebar-group-label {
        margin: 1.25rem 0 0.375rem;
        padding: 0 0.75rem;
        font-size: 0.6875rem;
        font-weight: 600;
        line-height: 1rem;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--shk-surface-500);
      }
      .shk-sidebar-nav > .shk-sidebar-group-label:first-child {
        margin-top: 0;
      }
      a.shk-sidebar-item,
      a.shk-sidebar-child-item {
        text-decoration: none;
        box-sizing: border-box;
      }
      .shk-sidebar-item:focus-visible,
      .shk-sidebar-child-item:focus-visible {
        outline: 2px solid var(--shk-primary-500);
        outline-offset: -2px;
      }

      .shk-sidebar-item {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.625rem 0.75rem;
        border: 0;
        border-radius: 0.5rem;
        background: transparent;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      .shk-sidebar-item--center {
        justify-content: center;
      }
      .shk-sidebar-item--active {
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        color: #fff;
        box-shadow:
          0 4px 6px -1px rgb(0 0 0 / 0.1),
          0 2px 4px -2px rgb(0 0 0 / 0.1);
      }
      .shk-sidebar-item--inactive {
        color: var(--shk-surface-700);
      }
      .shk-sidebar-item--muted {
        color: var(--shk-surface-500);
      }
      .shk-sidebar-item--interactive.shk-sidebar-item--inactive:hover {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-900);
      }
      :host-context(.dark) .shk-sidebar-item--interactive.shk-sidebar-item--inactive:hover {
        background-color: var(--shk-surface-200);
        color: var(--shk-surface-700);
      }
      .shk-sidebar-icon {
        width: 1.25rem;
        height: 1.25rem;
        flex-shrink: 0;
      }
      .shk-sidebar-item-label {
        flex: 1;
        min-width: 0;
        text-align: left;
        white-space: nowrap;
        overflow: hidden;
      }
      /* Open category: soft tint, so the solid colour stays on the current page. */
      .shk-sidebar-item--open {
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-700);
      }
      .shk-sidebar-item--open:hover {
        background-color: var(--shk-primary-100);
      }
      :host-context(.dark) .shk-sidebar-item--open {
        background-color: color-mix(in srgb, var(--shk-primary-900) 30%, transparent);
        color: var(--shk-primary-300);
      }
      :host-context(.dark) .shk-sidebar-item--open:hover {
        background-color: color-mix(in srgb, var(--shk-primary-900) 45%, transparent);
      }
      /* Closed category that holds the current page. */
      .shk-sidebar-item--current-group {
        color: var(--shk-primary-700);
      }
      .shk-sidebar-item--current-group:hover {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-sidebar-item--current-group {
        color: var(--shk-primary-300);
      }
      :host-context(.dark) .shk-sidebar-item--current-group:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-sidebar-chevron {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        transition: transform 0.2s ease;
      }
      .shk-sidebar-chevron--open {
        transform: rotate(180deg);
      }

      .shk-sidebar-children {
        margin-left: 0.75rem;
        margin-top: 0.25rem;
        padding-left: 0.5rem;
        border-left: 2px solid var(--shk-surface-200);
      }
      .shk-sidebar-children > li + li {
        margin-top: 0.25rem;
      }
      .shk-sidebar-child-item {
        width: 100%;
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.5rem 0.75rem;
        border: 0;
        border-radius: 0.5rem;
        background: transparent;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        transition: all 0.2s ease;
      }
      /* Current page inside a category: same solid colour as a top-level item. */
      .shk-sidebar-child-item.shk-sidebar-item--active {
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        color: #fff;
      }
      .shk-sidebar-child-item--inactive {
        color: var(--shk-surface-600);
      }
      .shk-sidebar-child-item--inactive:hover {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-900);
      }
      :host-context(.dark) .shk-sidebar-child-item--inactive:hover {
        background-color: var(--shk-surface-200);
        color: var(--shk-surface-700);
      }
      .shk-sidebar-child-icon {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
      }
      .shk-sidebar-dot {
        width: 0.375rem;
        height: 0.375rem;
        flex-shrink: 0;
        margin-left: auto;
        border-radius: 9999px;
        background-color: var(--shk-primary-600);
      }
      .shk-sidebar-dot--white {
        background-color: #fff;
      }
      .shk-sidebar-badge {
        flex-shrink: 0;
        padding: 0.125rem 0.5rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 700;
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        color: #fff;
      }
      .shk-sidebar-hidden {
        display: none;
      }

      .shk-sidebar-footer {
        flex-shrink: 0;
        padding: 0.5rem;
      }
      .shk-sidebar-footer:empty {
        display: none;
      }
    `,
  ],
})
export class SidebarComponent {
  private platformId = inject(PLATFORM_ID);
  /** Flat list of navigation items (used when no groups are provided). */
  items = input<SidebarItem[]>([]);
  /** Grouped navigation items; takes precedence over `items`. */
  groups = input<SidebarGroup[]>([]);
  /** Brand title shown at the top of the sidebar. */
  title = input<string>('');
  /** Subtitle under the title. */
  subtitle = input<string>('');
  /** Brand logo image/url shown at the top. */
  logo = input<string>('');
  /** id of the item currently highlighted as active. */
  activeItemId = input<string>('');
  /** Role used to filter items that declare `roles`. */
  userRole = input<string>('');
  /** Whether the sidebar can collapse into a rail. */
  collapsible = input<boolean>(true);
  /** Shows the expand/collapse toggle button. */
  showToggle = input<boolean>(true);
  /** Enables the mobile drawer behaviour below lg breakpoint. */
  responsive = input<boolean>(true);
  /** Keeps the sidebar fixed while the page scrolls. */
  fixed = input<boolean>(false);
  /** Adds a drop shadow to the sidebar. */
  hasShadow = input<boolean>(true);
  /** Width in expanded state. */
  expandedWidth = input<string>('16rem');
  /** Width when collapsed. */
  collapsedWidth = input<string>('5rem');
  /** Group ids opened by default on load. */
  defaultExpanded = input<string[]>([]);
  /** Optional transform applied to item labels (e.g. i18n). */
  labelPipe = input<(label: string) => string>((label: string) => label);
  /** Tooltip for the expand action. */
  expandTooltip = input<string | undefined>(undefined);
  /** Tooltip for the collapse action. */
  collapseTooltip = input<string | undefined>(undefined);
  /**
   * Renders items with a `route` as real links (`routerLink`, `aria-current`):
   * open in a new tab, copy the address, the router navigates. Off by default
   * so apps that navigate in `itemClick` keep working unchanged.
   */
  routerLinks = input<boolean>(false);
  /** Accessible name of the navigation landmark. */
  ariaLabel = input<string>('');
  /** Accordion mode: opening a group closes the others (also when the active item moves to another group). */
  singleExpand = input<boolean>(false);

  private readonly labels = inject(ShkLabels);

  // ---------- Resolved labels (input override → translation key → English) ----------
  protected readonly expandText = computed(
    () => this.expandTooltip() ?? this.labels.get('ui.sidebar.expand', 'Expand'),
  );
  protected readonly collapseText = computed(
    () => this.collapseTooltip() ?? this.labels.get('ui.sidebar.collapse', 'Collapse'),
  );

  /** Collapsed state, bindable with [(collapsed)]. */
  collapsed = model<boolean>(false);
  /** Mobile drawer open state, bindable with [(mobileOpen)]. */
  mobileOpen = model<boolean>(false);

  /** Emitted when a navigation item is clicked. */
  itemClick = output<SidebarItem>();
  /** Emitted with the new collapsed state after toggling. */
  toggle = output<boolean>();

  protected getIcon = (name: any) => getIconFromCentral(name, LucideMenu);
  /** Currently selected item id. */
  protected selectedId = signal('');
  /** Set of group ids currently expanded. */
  protected expandedGroups = signal<Set<string>>(new Set());

  private isBrowser = false;

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.isBrowser = isPlatformBrowser(this.platformId);
    }

    effect(() => {
      this.selectedId.set(this.activeItemId());
    });

    effect(() => {
      const active = this.activeItemId();
      if (!active) return;
      const parent = this.navItems().find((item) => item.children?.some((c) => c.id === active));
      if (parent) {
        const single = untracked(this.singleExpand);
        this.expandedGroups.update((set) => {
          if (set.has(parent.id) && (!single || set.size === 1)) return set;
          const next = single ? new Set<string>() : new Set(set);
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

  /** Current sidebar width depending on the collapsed state. */
  protected width = computed(() =>
    this.collapsed() ? this.collapsedWidth() : this.expandedWidth(),
  );

  private readonly uid = ++nextSidebarId;

  /** Groups to render (role filter applied, empty ones dropped); `items` alone is one untitled group. */
  protected visibleGroups = computed<SidebarGroup[]>(() => {
    const role = this.userRole();
    const allowed = (item: SidebarItem) =>
      !item.roles || item.roles.length === 0 || (!!role && item.roles.includes(role));
    const groups = this.groups().length ? this.groups() : [{ items: this.items() }];
    return groups
      .map((g) => ({ ...g, items: g.items.filter(allowed) }))
      .filter((g) => g.items.length > 0);
  });

  /** Navigation items after group flattening and role filtering. */
  protected navItems = computed<SidebarItem[]>(() => this.visibleGroups().flatMap((g) => g.items));

  protected groupId(index: number): string {
    return `shk-sidebar-${this.uid}-group-${index}`;
  }

  /** Route to render as a link, when `routerLinks` is on and the item is enabled. */
  protected linkOf(item: SidebarItem): string | null {
    return this.routerLinks() && item.route && !item.disabled ? item.route : null;
  }

  /** Closes the mobile drawer when the window grows below lg. */
  @HostListener('window:resize', ['$event'])
  onResize(_event: Event): void {
    if (this.responsive() && this.isBrowser && window.innerWidth < 1024) {
      this.mobileOpen.set(false);
    }
  }

  /** Applies the `labelPipe` transform to an item label. */
  protected label(item: SidebarItem): string {
    return this.labelPipe()(item.label);
  }

  /** Whether the item matches the selected id. */
  protected isItemActive(item: SidebarItem): boolean {
    return !!item.id && item.id === this.selectedId();
  }

  /** Whether one of the item's children is currently active. */
  protected isGroupActive(item: SidebarItem): boolean {
    return item.children?.some((c) => c.id === this.selectedId()) ?? false;
  }

  /** Whether a group is expanded. */
  protected isGroupExpanded(item: SidebarItem): boolean {
    return this.expandedGroups().has(item.id);
  }

  /** Toggles the expanded state of a group. */
  protected toggleGroup(item: SidebarItem): void {
    this.expandedGroups.update((set) => {
      if (set.has(item.id)) {
        const next = new Set(set);
        next.delete(item.id);
        return next;
      }
      const next = this.singleExpand() ? new Set<string>() : new Set(set);
      next.add(item.id);
      return next;
    });
  }

  /** Selects an item, emits `itemClick` and closes the mobile drawer when needed. */
  protected onItemClick(item: SidebarItem): void {
    if (item.disabled) return;
    this.selectedId.set(item.id);
    this.itemClick.emit(item);
    if (this.responsive() && this.isBrowser && window.innerWidth < 1024) {
      this.mobileOpen.set(false);
    }
  }

  /** Toggles collapse (desktop) or the mobile drawer (below lg). */
  protected onToggle(): void {
    if (this.responsive() && this.isBrowser && window.innerWidth < 1024) {
      this.mobileOpen.update((v) => !v);
    } else {
      this.collapsed.update((v) => !v);
      this.toggle.emit(this.collapsed());
    }
  }
}
