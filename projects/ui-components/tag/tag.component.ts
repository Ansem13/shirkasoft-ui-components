import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';
import { LucideDynamicIcon } from '@lucide/angular';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type TagSeverity = 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'contrast';

const SEVERITY_CLASS: Record<TagSeverity, string> = {
  secondary: '_shk-tag-secondary',
  success: '_shk-tag-success',
  info: '_shk-tag-info',
  warning: '_shk-tag-warn',
  danger: '_shk-tag-danger',
  contrast: '_shk-tag-contrast',
};

/** Small label used to highlight a value, status or category. */
@Component({
  selector: 'shk-tag',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LucideDynamicIcon],
  template: `
    <span [class]="tagClass()" [style]="style()">
      @if (icon()) {
        <svg [lucideIcon]="getIcon(icon())" class="shk-tag-icon"></svg>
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
        vertical-align: middle;
        white-space: nowrap;
        line-height: 1rem;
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
  /** Optional leading lucide icon name or component. */
  icon = input<string | any>('');
  /** Inline styles applied to the tag. */
  style = input<Record<string, string | number>>({});
  /** Extra CSS classes. */
  styleClass = input<string>('');

  protected getIcon = getIcon;

  protected tagClass = computed(() => {
    const base = 'shk-tag inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium';
    const severity = SEVERITY_CLASS[this.severity()] ?? SEVERITY_CLASS.secondary;
    const radius = this.rounded() ? 'rounded-full' : 'rounded-md';
    return `${base} ${radius} ${severity} ${this.styleClass()}`.trim();
  });
}
