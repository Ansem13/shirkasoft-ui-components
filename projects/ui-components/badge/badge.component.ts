import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type BadgeSeverity = 'danger' | 'primary' | 'success' | 'warning' | 'info' | 'secondary';

/**
 * Counter or dot on the corner of an element (a bell, an avatar, a tab), or
 * on its own with `inline`.
 *
 * ```html
 * <shk-badge [value]="unread()" ariaLabel="{{ unread() }} unread messages">
 *   <button type="button" aria-label="Messages">…</button>
 * </shk-badge>
 * ```
 *
 * The visible number is hidden from screen readers; `ariaLabel` (or the
 * number) is read instead, so give it a meaningful text.
 */
@Component({
  selector: 'shk-badge',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.shk-badge-host-inline]': 'inline()' },
  template: `
    <ng-content />
    @if (shown()) {
      <span [class]="badgeClass()" aria-hidden="true">{{ dot() ? '' : text() }}</span>
      @if (spoken()) {
        <span class="shk-badge-sr-only">{{ spoken() }}</span>
      }
    }
  `,
  styles: [
    `
      :host {
        position: relative;
        display: inline-flex;
        vertical-align: middle;
      }
      .shk-badge {
        position: absolute;
        top: 0;
        right: 0;
        z-index: 1;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        min-width: 1.125rem;
        height: 1.125rem;
        padding: 0 0.3125rem;
        border-radius: 9999px;
        font-size: 0.6875rem;
        font-weight: 600;
        line-height: 1;
        white-space: nowrap;
        transform: translate(45%, -45%);
        box-shadow: 0 0 0 2px #ffffff;
        pointer-events: none;
      }
      :host-context(.dark) .shk-badge {
        box-shadow: 0 0 0 2px var(--shk-surface-50);
      }
      .shk-badge-dot {
        min-width: 0.625rem;
        width: 0.625rem;
        height: 0.625rem;
        padding: 0;
      }
      :host(.shk-badge-host-inline) .shk-badge {
        position: static;
        transform: none;
        box-shadow: none;
      }
      .shk-badge-danger {
        background-color: var(--shk-error-600);
        color: #ffffff;
      }
      .shk-badge-primary {
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        color: #ffffff;
      }
      .shk-badge-success {
        background-color: var(--shk-success-700);
        color: #ffffff;
      }
      .shk-badge-warning {
        background-color: var(--shk-warning-400);
        color: #422006;
      }
      .shk-badge-info {
        background-color: var(--shk-info-600);
        color: #ffffff;
      }
      .shk-badge-secondary {
        background-color: var(--shk-surface-200);
        color: var(--shk-surface-700);
      }
      :host-context(.dark) .shk-badge-info {
        color: #0a0a0a;
      }
      .shk-badge-sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border: 0;
      }
    `,
  ],
})
export class BadgeComponent {
  /** Number or short text. `null`/`undefined` hides it (unless `dot`). */
  value = input<number | string | null | undefined>(null);
  /** Numbers above it show as "max+". */
  max = input<number>(99);
  /** Small dot without text. */
  dot = input<boolean>(false);
  severity = input<BadgeSeverity>('danger');
  /** Shows a `0` value (hidden by default). */
  showZero = input<boolean>(false);
  /** Hides the badge whatever the value. */
  hidden = input<boolean>(false);
  /** Renders it in the text flow instead of on the corner of the content. */
  inline = input<boolean>(false);
  /** Text read by screen readers, e.g. "3 unread messages". */
  ariaLabel = input<string>('');

  protected readonly text = computed(() => {
    const v = this.value();
    if (typeof v === 'number' && v > this.max()) return `${this.max()}+`;
    return v === null || v === undefined ? '' : String(v);
  });

  protected readonly shown = computed(() => {
    if (this.hidden()) return false;
    if (this.dot()) return true;
    const v = this.value();
    if (v === null || v === undefined || v === '') return false;
    return v !== 0 || this.showZero();
  });

  protected readonly spoken = computed(() => this.ariaLabel() || (this.dot() ? '' : this.text()));

  protected readonly badgeClass = computed(
    () => `shk-badge shk-badge-${this.severity()}${this.dot() ? ' shk-badge-dot' : ''}`,
  );
}
