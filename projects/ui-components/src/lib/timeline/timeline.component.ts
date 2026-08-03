import { Component, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  LucideDynamicIcon,
  LucidePlus,
  LucidePencil,
  LucideTrash2,
  LucideCirclePlus,
  LucideCircleHelp,
  LucideCalendar,
  LucideCalendarDays,
  LucideClock,
  LucideTag,
  LucidePackage,
  LucideInfo,
  LucideInbox,
  LucideHotel,
  LucideTicket,
  LucideCar,
  LucideMountain,
  LucideBus,
  LucideShip,
  LucideShield,
  LucideUtensils,
  LucideMapPin,
  LucideUserRound,
} from '@lucide/angular';

const icons: Record<string, any> = {
  plus: LucidePlus,
  pencil: LucidePencil,
  'trash-2': LucideTrash2,
  delete: LucideTrash2,
  'circle-plus': LucideCirclePlus,
  'circle-help': LucideCircleHelp,
  calendar: LucideCalendar,
  'calendar-days': LucideCalendarDays,
  clock: LucideClock,
  tag: LucideTag,
  package: LucidePackage,
  info: LucideInfo,
  inbox: LucideInbox,
  hotel: LucideHotel,
  ticket: LucideTicket,
  car: LucideCar,
  mountain: LucideMountain,
  bus: LucideBus,
  ship: LucideShip,
  shield: LucideShield,
  utensils: LucideUtensils,
  'map-pin': LucideMapPin,
  'user-round': LucideUserRound,
};

function getIcon(name: string): any {
  return icons[name] ?? LucideCircleHelp;
}

/** A chip shown under a sub item (time, pricing model, quantity, etc). */
export interface TimelineMeta {
  icon: string;
  label?: string;
  value: string;
}

/** A row inside a timeline item (e.g. an activity of a tour day). */
export interface TimelineSubItem {
  id: string | number;
  title: string;
  subtitle?: string;
  /** Used to look up icon / color in `iconMap` and `iconColors`. */
  type?: string;
  /** Overrides the resolved icon name. */
  icon?: string;
  /** Hex background for the icon box (fallback). */
  color?: string;
  /** Hex text color for the icon (fallback). */
  colorText?: string;
  /** Custom CSS classes for the icon box (takes precedence over inline colors). */
  iconClass?: string;
  optional?: boolean;
  optionalLabel?: string;
  meta?: TimelineMeta[];
  price?: string | number;
}

/** A single event in the timeline (e.g. a tour day). */
export interface TimelineItem {
  id: string | number;
  /** Text shown inside the marker (falls back to the auto index). */
  markerText?: string | number;
  title?: string;
  subtitle?: string;
  description?: string;
  /** Small pill shown above the title (e.g. "Día 1"). */
  badge?: string | number;
  badgeIcon?: string;
  /** CSS classes for the marker (falls back to the cycled gradient palette). */
  color?: string;
  subItems?: TimelineSubItem[];
}

/** A button rendered in the header. */
export interface TimelineAction {
  label: string;
  icon: string;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

/** An action rendered in the item card footer. */
export interface TimelineItemAction {
  label: string | ((item: TimelineItem) => string);
  icon: string | ((item: TimelineItem) => string);
  onClick: (item: TimelineItem) => void;
  class?: string | ((item: TimelineItem) => string);
  isVisible?: (item: TimelineItem) => boolean;
  isDisabled?: (item: TimelineItem) => boolean;
}

/** An action rendered on hover over a sub item. */
export interface TimelineSubItemAction {
  label: string | ((item: TimelineItem, subItem: TimelineSubItem) => string);
  icon: string | ((item: TimelineItem, subItem: TimelineSubItem) => string);
  onClick: (item: TimelineItem, subItem: TimelineSubItem) => void;
  isVisible?: (item: TimelineItem, subItem: TimelineSubItem) => boolean;
  isDisabled?: (item: TimelineItem, subItem: TimelineSubItem) => boolean;
}

export type TimelineAlignment = 'left' | 'alternate';
export type TimelineMarkerSize = 'sm' | 'md' | 'lg';

export const DEFAULT_MARKER_GRADIENTS: string[] = [
  'bg-gradient-to-br from-blue-500 to-blue-600',
  'bg-gradient-to-br from-emerald-500 to-emerald-600',
  'bg-gradient-to-br from-violet-500 to-violet-600',
  'bg-gradient-to-br from-orange-500 to-orange-600',
  'bg-gradient-to-br from-rose-500 to-rose-600',
  'bg-gradient-to-br from-cyan-500 to-cyan-600',
  'bg-gradient-to-br from-amber-500 to-amber-600',
  'bg-gradient-to-br from-indigo-500 to-indigo-600',
  'bg-gradient-to-br from-teal-500 to-teal-600',
  'bg-gradient-to-br from-pink-500 to-pink-600',
];

/** Supplier-type style palette used by the original wac-app timeline. */
export const DEFAULT_SUPPLIER_ICON_COLORS: Record<
  string,
  { bg: string; text: string }
> = {
  accommodation: { bg: '#3d5a80', text: '#ffffff' },
  air_tickets: { bg: '#98c1d9', text: '#293241' },
  rent_a_car: { bg: '#ee6c4d', text: '#ffffff' },
  excursion: { bg: '#e0fbfc', text: '#293241' },
  transfer: { bg: '#293241', text: '#ffffff' },
  cruise: { bg: '#3d5a80', text: '#ffffff' },
  insurance: { bg: '#98c1d9', text: '#293241' },
  restaurant: { bg: '#6b7280', text: '#ffffff' },
  visit: { bg: '#14b8a6', text: '#ffffff' },
  guide: { bg: '#06b6d4', text: '#ffffff' },
  package: { bg: '#84cc16', text: '#ffffff' },
  other: { bg: '#e0fbfc', text: '#293241' },
};

/** Maps a sub-item `type` to a lucide icon name. */
export const DEFAULT_SUPPLIER_TYPE_ICONS: Record<string, string> = {
  accommodation: 'hotel',
  air_tickets: 'ticket',
  rent_a_car: 'car',
  excursion: 'mountain',
  transfer: 'bus',
  cruise: 'ship',
  insurance: 'shield',
  restaurant: 'utensils',
  visit: 'map-pin',
  guide: 'user-round',
  package: 'package',
  other: 'tag',
};

@Component({
  selector: 'shk-timeline',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, LucideDynamicIcon],
  templateUrl: './timeline.component.html',
  styles: [
    `
      :host {
        display: block;
      }
      .timeline-icon-btn {
        padding: 0.375rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.5rem;
        color: var(--shk-primary-600);
        transition: background-color 0.15s ease-in-out, color 0.15s ease-in-out,
          opacity 0.15s ease-in-out;
      }
      .timeline-icon-btn:hover:not(:disabled) {
        background-color: color-mix(in srgb, var(--shk-primary-50) 60%, transparent);
        color: var(--shk-primary-700);
      }
      .timeline-icon-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .timeline-icon-btn svg {
        width: 0.875rem !important;
        height: 0.875rem !important;
      }
      .shk-timeline-card {
        animation: shk-timeline-fade-in 0.3s ease-out;
      }
      @keyframes shk-timeline-fade-in {
        from {
          opacity: 0;
          transform: translateY(4px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class TimelineComponent {
  protected getIcon = getIcon;

  /** Timeline data. */
  items = input<TimelineItem[]>([]);

  // ---------- Layout ----------
  /** 'left' = line and markers on the left; 'alternate' = cards alternate around a centered line on lg+. */
  alignment = input<TimelineAlignment>('alternate');
  /** Shows/hides the vertical connector line. */
  showLine = input<boolean>(true);
  /** Marker diameter. */
  markerSize = input<TimelineMarkerSize>('md');
  /** Gradient classes cycled across markers when the item has no `color`. */
  markerGradients = input<string[]>(DEFAULT_MARKER_GRADIENTS);
  /** Shows the info column on the opposite side of the card (alternate mode, lg+). */
  showOpposite = input<boolean>(true);
  /** Shows the item description. */
  showDescription = input<boolean>(true);
  /** Shows meta chips inside sub items. */
  showSubItemMeta = input<boolean>(true);
  /** Shows the price of each sub item. */
  showSubItemPrice = input<boolean>(true);
  /** Auto-append "N {subItemCountLabel}" under the title when the item has no subtitle. */
  showSubItemCount = input<boolean>(false);
  subItemCountLabel = input<string>('elementos');

  // ---------- Header ----------
  showHeader = input<boolean>(true);
  headerTitle = input<string>('');
  /** Convenience "add" button in the header. */
  showAddItem = input<boolean>(false);
  addItemLabel = input<string>('Añadir');
  addItemIcon = input<string>('plus');
  addItemTooltip = input<string>('Añadir elemento');
  headerActions = input<TimelineAction[]>([]);

  // ---------- Actions ----------
  /** Renders "+ Añadir sub-elemento" in each card footer. */
  showAddSubItem = input<boolean>(false);
  addSubItemLabel = input<string>('Añadir');
  addSubItemTooltip = input<string>('Añadir sub-elemento');
  itemActions = input<TimelineItemAction[]>([]);
  subItemActions = input<TimelineSubItemAction[]>([]);

  // ---------- Sub-item icon mapping ----------
  /** Maps a sub-item `type` to a lucide icon name. */
  iconMap = input<{ [type: string]: string }>({});
  /** Maps a sub-item `type` to its icon-box colors. */
  iconColors = input<{ [type: string]: { bg: string; text: string } }>({});
  /** Icon used when nothing matches. */
  fallbackIcon = input<string>('circle-help');

  // ---------- Empty state ----------
  showEmptyState = input<boolean>(true);
  emptyMessage = input<string>('Sin elementos');
  emptyIcon = input<string>('calendar-days');

  // ---------- Labels ----------
  editTooltip = input<string>('Editar');
  deleteTooltip = input<string>('Eliminar');
  optionalLabel = input<string>('Opcional');
  noSubItemsMessage = input<string>('');

  /** Custom content templates: keys 'marker', 'opposite', 'content', 'description', 'subItem', 'empty'. */
  customTemplates = input<{ [key: string]: any }>({});

  // ---------- Outputs ----------
  addItem = output<void>();
  addSubItem = output<TimelineItem>();
  itemClick = output<TimelineItem>();
  subItemClick = output<{ item: TimelineItem; subItem: TimelineSubItem }>();

  // ---------- Helpers ----------
  markerText(item: TimelineItem, index: number): string | number {
    return item.markerText ?? index + 1;
  }

  markerClass(item: TimelineItem, index: number): string {
    const base = 'flex items-center justify-center rounded-full text-white shadow-md';
    const size =
      this.markerSize() === 'sm'
        ? 'w-8 h-8 text-xs'
        : this.markerSize() === 'lg'
          ? 'w-12 h-12 text-base'
          : 'w-10 h-10 text-sm';
    const color = item.color || this.markerGradients()[index % this.markerGradients().length];
    return `${base} ${size} ${color}`;
  }

  markerColumnClass(): string {
    const size =
      this.markerSize() === 'sm' ? 'w-8' : this.markerSize() === 'lg' ? 'w-12' : 'w-10';
    return `relative z-10 flex justify-center shrink-0 ${size}`;
  }

  alternateMarkerColumnClass(): string {
    return `${this.markerColumnClass()} lg:absolute lg:left-1/2 lg:-translate-x-1/2 lg:top-0`;
  }

  lineClass(): string {
    const pos =
      this.markerSize() === 'sm' ? 'left-4' : this.markerSize() === 'lg' ? 'left-6' : 'left-5';
    const base = `absolute top-4 bottom-4 w-px _shk-bg-surface-200 dark:[background-color:var(--shk-surface-200)] ${pos}`;
    if (this.alignment() === 'alternate') {
      return `${base} lg:left-1/2 lg:-translate-x-1/2`;
    }
    return base;
  }

  subItemIconName(sub: TimelineSubItem): string {
    const type = sub.type || '';
    return sub.icon || this.iconMap()[type] || this.fallbackIcon();
  }

  subItemStyle(sub: TimelineSubItem): { [key: string]: string } | undefined {
    const palette = this.iconColors()[sub.type || ''];
    if (palette) return { 'background-color': palette.bg, color: palette.text };
    return {
      'background-color': sub.color || '#6b7280',
      color: sub.colorText || '#ffffff',
    };
  }

  // ---------- Header actions ----------
  isHeaderActionVisible(action: TimelineAction): boolean {
    return action.isVisible ? action.isVisible() : true;
  }

  isHeaderActionDisabled(action: TimelineAction): boolean {
    return action.isDisabled ? action.isDisabled() : false;
  }

  // ---------- Item actions ----------
  getItemActionLabel(action: TimelineItemAction, item: TimelineItem): string {
    return typeof action.label === 'function' ? action.label(item) : action.label;
  }

  getItemActionIconName(action: TimelineItemAction, item: TimelineItem): string {
    return typeof action.icon === 'function' ? action.icon(item) : action.icon;
  }

  getItemActionClass(action: TimelineItemAction, item: TimelineItem): string {
    if (!action.class) return '';
    return typeof action.class === 'function' ? action.class(item) : action.class;
  }

  isItemActionVisible(action: TimelineItemAction, item: TimelineItem): boolean {
    return action.isVisible ? action.isVisible(item) : true;
  }

  isItemActionDisabled(action: TimelineItemAction, item: TimelineItem): boolean {
    return action.isDisabled ? action.isDisabled(item) : false;
  }

  // ---------- Sub-item actions ----------
  getSubItemActionLabel(action: TimelineSubItemAction, item: TimelineItem, sub: TimelineSubItem): string {
    return typeof action.label === 'function' ? action.label(item, sub) : action.label;
  }

  getSubItemActionIconName(action: TimelineSubItemAction, item: TimelineItem, sub: TimelineSubItem): string {
    return typeof action.icon === 'function' ? action.icon(item, sub) : action.icon;
  }

  isSubItemActionVisible(action: TimelineSubItemAction, item: TimelineItem, sub: TimelineSubItem): boolean {
    return action.isVisible ? action.isVisible(item, sub) : true;
  }

  isSubItemActionDisabled(action: TimelineSubItemAction, item: TimelineItem, sub: TimelineSubItem): boolean {
    return action.isDisabled ? action.isDisabled(item, sub) : false;
  }
}
