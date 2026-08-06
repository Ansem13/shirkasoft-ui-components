import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { PlaygroundService } from '../../core/playground.service';

@Component({
  selector: 'pg-responsive-frame',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="relative w-full flex justify-center">
      <div
        class="relative bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800 rounded-xl shadow-sm overflow-hidden transition-all duration-300"
        [style.width]="frameStyle().width"
        [style.maxWidth]="frameStyle().maxWidth"
      >
        <div class="h-7 bg-zinc-100 dark:bg-zinc-800 flex items-center px-3 gap-1.5 border-b border-zinc-200/80 dark:border-zinc-700">
          <span class="w-2 h-2 rounded-full bg-red-400/70"></span>
          <span class="w-2 h-2 rounded-full bg-amber-400/70"></span>
          <span class="w-2 h-2 rounded-full bg-emerald-400/70"></span>
          <span class="ml-3 text-[10px] text-zinc-500 font-mono">{{ frameStyle().label }}</span>
        </div>
        <div class="relative">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
})
export class ResponsiveFrameComponent {
  private pg = inject(PlaygroundService);

  readonly frameStyle = computed(() => {
    const mode = this.pg.responsiveMode();
    if (mode === 'phone') {
      return { width: '390px', maxWidth: '100%', label: 'iPhone · 390px' };
    }
    if (mode === 'tablet') {
      return { width: '768px', maxWidth: '100%', label: 'iPad · 768px' };
    }
    return { width: '100%', maxWidth: '100%', label: 'Desktop · Auto' };
  });
}