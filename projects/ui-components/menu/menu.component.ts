import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  Injector,
  input,
  model,
  output,
} from '@angular/core';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** One action of the menu. */
export interface MenuItem {
  label: string;
  /** Secondary line under the label (e.g. an email). */
  description?: string;
  /** Optional icon: registered name or `IconNode` data. */
  icon?: string | any;
  /** Destructive action (logout, delete): shown in the error color on hover. */
  danger?: boolean;
  disabled?: boolean;
  /** Draws a divider above the item. */
  separator?: boolean;
  /** Run when the item is chosen (after the menu closes). */
  command?: () => void;
}

export type MenuAlign = 'start' | 'end';

let nextId = 0;

/**
 * Dropdown menu: a trigger button (its content is projected) that opens a
 * list of actions.
 *
 * Follows the ARIA menu button pattern: Enter, Space or ArrowDown open it on
 * the first item, ArrowUp on the last; arrows, Home and End move; Enter or
 * Space choose; Escape closes and returns focus to the trigger; Tab and a
 * click outside close it. Free content above the items (a user card, a note)
 * goes in an element with the `shkMenuHeader` attribute.
 */
@Component({
  selector: 'shk-menu',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  host: {
    '(document:click)': 'onDocumentClick($event)',
  },
  template: `
    <button
      type="button"
      class="shk-menu-trigger"
      [class]="triggerClass()"
      [id]="triggerId"
      aria-haspopup="menu"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="open() ? menuId : null"
      [attr.aria-label]="ariaLabel() || null"
      [disabled]="disabled()"
      (click)="toggle()"
      (keydown)="onTriggerKeydown($event)"
    >
      <ng-content />
    </button>

    @if (open()) {
      <div
        class="shk-menu-panel"
        [class.shk-menu-start]="align() === 'start'"
        [style.width]="width()"
        [id]="menuId"
        role="menu"
        [attr.aria-labelledby]="triggerId"
        (keydown)="onMenuKeydown($event)"
        (focusout)="onFocusOut($event)"
      >
        <ng-content select="[shkMenuHeader]" />
        @for (item of items(); track $index; let i = $index) {
          @if (item.separator) {
            <div class="shk-menu-separator" role="separator"></div>
          }
          <button
            type="button"
            role="menuitem"
            class="shk-menu-item"
            [class.shk-menu-item-danger]="item.danger"
            tabindex="-1"
            [attr.aria-disabled]="item.disabled || null"
            (click)="choose(item)"
          >
            @if (item.icon) {
              <svg [shkIcon]="getIcon(item.icon)" class="shk-menu-icon"></svg>
            }
            <span class="shk-menu-text">
              <span class="shk-menu-label">{{ item.label }}</span>
              @if (item.description) {
                <span class="shk-menu-description">{{ item.description }}</span>
              }
            </span>
          </button>
        }
      </div>
    }
  `,
  styles: [
    `
      :host {
        position: relative;
        display: inline-block;
      }
      .shk-menu-trigger {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
        background: transparent;
        border: 0;
        padding: 0;
        color: inherit;
        font: inherit;
      }
      .shk-menu-trigger:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .shk-menu-trigger:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--shk-primary-500) 55%, transparent);
      }
      .shk-menu-panel {
        position: absolute;
        top: calc(100% + 0.5rem);
        right: 0;
        z-index: 50;
        min-width: 12rem;
        padding: 0.375rem;
        border-radius: 0.75rem;
        border: 1px solid var(--shk-surface-200);
        background-color: #ffffff;
        box-shadow:
          0 10px 24px -6px rgba(0, 0, 0, 0.15),
          0 4px 8px -4px rgba(0, 0, 0, 0.08);
        animation: shk-menu-in 0.12s ease-out;
        transform-origin: top right;
      }
      .shk-menu-panel.shk-menu-start {
        right: auto;
        left: 0;
        transform-origin: top left;
      }
      :host-context(.dark) .shk-menu-panel {
        background-color: var(--shk-surface-100);
      }
      .shk-menu-separator {
        height: 1px;
        margin: 0.375rem 0;
        background-color: var(--shk-surface-200);
      }
      .shk-menu-item {
        display: flex;
        width: 100%;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem;
        border: 0;
        border-radius: 0.5rem;
        background: transparent;
        color: var(--shk-surface-700);
        font-size: 0.875rem;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        transition:
          background-color 0.12s ease,
          color 0.12s ease;
      }
      .shk-menu-item:hover,
      .shk-menu-item:focus {
        outline: none;
        background-color: var(--shk-surface-100);
        color: var(--shk-primary-700);
      }
      .shk-menu-item:focus-visible {
        box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--shk-primary-500) 45%, transparent);
      }
      .shk-menu-item-danger:hover,
      .shk-menu-item-danger:focus {
        background-color: color-mix(in srgb, var(--shk-error-500) 10%, transparent);
        color: var(--shk-error-600);
      }
      .shk-menu-item[aria-disabled='true'] {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .shk-menu-icon {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        opacity: 0.75;
      }
      .shk-menu-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .shk-menu-label,
      .shk-menu-description {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-menu-description {
        font-size: 0.75rem;
        font-weight: 400;
        color: var(--shk-surface-500);
      }
      @keyframes shk-menu-in {
        from {
          opacity: 0;
          transform: scale(0.97);
        }
        to {
          opacity: 1;
          transform: scale(1);
        }
      }
    `,
  ],
})
export class MenuComponent {
  /** Actions of the menu. */
  items = input<MenuItem[]>([]);
  /** Open state. Two-way bindable with `[(open)]`. */
  open = model<boolean>(false);
  /** Side of the trigger the panel lines up with. */
  align = input<MenuAlign>('end');
  /** Width of the panel (CSS value); by default it fits its content. */
  width = input<string | null>(null);
  /** Accessible name of the trigger when its content is not text (an avatar). */
  ariaLabel = input<string>('');
  /** Extra CSS classes of the trigger button. */
  triggerClass = input<string>('');
  /** Disables the trigger. */
  disabled = input<boolean>(false);

  /** Emitted with the chosen item (after its `command`). */
  itemClick = output<MenuItem>();

  protected readonly getIcon = getIcon;
  protected readonly triggerId = `shk-menu-trigger-${nextId}`;
  protected readonly menuId = `shk-menu-${nextId++}`;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly injector = inject(Injector);

  private readonly enabledIndexes = computed(() =>
    this.items()
      .map((item, i) => (item.disabled ? -1 : i))
      .filter((i) => i >= 0),
  );

  toggle(): void {
    if (this.open()) this.close(false);
    else this.openMenu('first');
  }

  /** Opens the menu and focuses its first or last enabled item. */
  openMenu(focus: 'first' | 'last' = 'first'): void {
    if (this.disabled()) return;
    this.open.set(true);
    afterNextRender(
      () => {
        const enabled = this.enabledIndexes();
        const index = focus === 'first' ? enabled[0] : enabled[enabled.length - 1];
        if (index !== undefined) this.itemButtons()[index]?.focus();
      },
      { injector: this.injector },
    );
  }

  /** Closes the menu, optionally returning focus to the trigger. */
  close(restoreFocus = true): void {
    if (!this.open()) return;
    this.open.set(false);
    if (restoreFocus) this.trigger()?.focus();
  }

  protected choose(item: MenuItem): void {
    if (item.disabled) return;
    this.close();
    item.command?.();
    this.itemClick.emit(item);
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.openMenu('first');
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.openMenu('last');
    }
  }

  protected onMenuKeydown(event: KeyboardEvent): void {
    const buttons = this.itemButtons();
    const enabled = this.enabledIndexes();
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    const pos = enabled.indexOf(current);
    let target: number | undefined;
    switch (event.key) {
      case 'ArrowDown':
        target = enabled[(pos + 1) % enabled.length];
        break;
      case 'ArrowUp':
        target = enabled[(pos - 1 + enabled.length) % enabled.length];
        break;
      case 'Home':
        target = enabled[0];
        break;
      case 'End':
        target = enabled[enabled.length - 1];
        break;
      case 'Escape':
        event.preventDefault();
        this.close();
        return;
      case 'Tab':
        this.close(false);
        return;
      default:
        return;
    }
    event.preventDefault();
    if (target !== undefined) buttons[target]?.focus();
  }

  /** Focus moved outside the component (e.g. Shift+Tab past the trigger). */
  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.host.nativeElement.contains(next)) this.close(false);
  }

  protected onDocumentClick(event: MouseEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.close(false);
  }

  private trigger(): HTMLButtonElement | null {
    return this.host.nativeElement.querySelector('.shk-menu-trigger');
  }

  private itemButtons(): HTMLButtonElement[] {
    return Array.from(this.host.nativeElement.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'));
  }
}
