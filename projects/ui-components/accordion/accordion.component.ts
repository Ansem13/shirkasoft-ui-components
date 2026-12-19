import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
} from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

let nextAccordionId = 0;

const CHEVRON: string = 'm6 9 6 6 6-6';

/**
 * Stack of collapsible sections. One open at a time by default; `multiple`
 * lets several stay open.
 *
 * ```html
 * <shk-accordion [(value)]="open">
 *   <shk-accordion-item value="billing" header="Billing">…</shk-accordion-item>
 *   <shk-accordion-item value="shipping" header="Shipping">…</shk-accordion-item>
 * </shk-accordion>
 * ```
 *
 * Keyboard (WAI-ARIA accordion): Enter/Space toggle, Arrow Up/Down move
 * between headers, Home/End go to the first/last.
 */
@Component({
  selector: 'shk-accordion',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(keydown)': 'onKeydown($event)' },
  template: `<div class="shk-accordion" [class.shk-accordion-flush]="flush()"><ng-content /></div>`,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-accordion {
        overflow: hidden;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.75rem;
        background-color: #ffffff;
      }
      :host-context(.dark) .shk-accordion {
        background-color: var(--shk-surface-50);
      }
      .shk-accordion-flush {
        border-width: 0;
        border-radius: 0;
        background-color: transparent;
      }
      :host-context(.dark) .shk-accordion-flush {
        background-color: transparent;
      }
    `,
  ],
})
export class AccordionComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Values of the open items. Two-way bindable. */
  value = model<readonly string[]>([]);
  /** Several items can be open at once. */
  multiple = input<boolean>(false);
  /** Without outer border and background (inside cards or panels). */
  flush = input<boolean>(false);

  isOpen(value: string): boolean {
    return this.value().includes(value);
  }

  toggle(value: string): void {
    const open = this.isOpen(value);
    if (open) this.value.set(this.value().filter((v) => v !== value));
    else this.value.set(this.multiple() ? [...this.value(), value] : [value]);
  }

  protected onKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement;
    if (!target.classList?.contains('shk-accordion-trigger')) return;
    const triggers = Array.from(
      this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.shk-accordion-trigger'),
    ).filter((t) => !t.disabled && t.closest('shk-accordion') === this.host.nativeElement);
    const i = triggers.indexOf(target as HTMLButtonElement);
    if (i < 0) return;
    let next = -1;
    switch (event.key) {
      case 'ArrowDown':
        next = (i + 1) % triggers.length;
        break;
      case 'ArrowUp':
        next = (i - 1 + triggers.length) % triggers.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = triggers.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    triggers[next].focus();
  }
}

/**
 * One section of an `shk-accordion`, or a single collapsible block on its
 * own (then use `[(open)]`).
 *
 * The header is `header`, or project `[accordion-header]` for rich content.
 */
@Component({
  selector: 'shk-accordion-item',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="shk-accordion-item" [class.shk-accordion-item-open]="expanded()">
      <div class="shk-accordion-heading" role="heading" [attr.aria-level]="headingLevel()">
        <button
          type="button"
          class="shk-accordion-trigger"
          [id]="headerId"
          [attr.aria-expanded]="expanded()"
          [attr.aria-controls]="panelId"
          [disabled]="disabled()"
          (click)="toggle()"
        >
          <span class="shk-accordion-label">
            @if (header()) {
              {{ header() }}
            }
            <ng-content select="[accordion-header]" />
          </span>
          <svg class="shk-accordion-chevron" viewBox="0 0 24 24" aria-hidden="true">
            <path [attr.d]="chevron" />
          </svg>
        </button>
      </div>
      <div
        class="shk-accordion-region"
        role="region"
        [id]="panelId"
        [attr.aria-labelledby]="headerId"
        [attr.inert]="expanded() ? null : ''"
      >
        <div class="shk-accordion-clip">
          <div class="shk-accordion-content"><ng-content /></div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      :host + :host .shk-accordion-item {
        border-top: 1px solid var(--shk-surface-200);
      }
      .shk-accordion-heading {
        margin: 0;
      }
      .shk-accordion-trigger {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        width: 100%;
        padding: 0.875rem 1.125rem;
        border: 0;
        background: transparent;
        color: var(--shk-surface-900);
        font: inherit;
        font-size: 0.9375rem;
        font-weight: 500;
        text-align: left;
        cursor: pointer;
        transition: background-color 0.15s ease;
      }
      .shk-accordion-trigger:hover:not(:disabled) {
        background-color: var(--shk-surface-50);
      }
      :host-context(.dark) .shk-accordion-trigger:hover:not(:disabled) {
        background-color: var(--shk-surface-100);
      }
      .shk-accordion-trigger:focus-visible {
        outline: 2px solid var(--shk-primary-500);
        outline-offset: -2px;
      }
      .shk-accordion-trigger:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .shk-accordion-label {
        flex: 1;
        min-width: 0;
      }
      .shk-accordion-chevron {
        flex-shrink: 0;
        width: 1.125rem;
        height: 1.125rem;
        fill: none;
        stroke: var(--shk-surface-500);
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: transform 0.2s ease;
      }
      .shk-accordion-item-open .shk-accordion-chevron {
        transform: rotate(180deg);
      }
      /* Height animation without measuring: 0fr → 1fr. */
      .shk-accordion-region {
        display: grid;
        grid-template-rows: 0fr;
        visibility: hidden;
        transition:
          grid-template-rows 0.2s ease,
          visibility 0s linear 0.2s;
      }
      .shk-accordion-item-open .shk-accordion-region {
        grid-template-rows: 1fr;
        visibility: visible;
        transition:
          grid-template-rows 0.2s ease,
          visibility 0s;
      }
      .shk-accordion-clip {
        min-height: 0;
        overflow: hidden;
      }
      .shk-accordion-content {
        padding: 0 1.125rem 1rem;
        color: var(--shk-surface-700);
        font-size: 0.875rem;
        line-height: 1.55;
      }
      @media (prefers-reduced-motion: reduce) {
        .shk-accordion-region,
        .shk-accordion-chevron {
          transition: none;
        }
      }
    `,
  ],
})
export class AccordionItemComponent {
  private readonly accordion = inject(AccordionComponent, { optional: true });

  /** Identifies the item in the accordion's `value`. */
  value = input<string>('');
  header = input<string>('');
  disabled = input<boolean>(false);
  /** Heading level of the header for screen readers (default 3). */
  headingLevel = input<number>(3);
  /** Open state when used without an `shk-accordion`. Two-way bindable. */
  open = model<boolean>(false);

  protected readonly chevron = CHEVRON;
  private readonly uid = ++nextAccordionId;
  protected readonly headerId = `shk-accordion-header-${this.uid}`;
  protected readonly panelId = `shk-accordion-panel-${this.uid}`;
  /** Value used in the parent; generated when none is given. */
  private readonly key = computed(() => this.value() || this.headerId);

  protected readonly expanded = computed(() =>
    this.accordion ? this.accordion.isOpen(this.key()) : this.open(),
  );

  toggle(): void {
    if (this.disabled()) return;
    if (this.accordion) this.accordion.toggle(this.key());
    else this.open.set(!this.open());
  }
}
