import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type AlertSeverity = 'info' | 'success' | 'warning' | 'error';
export type AlertVariant = 'soft' | 'outlined' | 'accent';

/** Lucide icons, inline so the entry does not depend on the icon registry. */
const ICONS: Record<AlertSeverity, any> = {
  info: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['path', { d: 'M12 16v-4' }],
    ['path', { d: 'M12 8h.01' }],
  ],
  success: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['path', { d: 'm9 12 2 2 4-4' }],
  ],
  warning: [
    ['path', { d: 'm21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3' }],
    ['path', { d: 'M12 9v4' }],
    ['path', { d: 'M12 17h.01' }],
  ],
  error: [
    ['circle', { cx: '12', cy: '12', r: '10' }],
    ['path', { d: 'm15 9-6 6' }],
    ['path', { d: 'm9 9 6 6' }],
  ],
};
const CLOSE_ICON: any = [
  ['path', { d: 'M18 6 6 18' }],
  ['path', { d: 'm6 6 12 12' }],
];

/**
 * Fixed message in the page: notices, errors of a whole form, results.
 * Unlike notifications it stays until it is closed or removed.
 *
 * ```html
 * <shk-alert severity="warning" title="Trial ends soon" [closable]="true">
 *   Upgrade before the 30th to keep your data.
 *   <button alert-actions type="button">Upgrade</button>
 * </shk-alert>
 * ```
 *
 * Errors and warnings use `role="alert"` (read at once when they appear),
 * info and success `role="status"`; change it with `role`.
 */
@Component({
  selector: 'shk-alert',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  template: `
    @if (visible()) {
      <div [class]="alertClass()" [attr.role]="resolvedRole()">
        @if (showIcon()) {
          <svg class="shk-alert-icon" [shkIcon]="iconData()" aria-hidden="true"></svg>
        }
        <div class="shk-alert-content">
          @if (title()) {
            <p class="shk-alert-title">{{ title() }}</p>
          }
          <div class="shk-alert-message">
            @if (message()) {
              {{ message() }}
            }
            <ng-content />
          </div>
          <div class="shk-alert-actions"><ng-content select="[alert-actions]" /></div>
        </div>
        @if (closable()) {
          <button type="button" class="shk-alert-close" [attr.aria-label]="closeLabel()" (click)="close()">
            <svg [shkIcon]="closeIcon" aria-hidden="true"></svg>
          </button>
        }
      </div>
    }
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-alert {
        --shk-alert-bg: var(--shk-info-50);
        --shk-alert-fg: var(--shk-info-800);
        --shk-alert-accent: var(--shk-info-600);
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.875rem 1rem;
        border: 1px solid color-mix(in srgb, var(--shk-alert-accent) 30%, transparent);
        border-radius: 0.625rem;
        background-color: var(--shk-alert-bg);
        color: var(--shk-alert-fg);
        font-size: 0.875rem;
        line-height: 1.45;
      }
      .shk-alert-success {
        --shk-alert-bg: var(--shk-success-50);
        --shk-alert-fg: var(--shk-success-800);
        --shk-alert-accent: var(--shk-success-600);
      }
      .shk-alert-warning {
        --shk-alert-bg: var(--shk-warning-50);
        --shk-alert-fg: var(--shk-warning-800);
        --shk-alert-accent: var(--shk-warning-600);
      }
      .shk-alert-error {
        --shk-alert-bg: var(--shk-error-50);
        --shk-alert-fg: var(--shk-error-800);
        --shk-alert-accent: var(--shk-error-600);
      }
      .shk-alert-outlined {
        background-color: transparent;
        border-color: var(--shk-alert-accent);
      }
      .shk-alert-accent {
        border-width: 0 0 0 4px;
        border-color: var(--shk-alert-accent);
        border-radius: 0.375rem;
      }
      .shk-alert-icon {
        flex-shrink: 0;
        width: 1.25rem;
        height: 1.25rem;
        color: var(--shk-alert-accent);
      }
      .shk-alert-content {
        flex: 1;
        min-width: 0;
      }
      .shk-alert-title {
        margin: 0 0 0.125rem;
        font-weight: 600;
      }
      .shk-alert-message:empty {
        display: none;
      }
      .shk-alert-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-top: 0.625rem;
      }
      .shk-alert-actions:empty {
        display: none;
      }
      .shk-alert-close {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 1.75rem;
        height: 1.75rem;
        margin: -0.25rem -0.375rem -0.25rem 0;
        padding: 0;
        border: 0;
        border-radius: 0.375rem;
        background: transparent;
        color: inherit;
        cursor: pointer;
        opacity: 0.75;
      }
      .shk-alert-close:hover {
        opacity: 1;
        background-color: color-mix(in srgb, var(--shk-alert-accent) 14%, transparent);
      }
      .shk-alert-close:focus-visible {
        outline: 2px solid var(--shk-alert-accent);
        outline-offset: 1px;
        opacity: 1;
      }
      .shk-alert-close svg {
        width: 1rem;
        height: 1rem;
      }
    `,
  ],
})
export class AlertComponent {
  private readonly labels = inject(ShkLabels);

  severity = input<AlertSeverity>('info');
  variant = input<AlertVariant>('soft');
  title = input<string>('');
  /** Text of the message; you can also project the content. */
  message = input<string>('');
  /** Shows a close button. */
  closable = input<boolean>(false);
  /** Shows the severity icon. */
  showIcon = input<boolean>(true);
  /** Custom icon: registered name or `IconNode`. */
  icon = input<string | any>('');
  /** ARIA role; by default `alert` for errors and warnings, `status` otherwise. */
  role = input<'alert' | 'status' | 'none' | ''>('');
  /** Whether it is shown. Two-way bindable; closing sets it to `false`. */
  visible = model<boolean>(true);

  /** Emitted when the close button is used. */
  closed = output<void>();

  protected readonly closeIcon = CLOSE_ICON;
  protected readonly closeLabel = computed(() => this.labels.t('common.close'));
  protected readonly iconData = computed(() =>
    this.icon() ? getIcon(this.icon()) : ICONS[this.severity()] ?? ICONS.info,
  );
  protected readonly resolvedRole = computed(() => {
    const role = this.role();
    if (role === 'none') return null;
    if (role) return role;
    return this.severity() === 'error' || this.severity() === 'warning' ? 'alert' : 'status';
  });
  protected readonly alertClass = computed(
    () => `shk-alert shk-alert-${this.severity()} shk-alert-${this.variant()}`,
  );

  close(): void {
    this.visible.set(false);
    this.closed.emit();
  }
}
