import { Component, inject } from '@angular/core';
import { ConfirmDialogService } from '@shirkasoft/ui-components/confirm-dialog';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-confirm-dialog',
  standalone: true,
  imports: [ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-2xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Confirm Dialog</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'confirmDialog.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'confirmDialog.types' | transloco" [snippets]="usage">
        <div class="flex flex-wrap gap-3">
          <button (click)="confirm('danger')" class="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
            {{ 'confirmDialog.danger' | transloco }}
          </button>
          <button (click)="confirm('info')" class="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
            {{ 'confirmDialog.info' | transloco }}
          </button>
          <button (click)="confirm('warning')" class="px-4 py-2 text-sm font-semibold text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-colors">
            {{ 'confirmDialog.warning' | transloco }}
          </button>
        </div>

        @if (lastResult !== null) {
          <div class="mt-4 p-4 rounded-lg border _shk-border _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] text-sm">
            {{ 'confirmDialog.result' | transloco }} <strong class="_shk-text-primary">{{ lastResult ? ('confirmDialog.accepted' | transloco) : ('confirmDialog.canceled' | transloco) }}</strong>
          </div>
        }
      </showcase-example>
    </div>
  `,
})
export class ConfirmDialogPage {
  private confirmSrv = inject(ConfirmDialogService);
  private transloco = inject(TranslocoService);
  lastResult: boolean | null = null;

  async confirm(type: 'danger' | 'info' | 'warning') {
    const titles: Record<string, string> = {
      danger: this.transloco.translate('confirmDialog.deleteRecord'),
      info: this.transloco.translate('confirmDialog.information'),
      warning: this.transloco.translate('confirmDialog.warning'),
    };
    const msgs: Record<string, string> = {
      danger: this.transloco.translate('confirmDialog.deleteConfirmMsg'),
      info: this.transloco.translate('confirmDialog.infoConfirmMsg'),
      warning: this.transloco.translate('confirmDialog.warningConfirmMsg'),
    };

    const result = await this.confirmSrv.confirm({
      title: titles[type],
      message: msgs[type],
      type,
    });
    this.lastResult = result;
  }

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { ConfirmDialogService } from 'shirkasoft-ui-components/confirm-dialog';

@Component({
  // ...
})
export class AppComponent {
  private confirmSrv = inject(ConfirmDialogService);

  async deleteRecord() {
    const ok = await this.confirmSrv.confirm({
      title: 'Eliminar registro',
      message: '¿Estás seguro? Esta acción no se puede deshacer.',
      confirmLabel: 'Eliminar',
      type: 'danger', // 'danger' | 'info' | 'warning'
    });
    if (ok) {
      // realizar la eliminación
    }
  }
}`,
    },
    {
      file: 'app.component.html',
      code: `<button (click)="deleteRecord()">Eliminar registro</button>`,
    },
  ];
}