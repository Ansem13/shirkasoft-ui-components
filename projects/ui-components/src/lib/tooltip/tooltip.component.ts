import { Component, input } from '@angular/core';

@Component({
  selector: 'shk-tooltip',
  standalone: true,
  template: `
    <div class="relative group inline-flex">
      <ng-content></ng-content>
      @if (text()) {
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
    </div>
  `,
})
export class TooltipComponent {
  readonly text = input<string>('');
  readonly position = input<'top' | 'bottom' | 'right'>('bottom');
}
