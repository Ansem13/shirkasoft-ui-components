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
} from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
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

/**
 * Collapsible vertical navigation sidebar with groups, icons, badges,
 * role-based filtering, responsive mobile drawer and tooltips.
 */
@Component({
  selector: 'shk-sidebar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ShkIconDirective, TooltipComponent],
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

  /** Current sidebar width depending on the collapsed state. */
  protected width = computed(() =>
    this.collapsed() ? this.collapsedWidth() : this.expandedWidth(),
  );

  /** Navigation items after group flattening and role filtering. */
  protected navItems = computed<SidebarItem[]>(() => {
    const role = this.userRole();
    const base = this.groups().length ? this.groups().flatMap((g) => g.items) : this.items();
    return base.filter((item) => {
      if (!item.roles || item.roles.length === 0) return true;
      return role ? item.roles.includes(role) : false;
    });
  });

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
      const next = new Set(set);
      if (next.has(item.id)) {
        next.delete(item.id);
      } else {
        next.add(item.id);
      }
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
