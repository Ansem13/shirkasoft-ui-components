import { Component, input, ChangeDetectionStrategy } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Horizontal bar that contains the shk-tab headers. */
@Component({
  selector: 'shk-tablist',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="shk-tablist"
      [class.shk-tablist-scrollable]="scrollable()"
      [class]="styleClass()"
      role="tablist"
      aria-orientation="horizontal"
    >
      <ng-content></ng-content>
    </div>
  `,
  styles: [
    `
      .shk-tablist {
        display: flex;
        align-items: center;
        gap: 0.25rem;
        flex-wrap: wrap;
        border-bottom: 1px solid var(--shk-surface-200);
      }
      :host-context(.dark) .shk-tablist {
        border-bottom-color: var(--shk-surface-200);
      }
      .shk-tablist-scrollable {
        flex-wrap: nowrap;
        overflow-x: auto;
        scrollbar-width: thin;
      }
      .shk-tablist-scrollable::-webkit-scrollbar {
        height: 6px;
      }
      .shk-tablist-scrollable::-webkit-scrollbar-thumb {
        background: var(--shk-surface-300);
        border-radius: 9999px;
      }
    `,
  ],
})
export class TablistComponent {
  /** Allows the header to scroll horizontally when it overflows. */
  scrollable = input<boolean>(false);
  /** Extra CSS classes. */
  styleClass = input<string>('');
}
