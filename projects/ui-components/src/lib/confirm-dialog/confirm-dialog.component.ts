import { Component, input, signal, output, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideDynamicIcon, LucideInfo, LucideTriangleAlert, LucideX, LucideTrash2, LucideLoader } from '@lucide/angular';

const icons: Record<string, any> = {
  info: LucideInfo,
  'triangle-alert': LucideTriangleAlert,
  x: LucideX,
  'trash-2': LucideTrash2,
  loader: LucideLoader,
};

@Component({
  selector: 'shk-confirm-dialog',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  templateUrl: './confirm-dialog.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialogComponent implements OnDestroy {
  protected getIcon = (name: string) => icons[name] ?? LucideTriangleAlert;

  title = input<string>('Confirmar acción');
  message = input<string>('¿Está seguro de realizar esta acción?');
  confirmLabel = input<string>('Confirmar');
  cancelLabel = input<string>('Cancelar');
  loadingText = input<string>('Procesando…');
  type = input<'danger' | 'info' | 'warning'>('danger');
  loading = input<boolean>(false);
  showCancel = input<boolean>(true);

  visible = signal<boolean>(false);
  private resolveRef = signal<((value: boolean) => void) | null>(null);

  closed = output<void>();

  show(): Promise<boolean> {
    this.visible.set(true);
    return new Promise((resolve) => {
      this.resolveRef.set(resolve);
    });
  }

  onConfirm() {
    this.visible.set(false);
    const resolve = this.resolveRef();
    if (resolve) {
      resolve(true);
      this.resolveRef.set(null);
    }
    this.closed.emit();
  }

  onCancel() {
    this.visible.set(false);
    const resolve = this.resolveRef();
    if (resolve) {
      resolve(false);
      this.resolveRef.set(null);
    }
    this.closed.emit();
  }

  ngOnDestroy() {
    this.resolveRef.set(null);
  }
}
