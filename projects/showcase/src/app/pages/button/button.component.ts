import { Component, signal } from '@angular/core';
import {
  LucideArrowRight,
  LucideCheck,
  LucidePencil,
  LucidePlus,
  LucideRefreshCw,
  LucideSearch,
  LucideTrash2,
} from '@lucide/angular';
import { ButtonComponent } from '@shirkasoft/ui-components';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-button',
  standalone: true,
  imports: [ButtonComponent, ShowcaseExample],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Button
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Botón genérico con variantes, iconos lucide y estado de carga.
        </p>
      </div>

      <showcase-example title="Severidades" [snippets]="snippetsSeverity">
        <div class="flex flex-wrap gap-3">
          <shk-button label="Primary" (onClick)="onClick()" />
          <shk-button label="Secondary" severity="secondary" />
          <shk-button label="Success" severity="success" />
          <shk-button label="Info" severity="info" />
          <shk-button label="Warning" severity="warning" />
          <shk-button label="Danger" severity="danger" />
          <shk-button label="Contrast" severity="contrast" />
        </div>
      </showcase-example>

      <showcase-example title="Outlined y Text" [snippets]="snippetsOutlined">
        <div class="flex flex-wrap gap-3">
          <shk-button label="Outlined primary" [outlined]="true" />
          <shk-button label="Outlined danger" severity="danger" [outlined]="true" />
          <shk-button label="Text primary" [text]="true" />
          <shk-button label="Text danger" severity="danger" [text]="true" />
        </div>
      </showcase-example>

      <showcase-example title="Iconos y posiciones" [snippets]="snippetsIcons">
        <div class="flex flex-wrap gap-3 items-center">
          <shk-button label="Añadir" [icon]="LucidePlus" />
          <shk-button label="Editar" [icon]="LucidePencil" severity="secondary" />
          <shk-button label="Derecha" [icon]="LucideArrowRight" iconPos="right" severity="info" />
          <shk-button [icon]="LucideTrash2" severity="danger" ariaLabel="Eliminar" />
          <shk-button [icon]="LucideSearch" severity="secondary" [rounded]="true" ariaLabel="Buscar" />
        </div>
      </showcase-example>

      <showcase-example title="Tamaños" [snippets]="snippetsSize">
        <div class="flex flex-wrap gap-3 items-center">
          <shk-button label="Small" size="small" />
          <shk-button label="Normal" />
          <shk-button label="Large" size="large" />
        </div>
      </showcase-example>

      <showcase-example title="Estados" [snippets]="snippetsStates">
        <div class="flex flex-wrap gap-3 items-center">
          <shk-button
            [label]="loading() ? 'Cargando…' : 'Cargar'"
            [loading]="loading()"
            [icon]="LucideRefreshCw"
            (onClick)="toggleLoading()"
          />
          <shk-button label="Deshabilitado" [disabled]="true" />
          <shk-button label="Enviar" type="submit" severity="success" [icon]="LucideCheck" />
        </div>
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
