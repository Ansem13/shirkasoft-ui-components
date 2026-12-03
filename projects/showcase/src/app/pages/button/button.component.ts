import { Component, signal } from '@angular/core';
import {
  LucideArrowRight,
  LucideCheck,
  LucidePencil,
  LucidePlus,
  LucideRefreshCw,
  LucideSearch,
  LucideTrash2,
} from '@shirkasoft/ui-components/icons';
import { ButtonComponent } from '@shirkasoft/ui-components/button';


import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-button',
  standalone: true,
  imports: [ButtonComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Button
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          {{ 'button.desc' | transloco }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'button.severities' | transloco" [snippets]="snippetsSeverity" layout="inline">
          <shk-button [label]="'button.severity.primary' | transloco" (onClick)="onClick()" />
          <shk-button [label]="'button.severity.secondary' | transloco" severity="secondary" />
          <shk-button [label]="'button.severity.success' | transloco" severity="success" />
          <shk-button [label]="'button.severity.info' | transloco" severity="info" />
          <shk-button [label]="'button.severity.warning' | transloco" severity="warning" />
          <shk-button [label]="'button.severity.danger' | transloco" severity="danger" />
          <shk-button [label]="'button.severity.contrast' | transloco" severity="contrast" />
        </showcase-example>

        <showcase-example [title]="'button.outlinedText' | transloco" [snippets]="snippetsOutlined" layout="inline">
          <shk-button [label]="'button.outlinedPrimary' | transloco" [outlined]="true" />
          <shk-button [label]="'button.outlinedDanger' | transloco" severity="danger" [outlined]="true" />
          <shk-button [label]="'button.textPrimary' | transloco" [text]="true" />
          <shk-button [label]="'button.textDanger' | transloco" severity="danger" [text]="true" />
        </showcase-example>

      <showcase-example [title]="'button.icons' | transloco" [snippets]="snippetsIcons" layout="inline">
        <div class="flex flex-wrap gap-3 items-center">
          <shk-button [label]="'button.add' | transloco" [icon]="LucidePlus" />
          <shk-button [label]="'button.edit' | transloco" [icon]="LucidePencil" severity="secondary" />
          <shk-button [label]="'button.right' | transloco" [icon]="LucideArrowRight" iconPos="right" severity="info" />
          <shk-button [icon]="LucideTrash2" severity="danger" [ariaLabel]="'button.delete' | transloco" />
          <shk-button [icon]="LucideSearch" severity="secondary" [rounded]="true" [ariaLabel]="'button.search' | transloco" />
        </div>
      </showcase-example>

        <showcase-example [title]="'button.sizes' | transloco" [snippets]="snippetsSize" layout="inline">
          <shk-button [label]="'button.size.small' | transloco" size="small" />
          <shk-button [label]="'button.size.normal' | transloco" />
          <shk-button [label]="'button.size.large' | transloco" size="large" />
        </showcase-example>

        <showcase-example [title]="'button.states' | transloco" [snippets]="snippetsStates" layout="inline">
          <shk-button
            [label]="loading() ? ('button.loading' | transloco) : ('button.load' | transloco)"
            [loading]="loading()"
            [icon]="LucideRefreshCw"
            (onClick)="toggleLoading()"
          />
          <shk-button [label]="'button.disabled' | transloco" [disabled]="true" />
          <shk-button [label]="'button.submit' | transloco" type="submit" severity="success" [icon]="LucideCheck" />
        </showcase-example>
    </div>
  `,
})
export class ButtonPage {
  clicks = signal(0);
  loading = signal(false);
  protected LucideArrowRight = LucideArrowRight;
  protected LucideCheck = LucideCheck;
  protected LucidePencil = LucidePencil;
  protected LucidePlus = LucidePlus;
  protected LucideRefreshCw = LucideRefreshCw;
  protected LucideSearch = LucideSearch;
  protected LucideTrash2 = LucideTrash2;

  snippetsSeverity: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-button label="Primary" (onClick)="onClick()" />
<shk-button label="Secondary" severity="secondary" />
<shk-button label="Success" severity="success" />
<shk-button label="Danger" severity="danger" />`,
    },
  ];

  snippetsOutlined: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-button label="Outlined primary" [outlined]="true" />
<shk-button label="Outlined danger" severity="danger" [outlined]="true" />
<shk-button label="Text primary" [text]="true" />`,
    },
  ];

  snippetsIcons: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-button label="Añadir" [icon]="LucidePlus" />
<shk-button label="Derecha" [icon]="LucideArrowRight" iconPos="right" severity="info" />
<shk-button [icon]="LucideTrash2" severity="danger" ariaLabel="Eliminar" />`,
    },
  ];

  snippetsSize: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-button label="Small" size="small" />
<shk-button label="Normal" />
<shk-button label="Large" size="large" />`,
    },
  ];

  snippetsStates: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `loading = signal(false);

toggleLoading() {
  this.loading.set(true);
  setTimeout(() => this.loading.set(false), 2000);
}`,
    },
    {
      file: 'app.component.html',
      code: `<shk-button [label]="loading() ? 'Cargando…' : 'Cargar'" [loading]="loading()" (onClick)="toggleLoading()" />
<shk-button label="Deshabilitado" [disabled]="true" />`,
    },
  ];

  onClick() {
    this.clicks.update((n) => n + 1);
  }

  toggleLoading() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2000);
  }
}
