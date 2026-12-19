import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import {
  LucideCopy,
  LucideDownload,
  LucideEllipsisVertical,
  LucideLogOut,
  LucidePencil,
  LucideShare2,
  LucideTrash2,
  LucideUserCog,
  ShkIconDirective,
} from '@shirkasoft/ui-components/icons';
import { MenuComponent, type MenuItem } from '@shirkasoft/ui-components/menu';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-menu',
  imports: [MenuComponent, ShkIconDirective, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Menu</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'menuPage.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'menuPage.actions' | transloco" [snippets]="snippetsActions">
          <div class="w-full flex flex-col items-center gap-3">
            <shk-menu
              [items]="actions()"
              [ariaLabel]="'menuPage.moreActions' | transloco"
              (itemClick)="last.set($event.label)"
            >
              <svg [shkIcon]="icons.more" class="w-5 h-5"></svg>
            </shk-menu>
            <div class="text-sm _shk-text-surface-400">
              {{ 'menuPage.lastAction' | transloco }} <code class="_shk-text-primary">{{ last() || '—' }}</code>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'menuPage.header' | transloco" [snippets]="snippetsHeader">
          <div class="w-full flex justify-center">
            <shk-menu
              [items]="account()"
              align="start"
              width="16rem"
            >
              <span class="w-7 h-7 rounded-full _shk-bg-primary _shk-text-white text-xs font-bold flex items-center justify-center">
                AG
              </span>
              <span class="text-sm _shk-text-surface-700">Ana García</span>
              <div shkMenuHeader class="px-2 py-1.5">
                <div class="text-sm font-semibold _shk-text-surface-800">Ana García</div>
                <div class="text-xs _shk-text-surface-500">ana&#64;example.com</div>
              </div>
            </shk-menu>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class MenuPage {
  private transloco = inject(TranslocoService);
  private translation = toSignal(this.transloco.selectTranslation());
  private t = (key: string) => (this.translation(), this.transloco.translate(key));

  protected readonly icons = { more: LucideEllipsisVertical };
  last = signal('');

  actions = computed<MenuItem[]>(() => [
    { label: this.t('menuPage.edit'), icon: LucidePencil },
    { label: this.t('menuPage.duplicate'), icon: LucideCopy },
    { label: this.t('menuPage.share'), icon: LucideShare2, description: this.t('menuPage.shareDesc') },
    { label: this.t('menuPage.export'), icon: LucideDownload, disabled: true },
    { label: '', separator: true },
    { label: this.t('menuPage.delete'), icon: LucideTrash2, danger: true },
  ]);

  account = computed<MenuItem[]>(() => [
    { label: this.t('menuPage.profile'), icon: LucideUserCog },
    { label: '', separator: true },
    { label: this.t('menuPage.logout'), icon: LucideLogOut, command: () => this.last.set('logout') },
  ]);

  snippetsActions: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `actions: MenuItem[] = [
  { label: 'Edit', icon: LucidePencil },
  { label: 'Duplicate', icon: LucideCopy },
  { label: 'Share', icon: LucideShare2, description: 'Copy a public link' },
  { label: 'Export', icon: LucideDownload, disabled: true },
  { label: '', separator: true },
  { label: 'Delete', icon: LucideTrash2, danger: true },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-menu [items]="actions" ariaLabel="More actions" (itemClick)="onAction($event)">
  <svg [shkIcon]="LucideEllipsisVertical"></svg>
</shk-menu>`,
    },
  ];

  snippetsHeader: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-menu [items]="account" align="start" width="16rem">
  <span class="avatar">AG</span> Ana García
  <div shkMenuHeader>
    <strong>Ana García</strong>
    <small>ana&#64;example.com</small>
  </div>
</shk-menu>`,
    },
  ];
}
