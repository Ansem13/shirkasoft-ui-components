import { Component } from '@angular/core';
import { SkeletonComponent } from '@shirkasoft/ui-components';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-skeleton',
  standalone: true,
  imports: [SkeletonComponent, ShowcaseExample],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Skeleton
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Placeholder mientras se carga el contenido.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example title="Líneas de texto" [snippets]="snippetsLines">
          <div class="space-y-3 w-full">
            <shk-skeleton height="1.5rem" width="60%" />
            <shk-skeleton height="1rem" width="100%" />
            <shk-skeleton height="1rem" width="80%" />
          </div>
        </showcase-example>

        <showcase-example title="Formas" [snippets]="snippetsShapes" layout="inline">
          <shk-skeleton shape="circle" size="5rem" />
          <shk-skeleton width="16rem" height="5rem" borderRadius="12px" />
          <shk-skeleton shape="circle" size="3rem" />
        </showcase-example>

        <showcase-example title="Animaciones" [snippets]="snippetsAnimation">
          <div class="space-y-3 w-full">
            <div class="flex items-center gap-3">
              <span class="w-24 text-sm _shk-text-surface-400">wave</span>
              <shk-skeleton width="80%" height="1rem" animation="wave" />
            </div>
            <div class="flex items-center gap-3">
              <span class="w-24 text-sm _shk-text-surface-400">pulse</span>
              <shk-skeleton width="80%" height="1rem" animation="pulse" />
            </div>
            <div class="flex items-center gap-3">
              <span class="w-24 text-sm _shk-text-surface-400">none</span>
              <shk-skeleton width="80%" height="1rem" animation="none" />
            </div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class SkeletonPage {
  snippetsLines: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-skeleton height="1.5rem" width="60%" />
<shk-skeleton height="1rem" width="100%" />
<shk-skeleton height="1rem" width="80%" />`,
    },
  ];

  snippetsShapes: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-skeleton shape="circle" size="5rem" />
<shk-skeleton width="16rem" height="5rem" borderRadius="12px" />`,
    },
  ];

  snippetsAnimation: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-skeleton height="1rem" animation="wave" />
<shk-skeleton height="1rem" animation="pulse" />
<shk-skeleton height="1rem" animation="none" />`,
    },
  ];
}
