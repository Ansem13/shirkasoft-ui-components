import { Component, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { ShkLabels } from 'shirkasoft-ui-components/config';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Circular indeterminate spinner. */
@Component({
  selector: 'shk-loading-spinner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="shk-loading-spinner"
      [style]="{
        width: size(),
        height: size(),
      }"
      role="status"
      [attr.aria-label]="ariaText()"
    >
      <div
        class="shk-loading-spinner-circle"
        [style]="{
          borderWidth: thickness(),
          borderTopColor: color() || undefined,
        }"
      ></div>
    </div>
    @if (label()) {
      <span class="shk-loading-spinner-label">{{ label() }}</span>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
      }
      .shk-loading-spinner {
        display: inline-block;
      }
      .shk-loading-spinner-circle {
        width: 100%;
        height: 100%;
        border-radius: 9999px;
        border-style: solid;
        border-color: color-mix(in srgb, var(--shk-primary-600) 20%, transparent);
        border-top-color: var(--shk-primary-600);
        animation: shk-loading-spin 0.8s linear infinite;
      }
      .shk-loading-spinner-label {
        font-size: 0.8125rem;
        color: var(--shk-surface-500);
      }
      @keyframes shk-loading-spin {
        to {
          transform: rotate(360deg);
        }
      }
    `,
  ],
})
export class LoadingSpinnerComponent {
  /** Diameter of the spinner. */
  size = input<string>('2rem');
  /** Border thickness in px. */
  thickness = input<number>(3);
  /** Color of the moving arc. Defaults to the primary token. */
  color = input<string>('');
  /** Optional text shown under the spinner. */
  label = input<string>('');

  private readonly labels = inject(ShkLabels);

  /** Accessible name of the indicator. Defaults to the translated "Loading". */
  ariaLabel = input<string | undefined>(undefined);
  protected readonly ariaText = computed(
    () => this.ariaLabel() ?? this.labels.get('ui.loading.loading', 'Loading'),
  );
}
