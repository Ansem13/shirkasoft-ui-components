import { Component, computed, input, output, ChangeDetectionStrategy } from '@angular/core';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

export type ButtonSeverity =
  'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'help' | 'contrast';
export type ButtonSize = 'small' | 'large';
export type ButtonIconPosition = 'left' | 'right' | 'top' | 'bottom';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Generic button with icon, severity variants, loading state and sizes. */
@Component({
  selector: 'shk-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  template: `
    <button
      [attr.type]="type()"
      class="shk-button"
      [class.shk-button-primary]="severity() === 'primary' || !severity()"
      [class.shk-button-secondary]="severity() === 'secondary'"
      [class.shk-button-success]="severity() === 'success'"
      [class.shk-button-info]="severity() === 'info'"
      [class.shk-button-warning]="severity() === 'warning'"
      [class.shk-button-danger]="severity() === 'danger'"
      [class.shk-button-help]="severity() === 'help'"
      [class.shk-button-contrast]="severity() === 'contrast'"
      [class.shk-button-outlined]="outlined()"
      [class.shk-button-text]="text()"
      [class.shk-button-raised]="raised()"
      [class.shk-button-rounded]="rounded()"
      [class.shk-button-sm]="size() === 'small'"
      [class.shk-button-lg]="size() === 'large'"
      [class.shk-button-icon-right]="iconPos() === 'right'"
      [class.shk-button-icon-top]="iconPos() === 'top'"
      [class.shk-button-icon-bottom]="iconPos() === 'bottom'"
      [class.shk-button-icon-only]="iconOnly()"
      [class.shk-button-loading]="loading()"
      [class]="styleClass()"
      [style]="style()"
      [disabled]="disabled() || loading()"
      [attr.aria-label]="ariaLabel() || undefined"
      [attr.aria-expanded]="ariaExpanded() ?? undefined"
      [attr.aria-pressed]="ariaPressed() ?? undefined"
      [attr.aria-haspopup]="ariaHaspopup() || undefined"
      [attr.aria-controls]="ariaControls() || undefined"
      [attr.aria-keyshortcuts]="ariaKeyshortcuts() || undefined"
      [attr.title]="title() || undefined"
      (click)="onClick.emit($event)"
    >
      @if (loading()) {
        <svg [shkIcon]="getIcon(loadingIcon())" class="shk-button-icon shk-button-spin"></svg>
      } @else if (icon()) {
        <svg [shkIcon]="getIcon(icon())" class="shk-button-icon"></svg>
      }
      @if (label()) {
        <span>{{ loading() && loadingText() ? loadingText() : label() }}</span>
      }
      <ng-content></ng-content>
    </button>
  `,
  styles: [
    `
      :host {
        display: inline-block;
      }
      .shk-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        border: 1px solid transparent;
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.25rem;
        cursor: pointer;
        user-select: none;
        white-space: nowrap;
        transition:
          background-color 0.15s ease-in-out,
          border-color 0.15s ease-in-out,
          color 0.15s ease-in-out,
          box-shadow 0.15s ease-in-out,
          opacity 0.15s ease-in-out;
      }
      .shk-button:focus-visible {
        outline: none;
        box-shadow:
          0 0 0 2px var(--shk-focus-offset, #fff),
          0 0 0 4px color-mix(in srgb, var(--shk-btn-accent, var(--shk-primary-500)) 55%, transparent);
      }
      :host-context(.dark) .shk-button:focus-visible {
        --shk-focus-offset: var(--shk-surface-50);
      }
      .shk-button:active:not(:disabled) {
        transform: translateY(0.5px);
      }
      .shk-button:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .shk-button-icon {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
      }

      .shk-button-primary {
        /* 700: white text needs 4.5:1 (600 gives 3.8:1 on the default green). */
        --shk-btn-bg: var(--shk-primary-solid, var(--shk-primary-700));
        --shk-btn-color: #ffffff;
        --shk-btn-border: var(--shk-primary-solid, var(--shk-primary-700));
        --shk-btn-accent: var(--shk-primary-700);
      }
      .shk-button-secondary {
        --shk-btn-bg: var(--shk-surface-100);
        --shk-btn-color: var(--shk-surface-700);
        --shk-btn-border: var(--shk-surface-200);
        --shk-btn-accent: var(--shk-surface-600);
      }
      .shk-button-success {
        --shk-btn-bg: var(--shk-success-700);
        --shk-btn-color: #ffffff;
        --shk-btn-border: var(--shk-success-700);
        --shk-btn-accent: var(--shk-success-700);
      }
      .shk-button-info {
        --shk-btn-bg: var(--shk-info-700);
        --shk-btn-color: #ffffff;
        --shk-btn-border: var(--shk-info-700);
        --shk-btn-accent: var(--shk-info-700);
      }
      .shk-button-warning {
        --shk-btn-bg: var(--shk-warning-700);
        --shk-btn-color: #ffffff;
        --shk-btn-border: var(--shk-warning-700);
        --shk-btn-accent: var(--shk-warning-700);
      }
      .shk-button-danger {
        --shk-btn-bg: var(--shk-error-600);
        --shk-btn-color: #ffffff;
        --shk-btn-border: var(--shk-error-600);
        --shk-btn-accent: var(--shk-error-600);
      }
      .shk-button-help {
        --shk-btn-bg: var(--shk-primary-solid-hover, var(--shk-primary-800));
        --shk-btn-color: #ffffff;
        --shk-btn-border: var(--shk-primary-solid-hover, var(--shk-primary-800));
        --shk-btn-accent: var(--shk-primary-800);
      }
      .shk-button-contrast {
        --shk-btn-bg: var(--shk-surface-900);
        --shk-btn-color: var(--shk-surface-50);
        --shk-btn-border: var(--shk-surface-900);
        --shk-btn-accent: var(--shk-surface-900);
      }

      .shk-button {
        background-color: var(--shk-btn-bg);
        color: var(--shk-btn-color);
        border-color: var(--shk-btn-border);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
      }
      .shk-button:hover:not(:disabled) {
        background-color: color-mix(in srgb, var(--shk-btn-bg) 88%, #000000);
      }
      /* Outlined/text use the severity accent (not the solid text color, which
         is white for most severities and made them invisible on light bg). */
      .shk-button-outlined,
      .shk-button-text {
        background-color: transparent;
        color: var(--shk-btn-accent);
        box-shadow: none;
      }
      .shk-button-outlined {
        border-color: color-mix(in srgb, var(--shk-btn-accent) 45%, transparent);
      }
      /* Lighter accent on dark backgrounds to keep text contrast. */
      :host-context(.dark) .shk-button-outlined,
      :host-context(.dark) .shk-button-text {
        --shk-btn-accent-dark: color-mix(in srgb, var(--shk-btn-accent) 65%, #ffffff);
        color: var(--shk-btn-accent-dark);
      }
      :host-context(.dark) .shk-button-outlined {
        border-color: color-mix(in srgb, var(--shk-btn-accent-dark) 40%, transparent);
      }
      .shk-button-text {
        border-color: transparent;
      }
      .shk-button-text:hover:not(:disabled),
      .shk-button-outlined:hover:not(:disabled) {
        background-color: color-mix(in srgb, var(--shk-btn-accent) 10%, transparent);
      }
      .shk-button-outlined:hover:not(:disabled) {
        border-color: var(--shk-btn-accent);
      }
      .shk-button-raised {
        box-shadow:
          0 1px 2px rgba(0, 0, 0, 0.06),
          0 4px 8px rgba(0, 0, 0, 0.1);
      }
      .shk-button-rounded {
        border-radius: 9999px;
      }
      .shk-button-sm {
        padding: 0.375rem 0.75rem;
        font-size: 0.8125rem;
      }
      .shk-button-sm .shk-button-icon {
        width: 0.875rem;
        height: 0.875rem;
      }
      .shk-button-lg {
        padding: 0.75rem 1.5rem;
        font-size: 1rem;
      }
      .shk-button-lg .shk-button-icon {
        width: 1.25rem;
        height: 1.25rem;
      }
      .shk-button-icon-only {
        padding: 0.5rem;
      }
      .shk-button-sm.shk-button-icon-only {
        padding: 0.375rem;
      }
      .shk-button-lg.shk-button-icon-only {
        padding: 0.75rem;
      }
      .shk-button-icon-right {
        flex-direction: row-reverse;
      }
      .shk-button-icon-top {
        flex-direction: column;
      }
      .shk-button-icon-bottom {
        flex-direction: column-reverse;
      }
      .shk-button-loading .shk-button-spin {
        animation: shk-button-spin 1s linear infinite;
      }
      @keyframes shk-button-spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ],
})
export class ButtonComponent {
  /** Text shown inside the button. */
  label = input<string>('');
  /** Optional leading icon: registered name (e.g. `'plus'`) or `IconNode` data. */
  icon = input<string | any>('');
  /** Position of the icon relative to the label. */
  iconPos = input<ButtonIconPosition>('left');
  /** Color variant. Defaults to 'primary'. */
  severity = input<ButtonSeverity>('primary');
  /** Transparent background with a colored border. */
  outlined = input<boolean>(false);
  /** Borderless button with a colored label. */
  text = input<boolean>(false);
  /** Adds a soft shadow. */
  raised = input<boolean>(false);
  /** Fully rounded corners (pill). */
  rounded = input<boolean>(false);
  /** Size variant. */
  size = input<ButtonSize | undefined>(undefined);
  /** Disables the button. */
  disabled = input<boolean>(false);
  /** Shows a spinner and disables the button. */
  loading = input<boolean>(false);
  /** Icon shown while loading. Defaults to 'refresh'. */
  loadingIcon = input<string>('refresh');
  /** Optional text shown instead of the label while loading. */
  loadingText = input<string>('');
  /** Native button type. */
  type = input<'button' | 'submit' | 'reset'>('button');
  /** Accessible label when the button is icon-only. */
  ariaLabel = input<string>('');
  /** `aria-expanded` of the inner button, for toggles that open a menu, drawer or panel. */
  ariaExpanded = input<boolean | undefined>(undefined);
  /** `aria-pressed` of the inner button, for on/off toggle buttons. */
  ariaPressed = input<boolean | undefined>(undefined);
  /** `aria-haspopup` of the inner button (e.g. `'menu'`, `'dialog'`). */
  ariaHaspopup = input<'menu' | 'listbox' | 'tree' | 'grid' | 'dialog' | 'true' | ''>('');
  /** `aria-controls`: id of the element the button opens or controls. */
  ariaControls = input<string>('');
  /** `aria-keyshortcuts` of the inner button (e.g. `'F1'`). */
  ariaKeyshortcuts = input<string>('');
  /** Native title tooltip. */
  title = input<string>('');
  /** Inline styles applied to the button. */
  style = input<Record<string, string | number>>({});
  /** Extra CSS classes. */
  styleClass = input<string>('');

  /** Emitted on click with the original MouseEvent. */
  onClick = output<MouseEvent>();

  protected getIcon = getIcon;

  protected iconOnly = computed(() => !this.label() && !!this.icon());
}
