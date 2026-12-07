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
      .shk-fieldset-toggle {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        border-radius: 0.5rem;
        color: var(--shk-surface-400);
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
        color: var(--shk-primary-600);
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
