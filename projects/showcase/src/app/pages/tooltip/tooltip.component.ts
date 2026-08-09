import { Component } from '@angular/core';
import { TooltipComponent } from '@shirkasoft/ui-components/tooltip';


import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-tooltip',
  standalone: true,
  imports: [TooltipComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Tooltip</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'tooltip.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'tooltip.hoverMode' | transloco" [snippets]="usageHover">
          <div class="flex flex-wrap gap-8 items-center justify-center w-full p-8">
            <shk-tooltip [text]="'tooltip.top' | transloco" position="top">
              <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">{{ 'tooltip.hoverTop' | transloco }}</span>
            </shk-tooltip>

            <shk-tooltip [text]="'tooltip.bottom' | transloco" position="bottom">
              <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">{{ 'tooltip.hoverBottom' | transloco }}</span>
            </shk-tooltip>

            <shk-tooltip [text]="'tooltip.right' | transloco" position="right">
              <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">{{ 'tooltip.hoverRight' | transloco }}</span>
            </shk-tooltip>
          </div>
        </showcase-example>

        <showcase-example [title]="'tooltip.fixedMode' | transloco" [snippets]="usageFixed">
          <div class="flex flex-wrap gap-8 items-center justify-center w-full p-8">
            <shk-tooltip [text]="'tooltip.fixedTop' | transloco" position="top" mode="fixed">
              <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">{{ 'tooltip.fixedTopLabel' | transloco }}</span>
            </shk-tooltip>

            <shk-tooltip [text]="'tooltip.fixedBottom' | transloco" position="bottom" mode="fixed">
              <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">{{ 'tooltip.fixedBottomLabel' | transloco }}</span>
            </shk-tooltip>

            <shk-tooltip [text]="'tooltip.fixedRight' | transloco" position="right" mode="fixed">
              <span class="px-4 py-2 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg text-sm cursor-pointer">{{ 'tooltip.fixedRightLabel' | transloco }}</span>
            </shk-tooltip>
          </div>
        </showcase-example>

        <showcase-example [title]="'tooltip.onButtons' | transloco" [snippets]="usageButtons">
          <div class="flex flex-wrap gap-4 w-full">
            <shk-tooltip [text]="'tooltip.saveChanges' | transloco" position="top">
              <button class="px-4 py-2 text-sm font-semibold text-white _shk-bg-primary rounded-lg">{{ 'tooltip.save' | transloco }}</button>
            </shk-tooltip>

            <shk-tooltip [text]="'tooltip.deleteRecord' | transloco" position="bottom">
              <button class="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg">{{ 'tooltip.delete' | transloco }}</button>
            </shk-tooltip>

            <shk-tooltip [text]="'tooltip.moreInfo' | transloco" position="right">
              <button class="px-4 py-2 text-sm font-semibold _shk-text-surface-600 _shk-bg-surface-100 dark:[background-color:var(--shk-surface-200)] rounded-lg">{{ 'tooltip.info' | transloco }}</button>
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