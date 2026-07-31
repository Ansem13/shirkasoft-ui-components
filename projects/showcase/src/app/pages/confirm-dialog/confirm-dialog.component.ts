import { Component, inject } from '@angular/core';
import { ConfirmDialogService } from '@shirkasoft/ui-components';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-confirm-dialog',
  standalone: true,
  imports: [ShowcaseUsage],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Confirm Dialog</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Diálogo de confirmación programático con tres variantes.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Tipos</h3>
        <div class="flex flex-wrap gap-3">
          <button (click)="confirm('danger')" class="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
            Peligro (Eliminar)
          </button>
          <button (click)="confirm('info')" class="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
            Info
          </button>
          <button (click)="confirm('warning')" class="px-4 py-2 text-sm font-semibold text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-colors">
            Advertencia
          </button>
        </div>
      </section>

      @if (lastResult !== null) {
        <div class="p-4 rounded-lg border _shk-border _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] text-sm">
          Resultado: <strong class="_shk-text-primary">{{ lastResult ? 'Aceptado' : 'Cancelado' }}</strong>
        </div>
      }
    </div>
  `,
})
export class ConfirmDialogPage {
  private confirmSrv = inject(ConfirmDialogService);
  lastResult: boolean | null = null;

  async confirm(type: 'danger' | 'info' | 'warning') {
    const titles: Record<string, string> = {
      danger: 'Eliminar registro',
      info: 'Información',
      warning: 'Advertencia',
    };
    const msgs: Record<string, string> = {
      danger: '¿Estás seguro de eliminar este registro? Esta acción no se puede deshacer.',
      info: '¿Quieres continuar con esta acción?',
      warning: 'Revisa los datos antes de continuar.',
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
      code: `import { ConfirmDialogService } from 'shirkasoft-ui-components';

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