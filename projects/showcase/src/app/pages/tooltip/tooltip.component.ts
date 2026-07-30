import { Component } from '@angular/core';
import { TooltipComponent } from '@shirkasoft/ui-components';

@Component({
  selector: 'showcase-tooltip',
  standalone: true,
  imports: [TooltipComponent],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Tooltip</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Tooltips en posiciones top, bottom y right.</p>
      </div>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Modo Hover</h3>
        <div class="flex flex-wrap gap-8 items-center justify-center p-8">
          <shk-tooltip text="Tooltip arriba" position="top">
            <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">Hover Top</span>
          </shk-tooltip>

          <shk-tooltip text="Tooltip abajo" position="bottom">
            <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">Hover Bottom</span>
          </shk-tooltip>

          <shk-tooltip text="Tooltip derecha" position="right">
            <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">Hover Right</span>
          </shk-tooltip>
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Modo Fixed</h3>
        <div class="flex flex-wrap gap-8 items-center justify-center p-8">
          <shk-tooltip text="Fixed arriba" position="top" mode="fixed">
            <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">Fixed Top</span>
          </shk-tooltip>

          <shk-tooltip text="Fixed abajo" position="bottom" mode="fixed">
            <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">Fixed Bottom</span>
          </shk-tooltip>

          <shk-tooltip text="Fixed derecha" position="right" mode="fixed">
            <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">Fixed Right</span>
          </shk-tooltip>
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">En botones</h3>
        <div class="flex gap-4">
          <shk-tooltip text="Guardar cambios" position="top">
            <button class="px-4 py-2 text-sm font-semibold text-white _shk-bg-primary rounded-lg">Guardar</button>
          </shk-tooltip>

          <shk-tooltip text="Eliminar este registro" position="bottom">
            <button class="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg">Eliminar</button>
          </shk-tooltip>

          <shk-tooltip text="Más información" position="right">
            <button class="px-4 py-2 text-sm font-semibold _shk-text-surface-600 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg">Info</button>
          </shk-tooltip>
        </div>
      </section>
    </div>
  `,
})
export class TooltipPage {}