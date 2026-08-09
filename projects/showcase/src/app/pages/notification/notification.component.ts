import { Component, inject } from '@angular/core';
import { NotificationService } from '@shirkasoft/ui-components/notification';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-notification',
  standalone: true,
  imports: [ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Notification</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'notificationPage.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'notificationPage.types' | transloco" [snippets]="usageTypes" layout="inline">
          <button (click)="notify('success')" class="px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-lg hover:bg-green-700 transition-colors">
            Success
          </button>
          <button (click)="notify('error')" class="px-4 py-2 text-sm font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
            Error
          </button>
          <button (click)="notify('info')" class="px-4 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors">
            Info
          </button>
          <button (click)="notify('warning')" class="px-4 py-2 text-sm font-semibold text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-colors">
            Warning
          </button>
        </showcase-example>

        <showcase-example [title]="'notificationPage.withProgress' | transloco" [snippets]="usageProgress" layout="inline">
          <button (click)="notifyWithProgress()" class="px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors">
            {{ 'notificationPage.uploadWithProgress' | transloco }}
          </button>
        </showcase-example>

        <showcase-example [title]="'notificationPage.clear' | transloco" [snippets]="usageClear" layout="inline">
          <button (click)="notificationSrv.clearAll()" class="px-4 py-2 text-sm font-semibold _shk-text-surface-600 _shk-bg-surface-100 rounded-lg hover:[background-color:var(--shk-surface-200)] transition-colors">
            {{ 'notificationPage.clearAll' | transloco }}
          </button>
        </showcase-example>
      </div>
    </div>
  `,
})
export class NotificationPage {
  notificationSrv = inject(NotificationService);
  private transloco = inject(TranslocoService);

  notify(type: 'success' | 'error' | 'info' | 'warning') {
    this.notificationSrv.addNotification(
      this.transloco.translate('notificationPage.notificationOf', { type }),
      type,
    );
  }

  notifyWithProgress() {
    const id = this.notificationSrv.addNotification(
      this.transloco.translate('notificationPage.uploadingFile'),
      'info',
      true,
      0,
    );
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      this.notificationSrv.updateProgress(id, progress);
      if (progress >= 100) clearInterval(interval);
    }, 300);
  }

  usageTypes: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `private notificationSrv = inject(NotificationService);

notify() {
  this.notificationSrv.addNotification('Operación completada', 'success');
}`,
    },
    {
      file: 'app.component.html',
      code: `<!-- El contenedor de notificaciones (en AppComponent) -->
<shk-notification position="center-top" />`,
    },
  ];

  usageProgress: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `// Notificación con barra de progreso
const id = this.notificationSrv.addNotification(
  'Subiendo archivo...',
  'info',
  true,  // mostrar progreso
  0,     // progreso inicial
);
this.notificationSrv.updateProgress(id, 40); // actualizar progreso
this.notificationSrv.removeNotification(id); // cerrar`,
    },
  ];

  usageClear: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `this.notificationSrv.clearAll(); // limpiar todas`,
    },
  ];
}