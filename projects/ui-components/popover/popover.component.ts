import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterRenderEffect,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { PortalDirective, ShkFocusTrapDirective } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type PopoverPosition =
  | 'bottom-start'
  | 'bottom'
  | 'bottom-end'
  | 'top-start'
  | 'top'
  | 'top-end';

/** Gap between trigger and panel, and minimum margin to the viewport edge. */
const GAP = 6;
const MARGIN = 8;

let nextPopoverId = 0;

/**
 * Floating panel anchored to a trigger, for content that needs more than a
 * tooltip: details, a small form, quick actions.
 *
 * ```html
 * <shk-popover title="Share">
 *   <button type="button">Share</button>
 *   <div popover-content>…</div>
 * </shk-popover>
 * ```
 *
 * The default content is the trigger (a click on it toggles the panel; its
 * first focusable element gets `aria-expanded`/`aria-controls`). The panel
 * flips above when there is no room below, closes with Escape or a click
 * outside, and moves the focus in and back.
 */
@Component({
  selector: 'shk-popover',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PortalDirective, ShkFocusTrapDirective],
  host: {
    '(document:pointerdown)': 'onOutside($event)',
    '(document:keydown.escape)': 'onEscape($event)',
    '(window:resize)': 'place()',
  },
  template: `
    <span #trigger class="shk-popover-trigger" (click)="toggle()"><ng-content /></span>
    @if (open()) {
      <div
        #panel
        shkPortal
        [shkFocusTrap]="false"
        class="shk-popover-panel"
        role="dialog"
        [id]="panelId"
        [attr.aria-labelledby]="title() ? titleId : null"
        [attr.aria-label]="!title() ? ariaLabel() || null : null"
        [style.top.px]="coords().top"
        [style.left.px]="coords().left"
        [style.width]="width() || null"
        [attr.data-side]="coords().side"
      >
        @if (title()) {
          <p class="shk-popover-title" [id]="titleId">{{ title() }}</p>
        }
        <ng-content select="[popover-content]" />
      </div>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
      }
      .shk-popover-trigger {
        display: inline-flex;
      }
      .shk-popover-panel {
        position: fixed;
        z-index: 9999;
        box-sizing: border-box;
        max-width: calc(100vw - 16px);
        padding: 0.875rem 1rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.625rem;
        background-color: #ffffff;
        color: var(--shk-surface-800);
        font-size: 0.875rem;
        line-height: 1.45;
        box-shadow:
          0 10px 24px -6px rgba(0, 0, 0, 0.15),
          0 2px 6px -2px rgba(0, 0, 0, 0.08);
        animation: shk-popover-in 0.14s ease-out;
      }
      /* Portaled to <body>: :host-context() does not reach it, so .dark too. */
      :host-context(.dark) .shk-popover-panel,
      .dark .shk-popover-panel,
      .shk-popover-panel.dark {
        background-color: var(--shk-surface-100);
        box-shadow: 0 12px 28px -6px rgba(0, 0, 0, 0.7);
      }
      .shk-popover-panel:focus {
        outline: none;
      }
      .shk-popover-title {
        margin: 0 0 0.375rem;
        font-weight: 600;
        color: var(--shk-surface-900);
      }
      @keyframes shk-popover-in {
        from {
          opacity: 0;
          transform: translateY(-4px);
        }
      }
      .shk-popover-panel[data-side='top'] {
        animation-name: shk-popover-in-top;
      }
      @keyframes shk-popover-in-top {
        from {
          opacity: 0;
          transform: translateY(4px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .shk-popover-panel {
          animation: none;
        }
      }
    `,
  ],
})
export class PopoverComponent {
  private readonly document = inject(DOCUMENT);

  /** Whether the panel is shown. Two-way bindable. */
  open = model<boolean>(false);
  title = input<string>('');
  /** Accessible name of the panel when there is no title. */
  ariaLabel = input<string>('');
  /** Preferred side and alignment; flips vertically when it does not fit. */
  position = input<PopoverPosition>('bottom-start');
  /** Panel width (CSS length); by default it fits its content. */
  width = input<string>('');
  disabled = input<boolean>(false);

  /** Emitted when it closes (Escape, outside click or `close()`). */
  closed = output<void>();

  protected readonly panelId = `shk-popover-${++nextPopoverId}`;
  protected readonly titleId = `${this.panelId}-title`;
  private readonly trigger = viewChild.required<ElementRef<HTMLElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  protected readonly coords = signal<{ top: number; left: number; side: 'top' | 'bottom' }>({
    top: -9999,
    left: -9999,
    side: 'bottom',
  });

  constructor() {
    // ARIA state on the trigger control, and placement once the panel exists.
    afterRenderEffect(() => {
      const open = this.open();
      const control = this.findControl();
      if (control) {
        control.setAttribute('aria-haspopup', 'dialog');
        control.setAttribute('aria-expanded', String(open));
        if (open) control.setAttribute('aria-controls', this.panelId);
        else control.removeAttribute('aria-controls');
      }
      if (open && this.panel()) this.place();
    });

    const onScroll = () => this.open() && this.place();
    this.document.defaultView?.addEventListener('scroll', onScroll, true);
    inject(DestroyRef).onDestroy(() =>
      this.document.defaultView?.removeEventListener('scroll', onScroll, true),
    );
  }

  toggle(): void {
    if (this.open()) this.close();
    else if (!this.disabled()) this.open.set(true);
  }

  close(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.closed.emit();
  }

  protected onOutside(event: Event): void {
    if (!this.open()) return;
    const target = event.target as Node;
    if (this.trigger().nativeElement.contains(target)) return;
    if (this.panel()?.nativeElement.contains(target)) return;
    this.close();
  }

  /** Escape closes it unless an inner component (a select…) handled it. */
  protected onEscape(event: Event): void {
    if (!this.open() || event.defaultPrevented) return;
    event.preventDefault();
    this.close();
  }

  /** Places the panel next to the trigger, inside the viewport. */
  protected place(): void {
    const panel = this.panel()?.nativeElement;
    if (!panel || !this.open()) return;
    const anchor = this.trigger().nativeElement.getBoundingClientRect();
    const box = panel.getBoundingClientRect();
    const view = this.document.defaultView;
    const vw = view?.innerWidth ?? 1024;
    const vh = view?.innerHeight ?? 768;
    const [side, align = 'center'] = this.position().split('-') as ['top' | 'bottom', string?];

    const below = anchor.bottom + GAP;
    const above = anchor.top - GAP - box.height;
    let resolved: 'top' | 'bottom' = side;
    if (side === 'bottom' && below + box.height > vh - MARGIN && above >= MARGIN) resolved = 'top';
    if (side === 'top' && above < MARGIN && below + box.height <= vh - MARGIN) resolved = 'bottom';

    let left =
      align === 'start'
        ? anchor.left
        : align === 'end'
          ? anchor.right - box.width
          : anchor.left + anchor.width / 2 - box.width / 2;
    left = Math.min(Math.max(MARGIN, left), Math.max(MARGIN, vw - box.width - MARGIN));
    const top = resolved === 'bottom' ? below : above;
    this.coords.set({ top: Math.round(top), left: Math.round(left), side: resolved });
  }

  private findControl(): HTMLElement | null {
    const root = this.trigger().nativeElement;
    return root.querySelector<HTMLElement>(
      'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
  }
}
