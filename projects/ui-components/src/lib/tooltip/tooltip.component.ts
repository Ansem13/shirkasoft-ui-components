import { Component, input, signal, ElementRef, inject, HostListener } from '@angular/core';

@Component({
  selector: 'shk-tooltip',
  standalone: true,
  template: `
    <div class="relative group inline-flex">
      <ng-content></ng-content>
      @if (text() && mode() === 'hover') {
        <span
          class="absolute px-2 py-1 text-xs _shk-bg-tooltip _shk-text-tooltip rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none z-[9999] shadow-lg"
          [class.top-full]="position() === 'bottom'"
          [class.bottom-full]="position() === 'top'"
          [class.left-full]="position() === 'right'"
          [class.mt-1]="position() === 'bottom'"
          [class.mb-1]="position() === 'top'"
          [class.ml-1]="position() === 'right'"
          [class.left-1/2]="position() !== 'right'"
          [class.-translate-x-1/2]="position() !== 'right'"
          [class.top-1/2]="position() === 'right'"
          [class.-translate-y-1/2]="position() === 'right'"
        >
          {{ text() }}
        </span>
      }
      @if (text() && mode() === 'fixed') {
        <span
          class="fixed px-2 py-1 text-xs _shk-bg-tooltip _shk-text-tooltip rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition pointer-events-none z-[9999] shadow-lg"
          [style.top.px]="tooltipY()"
          [style.left.px]="tooltipX()"
          [style.transform]="position() === 'right' ? 'translateY(-50%)' : ''"
        >
          {{ text() }}
        </span>
      }
    </div>
  `,
})
export class TooltipComponent {
  readonly text = input<string>('');
  readonly position = input<'top' | 'bottom' | 'right'>('bottom');
  readonly mode = input<'hover' | 'fixed'>('hover');
  readonly offset = input(8);

  private elementRef = inject(ElementRef);

  tooltipX = signal(0);
  tooltipY = signal(0);

  @HostListener('mouseenter')
  onMouseEnter(): void {
    if (this.mode() !== 'fixed') return;
    const host = this.elementRef.nativeElement as HTMLElement;
    const container = host.querySelector('.group') as HTMLElement | null;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const off = this.offset();
    if (this.position() === 'right') {
      this.tooltipX.set(rect.right + off);
      this.tooltipY.set(rect.top + rect.height / 2);
    } else if (this.position() === 'bottom') {
      this.tooltipX.set(rect.left + rect.width / 2);
      this.tooltipY.set(rect.bottom + off);
    } else {
      this.tooltipX.set(rect.left + rect.width / 2);
      this.tooltipY.set(rect.top - off);
    }
  }
}
