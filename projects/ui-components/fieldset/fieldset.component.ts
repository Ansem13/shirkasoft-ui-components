import { Component, computed, inject, input, model, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective, LucideChevronRight } from 'shirkasoft-ui-components/icons';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';

/** An action button rendered on the right side of the fieldset header. */
export interface FieldsetHeaderAction {
  label: string;
  icon: string | any;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

let fieldsetCounter = 0;

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Collapsible content group with a legend header, optional leading icon,
 * badge and action buttons on the right side.
 */
@Component({
  selector: 'shk-fieldset',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ShkIconDirective],
  templateUrl: './fieldset.component.html',
  styles: [
    `
      :host {
        display: block;
      }
      .shk-fieldset {
        border-radius: 0.75rem;
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        overflow: hidden;
      }
      .shk-fieldset-shadow {
        box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
      }
      :host-context(.dark) .shk-fieldset {
        background-color: var(--shk-surface-50);
      }
      .shk-fieldset-header {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
      }
      .shk-fieldset-header-open {
        border-bottom: 1px solid var(--shk-surface-200);
      }
      .shk-fieldset-trigger {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        flex: 1;
        min-width: 0;
        text-align: left;
      }
      .shk-fieldset-trigger:disabled {
        cursor: default;
      }
      .shk-fieldset-icon {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        color: var(--shk-primary-700);
      }
      .shk-fieldset-legend {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--shk-surface-800);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-fieldset-badge {
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        padding: 0.125rem 0.5rem;
        border-radius: 9999px;
        font-size: 0.75rem;
        line-height: 1rem;
        font-weight: 600;
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-700);
      }
      :host-context(.dark) .shk-fieldset-badge {
        background-color: var(--shk-primary-900);
        color: var(--shk-primary-300);
      }
      .shk-fieldset-actions {
        display: flex;
        align-items: center;
        gap: 0.125rem;
        flex-shrink: 0;
      }
      .shk-fieldset-action-wrap {
        position: relative;
      }
      .shk-fieldset-action-icon {
        width: 0.875rem;
        height: 0.875rem;
      }
      .shk-fieldset-tooltip {
        position: absolute;
        bottom: 100%;
        left: 50%;
        transform: translateX(-50%);
        margin-bottom: 0.25rem;
        padding: 0.25rem 0.5rem;
        border-radius: 0.25rem;
        background-color: var(--shk-tooltip-bg);
        color: var(--shk-tooltip-text);
        font-size: 0.75rem;
        white-space: nowrap;
        opacity: 0;
        transition: opacity 0.15s ease;
        pointer-events: none;
        z-index: 9999;
        box-shadow:
          0 10px 15px -3px rgb(0 0 0 / 0.1),
          0 4px 6px -4px rgb(0 0 0 / 0.1);
      }
      .shk-fieldset-action-wrap:hover .shk-fieldset-tooltip {
        opacity: 1;
      }
      .shk-fieldset-toggle-icon {
        width: 1rem;
        height: 1rem;
        transition: transform 0.15s ease;
      }
      .shk-fieldset-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        border-radius: 0.5rem;
        color: var(--shk-surface-500);
        transition: background-color 0.15s ease-in-out, color 0.15s ease-in-out;
      }
      .shk-fieldset-toggle:hover:not(:disabled) {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-700);
      }
      .shk-fieldset-toggle:disabled {
        cursor: default;
      }
      .shk-fieldset-toggle svg {
        width: 1rem !important;
        height: 1rem !important;
      }
      .fieldset-action-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        padding: 0.375rem;
        border-radius: 0.5rem;
        color: var(--shk-primary-700);
        transition: background-color 0.15s ease-in-out, color 0.15s ease-in-out,
          opacity 0.15s ease-in-out;
      }
      .fieldset-action-btn:hover:not(:disabled) {
        background-color: color-mix(in srgb, var(--shk-primary-50) 60%, transparent);
        color: var(--shk-primary-700);
      }
      .fieldset-action-btn:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .fieldset-action-btn svg {
        width: 0.875rem !important;
        height: 0.875rem !important;
      }
      .shk-fieldset-content {
        padding: 0.875rem 1rem;
        animation: shk-fieldset-fade 0.25s ease-out;
      }
      @keyframes shk-fieldset-fade {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .shk-fieldset-icon,
      .dark .shk-fieldset-icon,
      :host-context(.dark) .fieldset-action-btn,
      .dark .fieldset-action-btn {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class FieldsetComponent {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideChevronRight);

  /** Title shown in the header. */
  legend = input<string>('');
  /** Collapsed state (default: collapsed). Two-way bindable with [(collapsed)]. */
  collapsed = model<boolean>(true);
  /** Whether the header toggles the content. */
  toggleable = input<boolean>(true);
  /** Shows the expand/collapse icon button. */
  showToggleIcon = input<boolean>(true);
  /** Optional leading icon shown next to the legend. */
  icon = input<string | any>('');
  /** Optional badge/count shown after the legend. */
  badge = input<string | number>('');
  /** CSS classes for the badge (override). */
  badgeClass = input<string>('');
  /** Icon shown when collapsed. */
  collapsedIcon = input<string>('chevron-right');
  /** Icon shown when expanded. */
  expandedIcon = input<string>('chevron-down');
  /** Action buttons rendered on the right side of the header. */
  headerActions = input<FieldsetHeaderAction[]>([]);
  /** Custom content templates: key 'legend' (context: $implicit collapsed, expanded). */
  customTemplates = input<{ [key: string]: any }>({});
  /** CSS classes for the extra shadow styling of the panel. */
  hasShadow = input<boolean>(true);
  /** Accessible label for the expand action. */
  expandLabel = input<string | undefined>(undefined);
  /** Accessible label for the collapse action. */
  collapseLabel = input<string | undefined>(undefined);

  private readonly labels = inject(ShkLabels);

  // ---------- Resolved labels (input override → translation key → English) ----------
  protected readonly expandText = computed(
    () => this.expandLabel() ?? this.labels.get('ui.fieldset.expand', 'Expand'),
  );
  protected readonly collapseText = computed(
    () => this.collapseLabel() ?? this.labels.get('ui.fieldset.collapse', 'Collapse'),
  );

  /** Emits the new expanded state when toggled. */
  toggle = output<boolean>();
  /** Emitted when the fieldset is expanded. */
  expand = output<void>();
  /** Emitted when the fieldset is collapsed. */
  collapse = output<void>();

  /** Stable id linking the header button and the content region. */
  contentId = `shk-fieldset-content-${++fieldsetCounter}`;

  /** Toggles the collapsed state and emits the new state (unless not toggleable). */
  onToggle(): void {
    if (!this.toggleable()) return;
    const wasCollapsed = this.collapsed();
    const nowExpanded = wasCollapsed;
    this.collapsed.set(!wasCollapsed);
    this.toggle.emit(nowExpanded);
    if (nowExpanded) {
      this.expand.emit();
    } else {
      this.collapse.emit();
    }
  }

  /** Whether a header action can be rendered. */
  isHeaderActionVisible(action: FieldsetHeaderAction): boolean {
    return action.isVisible ? action.isVisible() : true;
  }

  /** Whether a header action should be disabled. */
  isHeaderActionDisabled(action: FieldsetHeaderAction): boolean {
    return action.isDisabled ? action.isDisabled() : false;
  }
}
