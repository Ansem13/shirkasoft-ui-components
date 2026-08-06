import { Component } from '@angular/core';
import { TooltipComponent } from '@shirkasoft/ui-components';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-tooltip',
  standalone: true,
  imports: [TooltipComponent, ShowcaseExample],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Tooltip</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Tooltips en posiciones top, bottom y right.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example title="Modo Hover" [snippets]="usageHover">
          <div class="flex flex-wrap gap-8 items-center justify-center w-full p-8">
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
        </showcase-example>

        <showcase-example title="Modo Fixed" [snippets]="usageFixed">
          <div class="flex flex-wrap gap-8 items-center justify-center w-full p-8">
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
        </showcase-example>

        <showcase-example title="En botones" [snippets]="usageButtons">
          <div class="flex flex-wrap gap-4 w-full">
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
        </showcase-example>
      </div>
    </div>
  `,
})
export class TooltipPage {
  usageHover: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tooltip text="Tooltip arriba" position="top">
  <span>Hover Top</span>
</shk-tooltip>
<shk-tooltip text="Tooltip abajo" position="bottom">
  <span>Hover Bottom</span>
</shk-tooltip>
<shk-tooltip text="Tooltip derecha" position="right">
  <span>Hover Right</span>
</shk-tooltip>`,
    },
  ];

  usageFixed: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<!-- Modo fixed: posicionado con JS (getBoundingClientRect) -->
<shk-tooltip text="Fixed arriba" position="top" mode="fixed">
  <span>Fixed Top</span>
</shk-tooltip>
<shk-tooltip text="Fixed derecha" position="right" mode="fixed" [offset]="12">
  <span>Fixed Right</span>
</shk-tooltip>`,
    },
  ];

  usageButtons: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tooltip text="Guardar cambios" position="top">
  <button>Guardar</button>
</shk-tooltip>
<shk-tooltip text="Eliminar este registro" position="bottom">
  <button>Eliminar</button>
</shk-tooltip>
<shk-tooltip text="Más información" position="right">
  <button>Info</button>
</shk-tooltip>`,
    },
  ];
}