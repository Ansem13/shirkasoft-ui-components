import { Component, ChangeDetectionStrategy, input, output, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideDynamicIcon, LucideTriangleAlert } from '@lucide/angular';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Confirmation dialog opened via `show()` which resolves a Promise<boolean>
 * with the user's choice.
 */
@Component({
  selector: 'shk-confirm-dialog',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  templateUrl: './confirm-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialogComponent implements OnDestroy {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideTriangleAlert);

  /** Title shown in the dialog header. */
  title = input<string>('Confirmar acción');
  /** Message body of the dialog. */
  message = input<string>('¿Está seguro de realizar esta acción?');
  /** Label of the confirm button. */
  confirmLabel = input<string>('Confirmar');
  /** Label of the cancel button. */
  cancelLabel = input<string>('Cancelar');
  /** Text shown on the confirm button while `loading` is true. */
  loadingText = input<string>('Procesando…');
  /** Visual style: 'danger', 'info' or 'warning'. */
  type = input<'danger' | 'info' | 'warning'>('danger');
  /** Shows a spinner and disables the confirm button. */
  loading = input<boolean>(false);
  /** Whether the cancel button is shown. */
  showCancel = input<boolean>(true);

  /** Controls dialog visibility. */
  visible = signal<boolean>(false);
  /** Resolver of the currently pending confirmation promise. */
  private resolveRef = signal<((value: boolean) => void) | null>(null);

  /** Emitted whenever the dialog is closed (confirm or cancel). */
  closed = output<void>();

  /** Opens the dialog and returns a promise resolving with the user choice. */
  show(): Promise<boolean> {
    this.visible.set(true);
    return new Promise((resolve) => {
      this.resolveRef.set(resolve);
    });
  }

  /** Resolves with `true` when the user confirms. */
  onConfirm() {
    this.visible.set(false);
    const resolve = this.resolveRef();
    if (resolve) {
      resolve(true);
      this.resolveRef.set(null);
    }
    this.closed.emit();
  }

  /** Resolves with `false` when the user cancels. */
  onCancel() {
    this.visible.set(false);
    const resolve = this.resolveRef();
    if (resolve) {
      resolve(false);
      this.resolveRef.set(null);
    }
    this.closed.emit();
  }

  /** Clears the pending resolver on destroy. */
  ngOnDestroy() {
    this.resolveRef.set(null);
  }
}
