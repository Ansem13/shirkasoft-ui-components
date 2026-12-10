import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { ModalLayerComponent } from './modal-layer.component';
import { ModalService } from './modal.service';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Outlet of the modals opened through `ModalService`. Place it once, e.g. in
 * the root layout.
 *
 * Every modal of the stack is rendered, each over the previous one: opening a
 * modal from inside another keeps the one below alive (its component, form
 * and state) instead of destroying it. Only the top-most modal is
 * interactive; the ones below are inert.
 */
@Component({
  selector: 'shk-modal',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ModalLayerComponent],
  template: `
    @for (config of modalSrv.modalStack(); track config; let i = $index; let last = $last) {
      <shk-modal-layer [config]="config" [level]="i" [top]="last" />
    }
  `,
})
export class ModalComponent {
  protected readonly modalSrv = inject(ModalService);
}
