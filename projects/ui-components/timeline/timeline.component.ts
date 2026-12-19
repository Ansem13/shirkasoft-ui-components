import { Component, computed, inject, input, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import {
  ShkIconDirective,
  LucideCircleQuestionMark,
  LucideBus,
  LucideCar,
  LucideHotel,
  LucideMapPin,
  LucideMountain,
  LucidePackage,
  LucideShield,
  LucideShip,
  LucideTag,
  LucideTicket,
  LucideUserRound,
  LucideUtensils,
} from 'shirkasoft-ui-components/icons';
import { getIcon as getIconFromCentral, isIconResolver } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** A chip shown under a sub item (time, pricing model, quantity, etc). */
export interface TimelineMeta {
  icon: string | any;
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
  /** Overrides the resolved icon (registered name or `IconNode` data). */
  icon?: string | any;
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
  badgeIcon?: string | any;
  /** CSS classes for the marker (falls back to the cycled gradient palette). */
  color?: string;
  subItems?: TimelineSubItem[];
}

/** A button rendered in the header. */
export interface TimelineAction {
  label: string;
  icon: string | any;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

/** An action rendered in the item card footer. */
export interface TimelineItemAction {
  label: string | ((item: TimelineItem) => string);
  icon: string | any | ((item: TimelineItem) => string | any);
  onClick: (item: TimelineItem) => void;
  class?: string | ((item: TimelineItem) => string);
  isVisible?: (item: TimelineItem) => boolean;
  isDisabled?: (item: TimelineItem) => boolean;
}

/** An action rendered on hover over a sub item. */
export interface TimelineSubItemAction {
  label: string | ((item: TimelineItem, subItem: TimelineSubItem) => string);
  icon: string | any | ((item: TimelineItem, subItem: TimelineSubItem) => string | any);
  onClick: (item: TimelineItem, subItem: TimelineSubItem) => void;
  isVisible?: (item: TimelineItem, subItem: TimelineSubItem) => boolean;
  isDisabled?: (item: TimelineItem, subItem: TimelineSubItem) => boolean;
}

export type TimelineAlignment = 'left' | 'alternate' | 'split';
export type TimelineMarkerSize = 'sm' | 'md' | 'lg';

export const DEFAULT_MARKER_GRADIENTS: string[] = [
  'shk-timeline-gradient-1',
  'shk-timeline-gradient-2',
  'shk-timeline-gradient-3',
  'shk-timeline-gradient-4',
  'shk-timeline-gradient-5',
  'shk-timeline-gradient-6',
  'shk-timeline-gradient-7',
  'shk-timeline-gradient-8',
  'shk-timeline-gradient-9',
  'shk-timeline-gradient-10',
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

/** Maps a sub-item `type` to its icon data (`IconNode`). */
export const DEFAULT_SUPPLIER_TYPE_ICONS: Record<string, any> = {
  accommodation: LucideHotel,
  air_tickets: LucideTicket,
  rent_a_car: LucideCar,
  excursion: LucideMountain,
  transfer: LucideBus,
  cruise: LucideShip,
  insurance: LucideShield,
  restaurant: LucideUtensils,
  visit: LucideMapPin,
  guide: LucideUserRound,
  package: LucidePackage,
  other: LucideTag,
};

@Component({
  selector: 'shk-timeline',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ShkIconDirective],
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
        color: var(--shk-primary-700);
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
      .shk-timeline > * + * {
        margin-top: 1rem;
      }
      .shk-timeline-header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem;
      }
      .shk-timeline-header-title {
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 600;
        color: var(--shk-surface-700);
      }
      .shk-timeline-header-actions {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        margin-left: auto;
      }
      .shk-timeline-action-btn {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.375rem 0.75rem;
        border: 0;
        border-radius: 0.375rem;
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        color: #fff;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          border-color 0.15s ease;
      }
      .shk-timeline-action-btn:hover:not(:disabled) {
        background-color: var(--shk-primary-solid-hover, var(--shk-primary-800));
      }
      .shk-timeline-action-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .shk-timeline-track {
        position: relative;
      }
      .shk-timeline-line {
        position: absolute;
        top: 1rem;
        bottom: 1rem;
        width: 1px;
        background-color: var(--shk-surface-200);
      }
      .shk-timeline-line--sm {
        left: 1rem;
      }
      .shk-timeline-line--md {
        left: 1.25rem;
      }
      .shk-timeline-line--lg {
        left: 1.5rem;
      }
      @media (min-width: 1024px) {
        .shk-timeline-line--center {
          left: 50%;
          transform: translateX(-50%);
        }
      }

      .shk-timeline-row {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 1rem;
      }
      @media (min-width: 1024px) {
        .shk-timeline-row--alternate,
        .shk-timeline-row--split {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0;
        }
      }

      .shk-timeline-marker-col {
        position: relative;
        z-index: 10;
        display: flex;
        justify-content: center;
        flex-shrink: 0;
      }
      .shk-timeline-marker-col--sm {
        width: 2rem;
      }
      .shk-timeline-marker-col--md {
        width: 2.5rem;
      }
      .shk-timeline-marker-col--lg {
        width: 3rem;
      }
      @media (min-width: 1024px) {
        .shk-timeline-marker-col--center {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          top: 0;
        }
      }

      .shk-timeline-marker {
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 9999px;
        color: #fff;
        box-shadow:
          0 4px 6px -1px rgb(0 0 0 / 0.1),
          0 2px 4px -2px rgb(0 0 0 / 0.1);
      }
      .shk-timeline-marker--sm {
        width: 2rem;
        height: 2rem;
        font-size: 0.75rem;
        line-height: 1rem;
      }
      .shk-timeline-marker--md {
        width: 2.5rem;
        height: 2.5rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
      }
      .shk-timeline-marker--lg {
        width: 3rem;
        height: 3rem;
        font-size: 1rem;
        line-height: 1.5rem;
      }
      .shk-timeline-marker-text {
        font-weight: 700;
      }
      .shk-timeline-gradient-1 {
        background-image: linear-gradient(to bottom right, #3b82f6, #2563eb);
      }
      .shk-timeline-gradient-2 {
        background-image: linear-gradient(to bottom right, #10b981, #059669);
      }
      .shk-timeline-gradient-3 {
        background-image: linear-gradient(to bottom right, #8b5cf6, #7c3aed);
      }
      .shk-timeline-gradient-4 {
        background-image: linear-gradient(to bottom right, #f97316, #ea580c);
      }
      .shk-timeline-gradient-5 {
        background-image: linear-gradient(to bottom right, #f43f5e, #e11d48);
      }
      .shk-timeline-gradient-6 {
        background-image: linear-gradient(to bottom right, #06b6d4, #0891b2);
      }
      .shk-timeline-gradient-7 {
        background-image: linear-gradient(to bottom right, #f59e0b, #d97706);
      }
      .shk-timeline-gradient-8 {
        background-image: linear-gradient(to bottom right, #6366f1, #4f46e5);
      }
      .shk-timeline-gradient-9 {
        background-image: linear-gradient(to bottom right, #14b8a6, #0d9488);
      }
      .shk-timeline-gradient-10 {
        background-image: linear-gradient(to bottom right, #ec4899, #db2777);
      }

      .shk-timeline-content {
        flex: 1;
        min-width: 0;
      }
      @media (min-width: 1024px) {
        .shk-timeline-content--order-first {
          order: 1;
          padding-right: 3rem;
        }
        .shk-timeline-content--order-second {
          order: 2;
          padding-left: 3rem;
        }
      }
      .shk-timeline-opposite {
        display: none;
      }
      @media (min-width: 1024px) {
        .shk-timeline-opposite {
          display: flex;
          align-items: center;
        }
        .shk-timeline-opposite--right {
          order: 2;
          padding-left: 3rem;
        }
        .shk-timeline-opposite--left {
          order: 1;
          justify-content: flex-end;
          padding-right: 3rem;
        }
      }
      .shk-timeline-opposite--split {
        display: none;
      }
      @media (min-width: 1024px) {
        .shk-timeline-opposite--split {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding-right: 3rem;
          order: 1;
          text-align: right;
        }
        .shk-timeline-content--split-right {
          order: 2;
          padding-left: 3rem;
        }
      }

      .shk-timeline-card {
        margin-bottom: 1rem;
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.75rem;
        box-shadow:
          0 1px 3px 0 rgb(0 0 0 / 0.1),
          0 1px 2px -1px rgb(0 0 0 / 0.1);
        animation: shk-timeline-fade-in 0.3s ease-out;
      }
      :host-context(.dark) .shk-timeline-card {
        background-color: var(--shk-surface-50);
      }
      .shk-timeline-card-head {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 1rem 1rem 0.5rem;
      }
      @media (min-width: 1024px) {
        .shk-timeline-card-head--mobile {
          display: none;
        }
      }
      .shk-timeline-card-desc {
        padding: 0.75rem 1rem 0;
      }
      .shk-timeline-desc-text {
        margin: 0;
        font-size: 0.875rem;
        line-height: 1.625;
        color: var(--shk-surface-600);
      }
      .shk-timeline-subitems {
        margin-top: 0.5rem;
      }
      .shk-timeline-empty {
        padding: 1.5rem 1rem;
        text-align: center;
      }
      .shk-timeline-empty-inner {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-500);
      }
      .shk-timeline-empty-italic {
        font-style: italic;
      }
      .shk-timeline-card-footer {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.5rem 1rem;
        border-bottom-left-radius: 0.75rem;
        border-bottom-right-radius: 0.75rem;
        background-color: var(--shk-surface-50);
        border-top: 1px solid var(--shk-surface-200);
      }
      .shk-timeline-add-sub {
        position: relative;
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.375rem 0.75rem;
        border: 0;
        border-radius: 0.5rem;
        background: transparent;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 500;
        color: var(--shk-primary-700);
        cursor: pointer;
        transition:
          color 0.15s ease,
          background-color 0.15s ease,
          border-color 0.15s ease;
      }
      .shk-timeline-add-sub:hover {
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-timeline-add-sub:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-timeline-spacer {
        flex: 1;
      }
      .shk-timeline-action-wrap {
        position: relative;
      }
      .shk-timeline-icon-xs {
        width: 0.75rem;
        height: 0.75rem;
        flex-shrink: 0;
      }
      .shk-timeline-icon-sm {
        width: 0.875rem;
        height: 0.875rem;
        flex-shrink: 0;
      }
      .shk-timeline-icon-md {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
      }
      .shk-timeline-icon-lg {
        width: 2rem;
        height: 2rem;
        flex-shrink: 0;
      }

      .shk-timeline-tooltip {
        position: absolute;
        left: 50%;
        transform: translateX(-50%);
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
      .shk-timeline-tooltip--above {
        bottom: 100%;
        margin-bottom: 0.25rem;
      }
      .shk-timeline-tooltip--below {
        top: 100%;
        margin-top: 0.25rem;
      }
      .shk-timeline-hover-group:hover > .shk-timeline-tooltip {
        opacity: 1;
      }

      .shk-timeline-subitem {
        padding: 0.75rem 1rem;
        border-top: 1px solid var(--shk-surface-100);
        transition:
          color 0.2s ease,
          background-color 0.2s ease,
          border-color 0.2s ease;
      }
      .shk-timeline-subitem:hover {
        background-color: color-mix(in srgb, var(--shk-primary-50) 30%, transparent);
      }
      :host-context(.dark) .shk-timeline-subitem {
        border-top-color: var(--shk-surface-700);
      }
      :host-context(.dark) .shk-timeline-subitem:hover {
        background-color: color-mix(in srgb, var(--shk-primary-900) 10%, transparent);
      }
      .shk-timeline-subitem--last {
        border-bottom-left-radius: 0.75rem;
        border-bottom-right-radius: 0.75rem;
      }
      .shk-timeline-subitem-row {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
      }
      .shk-timeline-sub-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 0.5rem;
        flex-shrink: 0;
        margin-top: 0.125rem;
      }
      .shk-timeline-sub-body {
        flex: 1;
        min-width: 0;
      }
      .shk-timeline-sub-title-row {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex-wrap: wrap;
      }
      .shk-timeline-optional {
        font-size: 10px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.025em;
        padding: 0.125rem 0.375rem;
        border-radius: 0.25rem;
        background-color: var(--shk-amber-50);
        color: var(--shk-amber-700);
      }
      :host-context(.dark) .shk-timeline-optional {
        color: var(--shk-amber-400);
      }
      .shk-timeline-sub-title {
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        color: var(--shk-surface-800);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-timeline-sub-subtitle {
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-surface-500);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-timeline-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        column-gap: 0.75rem;
        row-gap: 0.25rem;
        margin-top: 0.375rem;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-surface-500);
      }
      .shk-timeline-meta-item {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }
      .shk-timeline-meta-label {
        font-weight: 500;
      }
      .shk-timeline-sub-actions {
        display: flex;
        align-items: center;
        gap: 0.125rem;
        flex-shrink: 0;
      }
      .shk-timeline-price {
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 600;
        color: var(--shk-surface-700);
        margin-right: 0.25rem;
      }
      .shk-timeline-sub-action {
        transition: opacity 0.15s ease;
      }
      @media (min-width: 1024px) {
        .shk-timeline-sub-action {
          opacity: 0;
        }
        .shk-timeline-subitem:hover .shk-timeline-sub-action {
          opacity: 1;
        }
      }

      .shk-timeline-info-badge {
        margin-bottom: 0.5rem;
      }
      .shk-timeline-badge {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.25rem 0.625rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 600;
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-600);
      }
      .shk-timeline-info-title {
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-timeline-info-subtitle {
        margin-top: 0.25rem;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-surface-500);
      }
      .shk-timeline-info-description {
        line-height: 1.625;
      }

      .shk-timeline-empty-state {
        text-align: center;
        padding-top: 3rem;
        padding-bottom: 3rem;
      }
      .shk-timeline-empty-icon-wrap {
        width: 4rem;
        height: 4rem;
        margin: 0 auto 1rem;
        background-color: var(--shk-surface-100);
        border-radius: 9999px;
        display: flex;
        align-items: center;
        justify-content: center;
      }
      .shk-timeline-empty-icon {
        color: var(--shk-surface-500);
      }
      .shk-timeline-empty-text {
        margin: 0;
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-500);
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

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .timeline-icon-btn,
      .dark .timeline-icon-btn,
      :host-context(.dark) .shk-timeline-add-sub,
      .dark .shk-timeline-add-sub {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class TimelineComponent {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideCircleQuestionMark);

  private readonly labels = inject(ShkLabels);

  /** Timeline data. */
  items = input<TimelineItem[]>([]);

  // ---------- Layout ----------
  /** 'left' = line and markers on the left; 'alternate' = cards alternate around a centered line on lg+; 'split' = markers centered with days on the left and activities on the right. */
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
  subItemCountLabel = input<string | undefined>(undefined);

  // ---------- Header ----------
  showHeader = input<boolean>(true);
  headerTitle = input<string>('');
  /** Convenience "add" button in the header. */
  showAddItem = input<boolean>(false);
  addItemLabel = input<string | undefined>(undefined);
  addItemIcon = input<string>('plus');
  addItemTooltip = input<string | undefined>(undefined);
  headerActions = input<TimelineAction[]>([]);

  // ---------- Actions ----------
  /** Renders "+ Añadir sub-elemento" in each card footer. */
  showAddSubItem = input<boolean>(false);
  addSubItemLabel = input<string | undefined>(undefined);
  addSubItemTooltip = input<string | undefined>(undefined);
  itemActions = input<TimelineItemAction[]>([]);
  subItemActions = input<TimelineSubItemAction[]>([]);

  // ---------- Sub-item icon mapping ----------
  /** Maps a sub-item `type` to an icon (registered name or `IconNode` data). */
  iconMap = input<{ [type: string]: string | any }>({});
  /** Maps a sub-item `type` to its icon-box colors. */
  iconColors = input<{ [type: string]: { bg: string; text: string } }>({});
  /** Icon used when nothing matches. */
  fallbackIcon = input<string | any>('circle-help');

  // ---------- Empty state ----------
  showEmptyState = input<boolean>(true);
  emptyMessage = input<string | undefined>(undefined);
  emptyIcon = input<string | any>('calendar-days');

  // ---------- Labels ----------
  /** Kept for backwards compatibility: item actions carry their own labels. */
  editTooltip = input<string | undefined>(undefined);
  /** Kept for backwards compatibility: item actions carry their own labels. */
  deleteTooltip = input<string | undefined>(undefined);
  optionalLabel = input<string | undefined>(undefined);
  /** Empty hides the placeholder entirely. */
  noSubItemsMessage = input<string>('');

  /** Custom content templates: keys 'marker', 'opposite', 'content', 'description', 'subItem', 'empty'. */
  customTemplates = input<{ [key: string]: any }>({});

  // ---------- Resolved labels (input override → translation key → English) ----------
  protected readonly countText = computed(
    () => this.subItemCountLabel() ?? this.labels.get('ui.timeline.items', 'items'),
  );
  protected readonly addText = computed(
    () => this.addItemLabel() ?? this.labels.get('ui.timeline.add', 'Add'),
  );
  protected readonly addTooltipText = computed(
    () => this.addItemTooltip() ?? this.labels.get('ui.timeline.addItem', 'Add item'),
  );
  protected readonly addSubText = computed(
    () => this.addSubItemLabel() ?? this.labels.get('ui.timeline.add', 'Add'),
  );
  protected readonly addSubTooltipText = computed(
    () => this.addSubItemTooltip() ?? this.labels.get('ui.timeline.addSubItem', 'Add sub-item'),
  );
  protected readonly emptyText = computed(
    () => this.emptyMessage() ?? this.labels.get('ui.timeline.empty', 'No items'),
  );
  protected readonly optionalText = computed(
    () => this.optionalLabel() ?? this.labels.get('ui.timeline.optional', 'Optional'),
  );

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
    const size = this.markerSize();
    const color = item.color || this.markerGradients()[index % this.markerGradients().length];
    return `shk-timeline-marker shk-timeline-marker--${size} ${color}`;
  }

  markerColumnClass(): string {
    return `shk-timeline-marker-col shk-timeline-marker-col--${this.markerSize()}`;
  }

  alternateMarkerColumnClass(): string {
    return `${this.markerColumnClass()} shk-timeline-marker-col--center`;
  }

  lineClass(): string {
    const size = this.markerSize();
    let cls = `shk-timeline-line shk-timeline-line--${size}`;
    if (this.alignment() === 'alternate' || this.alignment() === 'split') {
      cls += ' shk-timeline-line--center';
    }
    return cls;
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

  getItemActionIconName(action: TimelineItemAction, item: TimelineItem): any {
    const icon = action.icon;
    return isIconResolver(icon) ? icon(item) : icon;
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

  getSubItemActionIconName(action: TimelineSubItemAction, item: TimelineItem, sub: TimelineSubItem): any {
    const icon = action.icon;
    return isIconResolver(icon) ? icon(item, sub) : icon;
  }

  isSubItemActionVisible(action: TimelineSubItemAction, item: TimelineItem, sub: TimelineSubItem): boolean {
    return action.isVisible ? action.isVisible(item, sub) : true;
  }

  isSubItemActionDisabled(action: TimelineSubItemAction, item: TimelineItem, sub: TimelineSubItem): boolean {
    return action.isDisabled ? action.isDisabled(item, sub) : false;
  }
}
