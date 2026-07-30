import { Component, inject } from '@angular/core';
import { ModalService } from '@shirkasoft/ui-components';
import { ComponentFixture } from './fixture.component';

@Component({
  selector: 'showcase-modal',
  standalone: true,
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Modal</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Modal dinámico que carga componentes embebidos con formularios.</p>
      </div>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Ejemplos</h3>
        <div class="flex flex-wrap gap-3">
          <button (click)="openSimple()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            Modal Simple
          </button>
          <button (click)="openWithForm()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            Modal con Formulario
          </button>
          <button (click)="openExpanded()" class="px-4 py-2 text-sm font-semibold _shk-text-white _shk-bg-primary rounded-lg hover:[background-color:var(--shk-primary-700)] transition-colors">
            Modal Expandible
          </button>
        </div>
      </section>
    </div>
  `,
})
export class ModalPage {
  private modalSrv = inject(ModalService);

  openSimple() {
    this.modalSrv.open({
      title: 'Modal Simple',
      component: ComponentFixture,
      data: { message: 'Este es un modal simple sin formulario.', hasForm: false },
      showButtons: false,
    });
  }

  openWithForm() {
    this.modalSrv.open({
      title: 'Crear Usuario',
      component: ComponentFixture,
      data: { message: 'Complete el formulario:', hasForm: true },
      width: '500px',
    });
  }

  openExpanded() {
    this.modalSrv.open({
      title: 'Modal Expandible',
      component: ComponentFixture,
      data: { message: 'Usa el botón de expandir para ver a pantalla completa.', hasForm: true },
      showExpandButton: true,
      width: '480px',
    });
  }
}