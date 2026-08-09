import { Component, computed, input, ChangeDetectionStrategy } from '@angular/core';

export type SkeletonShape = 'rectangle' | 'circle';
export type SkeletonAnimation = 'wave' | 'pulse' | 'none';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Placeholder block shown while content is loading. */
@Component({
  selector: 'shk-skeleton',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      [class]="'shk-skeleton ' + styleClass()"
      [class.shk-skeleton-circle]="shape() === 'circle'"
      [class.shk-skeleton-animate-wave]="animation() === 'wave'"
      [class.shk-skeleton-animate-pulse]="animation() === 'pulse'"
      [style]="rootStyle()"
      aria-hidden="true"
    ></div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-skeleton {
        position: relative;
        overflow: hidden;
        background-color: var(--shk-skeleton-bg);
      }
      .shk-skeleton-circle {
        border-radius: 9999px;
      }
      .shk-skeleton-animate-wave::after {
        content: '';
        position: absolute;
        inset: 0;
        background-image: linear-gradient(
          90deg,
          transparent,
          var(--shk-skeleton-highlight) 50%,
          transparent
        );
        animation: shk-skeleton-wave 1.6s ease-in-out infinite;
      }
      .shk-skeleton-animate-pulse {
        animation: shk-skeleton-pulse 2s ease-in-out infinite;
      }
      @keyframes shk-skeleton-wave {
        0% {
          transform: translateX(-100%);
        }
        100% {
          transform: translateX(100%);
        }
      }
      @keyframes shk-skeleton-pulse {
        0%,
        100% {
          opacity: 1;
        }
        50% {
          opacity: 0.55;
        }
      }
    `,
  ],
})
export class SkeletonComponent {
  /** Shape of the skeleton: rectangle (default) or circle. */
  shape = input<SkeletonShape>('rectangle');
  /** When shape is circle, sets both width and height. */
  size = input<string>('');
  /** Width of the rectangle skeleton. */
  width = input<string>('100%');
  /** Height of the rectangle skeleton. */
  height = input<string>('1rem');
  /** Custom border radius (rectangle only). */
  borderRadius = input<string>('');
  /** Animation effect: 'wave' (default), 'pulse' or 'none'. */
  animation = input<SkeletonAnimation>('wave');
  /** Inline styles applied to the skeleton block. */
  style = input<Record<string, string | number>>({});
  /** Extra CSS classes. */
  styleClass = input<string>('');

  protected rootStyle = computed(() => {
    const s: Record<string, string | number> = {};
    if (this.shape() === 'circle') {
      s['width'] = this.size() || this.width();
      s['height'] = this.size() || this.height();
      s['borderRadius'] = '9999px';
    } else {
      s['width'] = this.width();
      s['height'] = this.height();
      s['borderRadius'] = this.borderRadius() || '0.25rem';
    }
    return { ...s, ...this.style() };
  });
}
