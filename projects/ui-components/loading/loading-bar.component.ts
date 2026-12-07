import { Component, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { ShkLabels } from 'shirkasoft-ui-components/config';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Progress bar with an indeterminate sweep or a determinate percentage. */
@Component({
  selector: 'shk-loading-bar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="shk-loading-bar"
      [class.shk-loading-bar-indeterminate]="indeterminate()"
      [style]="{ height: height(), borderRadius: rounded() ? '9999px' : undefined }"
      role="progressbar"
      [attr.aria-valuenow]="indeterminate() ? undefined : progress()"
      [attr.aria-label]="ariaText()"
    >
      <div
        class="shk-loading-bar-fill"
        [style]="fillStyle()"
        [style.background-color]="color() || undefined"
        [style.border-radius]="rounded() ? '9999px' : undefined"
      ></div>
    </div>
  `,
  styles: [
    `
      .shk-loading-bar {
        width: 100%;
        position: relative;
        overflow: hidden;
        background-color: var(--shk-surface-200);
      }
      .shk-loading-bar-fill {
        height: 100%;
        background-color: var(--shk-primary-600);
        transition: width 0.3s ease-in-out;
      }
      .shk-loading-bar-indeterminate .shk-loading-bar-fill {
        width: 40%;
        animation: shk-loading-bar-sweep 1.2s ease-in-out infinite;
      }
      @keyframes shk-loading-bar-sweep {
        0% {
          transform: translateX(-100%);
        }
        100% {
          transform: translateX(350%);
        }
      }
    `,
  ],
})
export class LoadingBarComponent {
  /** Height of the bar. */
  height = input<string>('0.25rem');
  /** When true the bar animates without a known percentage. */
  indeterminate = input<boolean>(true);
  /** Current progress 0-100 when `indeterminate` is false. */
  progress = input<number>(0);
  /** Fill color. Defaults to the primary token. */
  color = input<string>('');
  /** Renders fully rounded ends. */
  rounded = input<boolean>(true);

  private readonly labels = inject(ShkLabels);

  /** Accessible name of the progress bar. Defaults to the translated "Progress". */
  ariaLabel = input<string | undefined>(undefined);
  protected readonly ariaText = computed(
    () => this.ariaLabel() ?? this.labels.get('ui.loading.progress', 'Progress'),
  );

  /** Fill width/style for the determinate mode, empty for indeterminate. */
  protected fillStyle = computed(() => {
    if (this.indeterminate()) return {};
    return { width: `${Math.max(0, Math.min(100, this.progress()))}%` };
  });
}
