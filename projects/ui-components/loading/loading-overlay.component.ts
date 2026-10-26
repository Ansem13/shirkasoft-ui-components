import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { LoadingSpinnerComponent } from './loading-spinner.component';

/** Backdrop style behind the overlay: none, light or dark. */
export type LoadingOverlayBackdrop = 'transparent' | 'light' | 'dark';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Wraps content and shows a centered spinner over it while `visible` is true. */
@Component({
  selector: 'shk-loading-overlay',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [LoadingSpinnerComponent],
  template: `
    <div
      class="shk-loading-overlay"
      [class.shk-loading-overlay-light]="backdrop() === 'light'"
      [class.shk-loading-overlay-dark]="backdrop() === 'dark'"
    >
      <ng-content></ng-content>
      @if (visible()) {
        <div class="shk-loading-overlay-layer">
          <shk-loading-spinner [size]="spinnerSize()" [color]="color()" [label]="message()" />
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-loading-overlay {
        position: relative;
        min-height: 1.5rem;
      }
      .shk-loading-overlay-layer {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10;
      }
      .shk-loading-overlay-light .shk-loading-overlay-layer {
        background-color: rgba(255, 255, 255, 0.65);
      }
      :host-context(.dark) .shk-loading-overlay-light .shk-loading-overlay-layer {
        background-color: rgba(0, 0, 0, 0.55);
      }
      .shk-loading-overlay-dark .shk-loading-overlay-layer {
        background-color: rgba(0, 0, 0, 0.4);
      }
    `,
  ],
})
export class LoadingOverlayComponent {
  /** Controls whether the spinner layer is shown. */
  visible = input<boolean>(false);
  /** Optional text under the spinner. */
  message = input<string>('');
  /** Diameter of the spinner. */
  spinnerSize = input<string>('2.5rem');
  /** Spinner color. Defaults to the primary token. */
  color = input<string>('');
  /** Backdrop behind the spinner. */
  backdrop = input<LoadingOverlayBackdrop>('transparent');
}
