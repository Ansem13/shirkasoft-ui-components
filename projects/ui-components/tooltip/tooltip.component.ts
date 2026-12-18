import {
  Component,
  ChangeDetectionStrategy,
  input,
  ElementRef,
  inject,
  HostListener,
  OnDestroy,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';

const TOOLTIP_Z_INDEX = '2147483647';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Tooltip rendered in `document.body` with `position: fixed`, so it always
 * floats above any container (tables with `overflow: hidden`, modals, scroll
 * wrappers, etc.) and never gets clipped or hidden behind its anchor element.
 */
@Component({
  selector: 'shk-tooltip',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .shk-tooltip-trigger {
        display: inline-flex;
      }
      .shk-tooltip-dynamic {
        position: fixed;
        z-index: 2147483647;
        background-color: var(--shk-tooltip-bg, #27272a);
        color: var(--shk-tooltip-text, #fff);
        padding: 4px 8px;
        border-radius: 6px;
        font-size: 12px;
        line-height: 1.4;
        white-space: pre-line;
        max-width: min(80vw, 22rem);
        box-shadow:
          0 10px 15px -3px rgba(0, 0, 0, 0.1),
          0 4px 6px -2px rgba(0, 0, 0, 0.05);
        pointer-events: none;
        opacity: 0;
        transition: opacity 0.15s ease;
      }
    `,
  ],
  template: `
    <div class="shk-tooltip-trigger">
      <ng-content></ng-content>
    </div>
  `,
})
export class TooltipComponent implements OnDestroy {
  /** Content of the tooltip. */
  readonly text = input<string>('');
  /** Preferred placement relative to the trigger. */
  readonly position = input<'top' | 'bottom' | 'right'>('bottom');
  /** 'hover' shows on mouse enter; 'fixed' stays pinned to the content. */
  readonly mode = input<'hover' | 'fixed'>('hover');
  /** Distance (px) between the tooltip and the trigger. */
  readonly offset = input(8);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly document = inject(DOCUMENT);

  /** The dynamically created tooltip element. */
  private tooltipEl: HTMLElement | null = null;
  /** Unsubscribe callbacks for the scroll/resize listeners. */
  private cleanup: (() => void) | null = null;

  /** Shows the tooltip over the host trigger on mouseenter. */
  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.open();
  }

  /** Hides the tooltip on mouseleave. */
  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.hide();
  }

  /** Also opens on keyboard focus, so icon-only triggers are readable. */
  @HostListener('focusin')
  onFocusIn(): void {
    this.open();
  }

  /** Closes when the focus leaves the trigger. */
  @HostListener('focusout')
  onFocusOut(): void {
    this.hide();
  }

  /** Opens the tooltip when there is text to show. */
  private open(): void {
    if (!this.text()) return;
    const trigger = this.host.nativeElement.querySelector(
      '.shk-tooltip-trigger',
    ) as HTMLElement | null;
    if (!trigger) return;
    this.show(trigger);
  }

  /** Creates and positions the tooltip element on `document.body`. */
  private show(trigger: HTMLElement): void {
    this.removeTooltip();

    const el = this.document.createElement('span');
    el.className = 'shk-tooltip-dynamic';
    el.textContent = this.text();
    Object.assign(el.style, {
      position: 'fixed',
      zIndex: TOOLTIP_Z_INDEX,
      backgroundColor: 'var(--shk-tooltip-bg, #27272a)',
      color: 'var(--shk-tooltip-text, #fff)',
      padding: '4px 8px',
      borderRadius: '6px',
      fontSize: '12px',
      lineHeight: '1.4',
      whiteSpace: 'pre-line',
      maxWidth: 'min(80vw, 22rem)',
      boxShadow:
        '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      pointerEvents: 'none',
      opacity: '0',
      transition: 'opacity 0.15s ease',
    });

    this.document.body.appendChild(el);
    this.tooltipEl = el;

    const place = () => {
      const rect = trigger.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const { left, top } = this.computePosition(rect, w, h);
      el.style.left = `${left}px`;
      el.style.top = `${top}px`;
    };

    place();
    requestAnimationFrame(() => {
      if (this.tooltipEl === el) {
        el.style.opacity = '1';
      }
    });

    const onScrollOrResize = () => place();
    window.addEventListener('scroll', onScrollOrResize, true);
    window.addEventListener('resize', onScrollOrResize);
    this.cleanup = () => {
      window.removeEventListener('scroll', onScrollOrResize, true);
      window.removeEventListener('resize', onScrollOrResize);
    };
  }

  /** Computes the tooltip position, clamped to the viewport. */
  private computePosition(
    rect: DOMRect,
    width: number,
    height: number,
  ): { left: number; top: number } {
    const off = this.offset();
    const viewportW = this.document.defaultView?.innerWidth ?? 0;
    const viewportH = this.document.defaultView?.innerHeight ?? 0;

    let x: number;
    let y: number;

    if (this.position() === 'right') {
      x = rect.right + off;
      y = rect.top + rect.height / 2 - height / 2;
    } else if (this.position() === 'bottom') {
      x = rect.left + rect.width / 2 - width / 2;
      y = rect.bottom + off;
    } else {
      x = rect.left + rect.width / 2 - width / 2;
      y = rect.top - off - height;
    }

    const margin = 4;
    const left = Math.max(
      margin,
      Math.min(x, Math.max(margin, viewportW - width - margin)),
    );
    const top = Math.max(
      margin,
      Math.min(y, Math.max(margin, viewportH - height - margin)),
    );
    return { left, top };
  }

  /** Fades the tooltip out and removes it from the DOM. */
  private hide(): void {
    if (!this.tooltipEl) return;
    const el = this.tooltipEl;
    el.style.opacity = '0';
    this.tooltipEl = null;
    setTimeout(() => {
      el.remove();
    }, 150);
  }

  /** Removes the tooltip and its listeners. */
  private removeTooltip(): void {
    this.cleanup?.();
    this.cleanup = null;
    this.tooltipEl?.remove();
    this.tooltipEl = null;
  }

  /** Cleans up the tooltip on component destroy. */
  ngOnDestroy(): void {
    this.removeTooltip();
  }
}
