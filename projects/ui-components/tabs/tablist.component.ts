import { Component, input, ChangeDetectionStrategy } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Horizontal bar that contains the shk-tab headers. */
@Component({
  selector: 'shk-tablist',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="shk-tablist"
      [class.shk-tablist-scrollable]="scrollable()"
      [class]="styleClass()"
      role="tablist"
      aria-orientation="horizontal"
      (keydown)="onKeydown($event)"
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
  /**
   * Arrow keys move between the tabs (wrapping around), Home/End go to the
   * first/last one; disabled tabs are skipped. The tab that gets the focus is
   * also activated, like a click.
   */
  protected onKeydown(event: KeyboardEvent): void {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const list = event.currentTarget as HTMLElement;
    const tabs = Array.from(list.querySelectorAll<HTMLButtonElement>('[role="tab"]')).filter(
      (tab) => !tab.disabled && tab.closest('[role="tablist"]') === list,
    );
    const current = tabs.indexOf(event.target as HTMLButtonElement);
    if (current < 0 || tabs.length === 0) return;

    let next: number;
    switch (event.key) {
      case 'ArrowRight':
        next = (current + 1) % tabs.length;
        break;
      case 'ArrowLeft':
        next = (current - 1 + tabs.length) % tabs.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    tabs[next].focus();
    tabs[next].click();
  }

  /** Allows the header to scroll horizontally when it overflows. */
  scrollable = input<boolean>(false);
  /** Extra CSS classes. */
  styleClass = input<string>('');
}
