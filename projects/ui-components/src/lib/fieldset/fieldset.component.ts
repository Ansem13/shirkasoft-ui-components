import { Component, input, model, output, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  LucideDynamicIcon,
  LucideChevronDown,
  LucideChevronRight,
  LucidePlus,
  LucidePencil,
  LucideTrash2,
  LucideInfo,
} from '@lucide/angular';

const icons: Record<string, any> = {
  'chevron-down': LucideChevronDown,
  'chevron-right': LucideChevronRight,
  plus: LucidePlus,
  pencil: LucidePencil,
  'trash-2': LucideTrash2,
  info: LucideInfo,
};

function getIcon(name: string): any {
  return icons[name] ?? LucideChevronRight;
}

/** An action button rendered on the right side of the fieldset header. */
export interface FieldsetHeaderAction {
  label: string;
  icon: string;
  onClick: () => void;
  class?: string;
  isVisible?: () => boolean;
  isDisabled?: () => boolean;
}

let fieldsetCounter = 0;

@Component({
  selector: 'shk-fieldset',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, LucideDynamicIcon],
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
  protected getIcon = getIcon;

  /** Title shown in the header. */
  legend = input<string>('');
  /** Collapsed state (default: collapsed). Two-way bindable with [(collapsed)]. */
  collapsed = model<boolean>(true);
  /** Whether the header toggles the content. */
  toggleable = input<boolean>(true);
  /** Shows the expand/collapse icon button. */
  showToggleIcon = input<boolean>(true);
  /** Optional leading icon shown next to the legend. */
  icon = input<string>('');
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
  hasShadow = input<boolean>(true);
  expandLabel = input<string>('Expandir');
  collapseLabel = input<string>('Colapsar');

  /** Emits the new expanded state when toggled. */
  toggle = output<boolean>();
  expand = output<void>();
  collapse = output<void>();

  contentId = `shk-fieldset-content-${++fieldsetCounter}`;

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

  isHeaderActionVisible(action: FieldsetHeaderAction): boolean {
    return action.isVisible ? action.isVisible() : true;
  }

  isHeaderActionDisabled(action: FieldsetHeaderAction): boolean {
    return action.isDisabled ? action.isDisabled() : false;
  }
}
