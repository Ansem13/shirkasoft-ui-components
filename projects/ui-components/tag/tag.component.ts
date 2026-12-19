import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type TagSeverity = 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'contrast';

const SEVERITY_CLASS: Record<TagSeverity, string> = {
  secondary: 'shk-tag-secondary',
  success: 'shk-tag-success',
  info: 'shk-tag-info',
  warning: 'shk-tag-warning',
  danger: 'shk-tag-danger',
  contrast: 'shk-tag-contrast',
};

/** Small label used to highlight a value, status or category. */
@Component({
  selector: 'shk-tag',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  template: `
    <span [class]="tagClass()" [style]="style()">
      @if (icon()) {
        <svg [shkIcon]="getIcon(icon())" class="shk-tag-icon"></svg>
      }
      @if (value() !== undefined && value() !== null) {
        <span>{{ value() }}</span>
      }
      <ng-content></ng-content>
    </span>
  `,
  styles: [
    `
      /* Same vertical alignment with or without icon (an inline-flex box
         starting with an svg has no text baseline and rose a few px), and
         never wraps inside narrow table cells. */
      .shk-tag {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
        padding: 0.125rem 0.5rem;
        font-size: 0.75rem;
        font-weight: 500;
        border-radius: 0.375rem;
        vertical-align: middle;
        white-space: nowrap;
        line-height: 1rem;
      }
      .shk-tag-round {
        border-radius: 9999px;
      }
      .shk-tag-secondary {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-600);
        border: 1px solid color-mix(in srgb, var(--shk-surface-400) 25%, transparent);
      }
      .shk-tag-success {
        background-color: var(--shk-success-50);
        color: var(--shk-success-700);
        border: 1px solid color-mix(in srgb, var(--shk-success-600) 15%, #fff);
      }
      .shk-tag-warning {
        background-color: var(--shk-warning-50);
        color: var(--shk-warning-700);
        border: 1px solid color-mix(in srgb, var(--shk-warning-600) 25%, #fff);
      }
      .shk-tag-info {
        background-color: var(--shk-info-50);
        color: var(--shk-info-600);
        border: 1px solid color-mix(in srgb, var(--shk-info-600) 20%, #fff);
      }
      .shk-tag-danger {
        background-color: var(--shk-error-50);
        color: var(--shk-error-700);
        border: 1px solid color-mix(in srgb, var(--shk-error-600) 20%, #fff);
      }
      .shk-tag-contrast {
        background-color: var(--shk-surface-900);
        color: var(--shk-surface-50);
      }
      :host-context(.dark) .shk-tag-secondary {
        background-color: var(--shk-surface-700);
        color: var(--shk-surface-300);
        border-color: color-mix(in srgb, var(--shk-surface-400) 20%, transparent);
      }
      :host-context(.dark) .shk-tag-success {
        background-color: var(--shk-success-50);
        color: var(--shk-success-400);
        border-color: color-mix(in srgb, var(--shk-success-400) 25%, transparent);
      }
      :host-context(.dark) .shk-tag-warning {
        background-color: var(--shk-warning-50);
        color: var(--shk-warning-400);
        border-color: color-mix(in srgb, var(--shk-warning-400) 25%, transparent);
      }
      :host-context(.dark) .shk-tag-info {
        background-color: var(--shk-info-50);
        color: var(--shk-info-400);
        border-color: color-mix(in srgb, var(--shk-info-400) 25%, transparent);
      }
      :host-context(.dark) .shk-tag-danger {
        background-color: var(--shk-error-50);
        color: var(--shk-error-400);
        border-color: color-mix(in srgb, var(--shk-error-400) 25%, transparent);
      }
      :host-context(.dark) .shk-tag-contrast {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-900);
      }
      .shk-tag-icon {
        width: 0.875rem;
        height: 0.875rem;
        flex-shrink: 0;
      }
    `,
  ],
})
export class TagComponent {
  /** Text shown inside the tag. */
  value = input<string | number>('');
  /** Color variant. Defaults to 'secondary'. */
  severity = input<TagSeverity>('secondary');
  /** Renders the tag with fully rounded corners (pill). */
  rounded = input<boolean>(false);
  /** Optional leading icon: registered name (e.g. `'check'`) or `IconNode` data. */
  icon = input<string | any>('');
  /** Inline styles applied to the tag. */
  style = input<Record<string, string | number>>({});
  /** Extra CSS classes. */
  styleClass = input<string>('');

  protected getIcon = getIcon;

  protected tagClass = computed(() => {
    const severity = SEVERITY_CLASS[this.severity()] ?? SEVERITY_CLASS.secondary;
    const radius = this.rounded() ? 'shk-tag-round' : '';
    return `shk-tag ${radius} ${severity} ${this.styleClass()}`.trim();
  });
}
