import { Component, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { ShkLabels } from 'shirkasoft-ui-components/config';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Bouncing dots loading indicator. */
@Component({
  selector: 'shk-loading-dots',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="shk-loading-dots" role="status" [attr.aria-label]="ariaText()">
      @for (dot of dots(); track $index) {
        <span
          class="shk-loading-dot"
          [style]="{
            width: size(),
            height: size(),
            backgroundColor: color() || undefined,
            animationDelay: $index * 0.12 + 's',
          }"
        ></span>
      }
    </span>
    @if (label()) {
      <span class="shk-loading-dots-label">{{ label() }}</span>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
      }
      .shk-loading-dots {
        display: inline-flex;
        align-items: center;
        gap: 0.25rem;
      }
      .shk-loading-dot {
        border-radius: 9999px;
        background-color: var(--shk-primary-600);
        animation: shk-loading-dots-bounce 1.4s ease-in-out infinite;
      }
      .shk-loading-dots-label {
        font-size: 0.8125rem;
        color: var(--shk-surface-500);
      }
      @keyframes shk-loading-dots-bounce {
        0%,
        80%,
        100% {
          transform: scale(0.6);
          opacity: 0.5;
        }
        40% {
          transform: scale(1);
          opacity: 1;
        }
      }
    `,
  ],
})
export class LoadingDotsComponent {
  /** Diameter of each dot. */
  size = input<string>('0.5rem');
  /** Dot color. Defaults to the primary token. */
  color = input<string>('');
  /** Number of dots. */
  count = input<number>(3);
  /** Optional text shown next to the dots. */
  label = input<string>('');

  private readonly labels = inject(ShkLabels);

  /** Accessible name of the indicator. Defaults to the translated "Loading". */
  ariaLabel = input<string | undefined>(undefined);
  protected readonly ariaText = computed(
    () => this.ariaLabel() ?? this.labels.get('ui.loading.loading', 'Loading'),
  );

  /** Array of dot indices to render based on the `count` input. */
  protected dots = computed(() => Array.from({ length: Math.max(1, this.count()) }));
}
