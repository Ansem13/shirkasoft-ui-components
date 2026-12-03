import { Component } from '@angular/core';
import { LucideCirclePlus, LucideDollarSign } from '@shirkasoft/ui-components/icons';
import { TagComponent } from '@shirkasoft/ui-components/tag';


import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-tag',
  standalone: true,
  imports: [TagComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Tag
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'tag.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'tag.severities' | transloco" [snippets]="snippetsSeverity" layout="inline">
        <shk-tag [value]="'tag.values.secondary' | transloco" severity="secondary" />
        <shk-tag [value]="'tag.values.success' | transloco" severity="success" />
        <shk-tag [value]="'tag.values.info' | transloco" severity="info" />
        <shk-tag [value]="'tag.values.warning' | transloco" severity="warning" />
        <shk-tag [value]="'tag.values.danger' | transloco" severity="danger" />
        <shk-tag [value]="'tag.values.contrast' | transloco" severity="contrast" />
      </showcase-example>

      <showcase-example [title]="'tag.pillWithIcon' | transloco" [snippets]="snippetsRounded">
        <div class="flex flex-wrap gap-3 items-center">
          <shk-tag [value]="'tag.values.active' | transloco" severity="success" [rounded]="true" />
          <shk-tag [value]="'tag.values.pending' | transloco" severity="warning" [rounded]="true" />
          <shk-tag [value]="'tag.values.inactive' | transloco" severity="secondary" [rounded]="true" />
          <shk-tag [value]="'tag.values.plus' | transloco" severity="info" [icon]="LucideCirclePlus" />
          <shk-tag [value]="'tag.values.price' | transloco" severity="contrast" [icon]="LucideDollarSign" />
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
