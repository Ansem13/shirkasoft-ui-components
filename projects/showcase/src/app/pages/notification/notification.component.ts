import { Component, inject } from '@angular/core';
import { NotificationService } from '@shirkasoft/ui-components';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-notification',
  standalone: true,
  imports: [ShowcaseUsage],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Notification</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Notificaciones toast con distintos tipos y posiciones.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Tipos</h3>
        <div class="flex flex-wrap gap-3">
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
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Con progreso</h3>
        <button (click)="notifyWithProgress()" class="px-4 py-2 text-sm font-semibold text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors">
          Subida con progreso
        </button>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Limpiar</h3>
        <button (click)="notificationSrv.clearAll()" class="px-4 py-2 text-sm font-semibold _shk-text-surface-600 _shk-bg-surface-100 rounded-lg hover:[background-color:var(--shk-surface-200)] transition-colors">
          Limpiar todas
        </button>
      </section>
    </div>
  `,
})
export class NotificationPage {
  notificationSrv = inject(NotificationService);

  notify(type: 'success' | 'error' | 'info' | 'warning') {
    this.notificationSrv.addNotification(
      `Notificación de tipo ${type}`,
      type,
    );
  }

  notifyWithProgress() {
    const id = this.notificationSrv.addNotification(
      'Subiendo archivo...',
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

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { NotificationComponent, NotificationService } from 'shirkasoft-ui-components';

@Component({
  // ...
  imports: [NotificationComponent],
})
export class AppComponent {
  private notificationSrv = inject(NotificationService);

  notify() {
    this.notificationSrv.addNotification(
      'Operación completada',
      'success',
    );
  }
}`,
    },
    {
      file: 'app.component.html',
      code: `<!-- El contenedor de notificaciones (en AppComponent) -->
<shk-notification position="center-top" />`,
    },
    {
      file: 'uso.component.ts',
      code: `// Notificación con barra de progreso
const id = this.notificationSrv.addNotification(
  'Subiendo archivo...',
  'info',
  true,  // mostrar progreso
  0,     // progreso inicial
);
this.notificationSrv.updateProgress(id, 40); // actualizar progreso
this.notificationSrv.removeNotification(id); // cerrar

this.notificationSrv.clearAll(); // limpiar todas`,
    },
  ];
}