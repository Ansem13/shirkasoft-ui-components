import { Component, computed, inject, input, ChangeDetectionStrategy, DestroyRef } from '@angular/core';
import { TabsService } from './tabs.service';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** A single tab header. Clicking it activates the matching panel. */
@Component({
  selector: 'shk-tab',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="shk-tab"
      [class]="styleClass()"
      [class.shk-tab-active]="active()"
      [class.shk-tab-disabled]="disabled()"
      role="tab"
      [id]="tabsSvc.tabId(value())"
      [attr.aria-selected]="active()"
      [attr.aria-controls]="active() ? tabsSvc.panelId(value()) : null"
      [attr.tabindex]="focusable() ? 0 : -1"
      [disabled]="disabled()"
      (click)="select()"
    >
      <ng-content></ng-content>
    </button>
  `,
  styles: [
    `
      .shk-tab {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        padding: 0.625rem 1rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--shk-surface-500);
        background: transparent;
        border: none;
        border-bottom: 2px solid transparent;
        margin-bottom: -1px;
        cursor: pointer;
        white-space: nowrap;
        transition:
          color 0.15s ease-in-out,
          border-color 0.15s ease-in-out,
          background-color 0.15s ease-in-out;
      }
      .shk-tab:hover:not(:disabled):not(.shk-tab-active) {
        color: var(--shk-surface-800);
      }
      .shk-tab-active {
        color: var(--shk-primary-700);
        border-bottom-color: var(--shk-primary-600);
        font-weight: 600;
      }
      :host-context(.dark) .shk-tab-active {
        color: var(--shk-primary-400);
        border-bottom-color: var(--shk-primary-400);
      }
      .shk-tab:disabled,
      .shk-tab-disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    `,
  ],
})
export class TabComponent {
  /** Value that links this tab to its panel. */
  value = input<any>(undefined);
  /** Disables the tab. */
  disabled = input<boolean>(false);
  /** Extra CSS classes. */
  styleClass = input<string>('');

  /** Shared service used to read the active tab value. */
  protected tabsSvc = inject(TabsService);
  /** Whether this tab is the active one. */
  protected active = computed(() => this.tabsSvc.active() === this.value());
  /** Only one tab is in the Tab order; arrows move between the others. */
  protected focusable = computed(() => this.tabsSvc.focusableValue() === this.value());

  constructor() {
    const unregister = this.tabsSvc.register({ value: this.value, disabled: this.disabled });
    inject(DestroyRef).onDestroy(unregister);
  }

  /** Activates this tab through the shared service. */
  select(): void {
    if (this.disabled()) return;
    this.tabsSvc.select(this.value());
  }
}
