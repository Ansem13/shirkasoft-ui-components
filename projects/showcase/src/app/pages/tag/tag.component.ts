import { Component } from '@angular/core';
import { LucideCirclePlus, LucideDollarSign } from '@lucide/angular';
import { TagComponent } from '@shirkasoft/ui-components';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-tag',
  standalone: true,
  imports: [TagComponent, ShowcaseExample],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Tag
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Etiqueta de estado o categoría.</p>
      </div>

      <showcase-example title="Severidades" [snippets]="snippetsSeverity">
        <div class="flex flex-wrap gap-3">
          <shk-tag value="Secondary" severity="secondary" />
          <shk-tag value="Success" severity="success" />
          <shk-tag value="Info" severity="info" />
          <shk-tag value="Warning" severity="warning" />
          <shk-tag value="Danger" severity="danger" />
          <shk-tag value="Contrast" severity="contrast" />
        </div>
      </showcase-example>

      <showcase-example title="Píldora y con icono" [snippets]="snippetsRounded">
        <div class="flex flex-wrap gap-3 items-center">
          <shk-tag value="Activo" severity="success" [rounded]="true" />
          <shk-tag value="Pendiente" severity="warning" [rounded]="true" />
          <shk-tag value="Inactivo" severity="secondary" [rounded]="true" />
          <shk-tag value="Plus" severity="info" [icon]="LucideCirclePlus" />
          <shk-tag value="Precio" severity="contrast" [icon]="LucideDollarSign" />
        </div>
      </showcase-example>
    </div>
  `,
})
export class TagPage {
  protected LucideCirclePlus = LucideCirclePlus;
  protected LucideDollarSign = LucideDollarSign;

  snippetsSeverity: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tag value="Secondary" severity="secondary" />
<shk-tag value="Success" severity="success" />
<shk-tag value="Info" severity="info" />
<shk-tag value="Warning" severity="warning" />
<shk-tag value="Danger" severity="danger" />
<shk-tag value="Contrast" severity="contrast" />`,
    },
  ];

  snippetsRounded: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tag value="Activo" severity="success" [rounded]="true" />
<shk-tag value="Plus" severity="info" [icon]="LucidePlus" />`,
    },
  ];
}
