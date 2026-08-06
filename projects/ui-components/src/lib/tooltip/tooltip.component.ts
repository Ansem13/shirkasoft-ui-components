import {
  Component,
  input,
  ElementRef,
  inject,
  HostListener,
  OnDestroy,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';

const TOOLTIP_Z_INDEX = '2147483647';

/**
 * Tooltip que se renderiza en `document.body` con `position: fixed`, de modo
 * que siempre flota por encima de cualquier contenedor (tablas con
 * `overflow: hidden`, modales, scroll wrappers, etc.) y nunca queda
 * recortado ni pasa por debajo de su elemento ancla.
 */
@Component({
  selector: 'shk-tooltip',
  standalone: true,
  template: `
    <div class="shk-tooltip-trigger inline-flex">
      <ng-content></ng-content>
    </div>
  `,
})
export class TooltipComponent implements OnDestroy {
  readonly text = input<string>('');
  readonly position = input<'top' | 'bottom' | 'right'>('bottom');
  readonly mode = input<'hover' | 'fixed'>('hover');
  readonly offset = input(8);

  private readonly host = inject(ElementRef<HTMLElement>);
  private readonly document = inject(DOCUMENT);

  private tooltipEl: HTMLElement | null = null;
  private cleanup: (() => void) | null = null;

  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (!this.text()) return;
    const trigger = this.host.nativeElement.querySelector(
      '.shk-tooltip-trigger',
    ) as HTMLElement | null;
    if (!trigger) return;
    this.show(trigger);
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.hide();
  }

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
      whiteSpace: 'normal',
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

  private hide(): void {
    if (!this.tooltipEl) return;
    const el = this.tooltipEl;
    el.style.opacity = '0';
    this.tooltipEl = null;
    setTimeout(() => {
      el.remove();
    }, 150);
  }

  private removeTooltip(): void {
    this.cleanup?.();
    this.cleanup = null;
    this.tooltipEl?.remove();
    this.tooltipEl = null;
  }

  ngOnDestroy(): void {
    this.removeTooltip();
  }
}
