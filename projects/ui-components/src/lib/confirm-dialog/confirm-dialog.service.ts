import {
  Injectable,
  ComponentRef,
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  DestroyRef,
  inject,
} from '@angular/core';
import { ConfirmDialogComponent } from './confirm-dialog.component';

export interface ConfirmConfig {
  title?: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  loadingText?: string;
  type?: 'danger' | 'info' | 'warning';
  showCancel?: boolean;
  loading?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  private dialogRef: ComponentRef<ConfirmDialogComponent> | null = null;

  private destroyRef  = inject(DestroyRef);
  private appRef      = inject(ApplicationRef);
  private injector    = inject(EnvironmentInjector);

  constructor() {
    this.destroyRef.onDestroy(() => this.cleanupDialog());
  }

  async confirm(config: ConfirmConfig): Promise<boolean> {
    if (this.dialogRef) this.cleanupDialog();

    this.dialogRef = createComponent(ConfirmDialogComponent, {
      environmentInjector: this.injector,
    });

    this.dialogRef.setInput('title',        config.title        ?? 'Confirmar acción');
    this.dialogRef.setInput('message',      config.message);
    this.dialogRef.setInput('confirmLabel', config.confirmLabel ?? 'Confirmar');
    this.dialogRef.setInput('cancelLabel',  config.cancelLabel  ?? 'Cancelar');
    this.dialogRef.setInput('loadingText',  config.loadingText  ?? 'Procesando…');
    this.dialogRef.setInput('type',         config.type         ?? 'danger');
    this.dialogRef.setInput('showCancel',   config.showCancel   ?? true);
    this.dialogRef.setInput('loading',      config.loading      ?? false);

    document.body.appendChild(this.dialogRef.location.nativeElement);
    this.appRef.attachView(this.dialogRef.hostView);
    try {
      return await this.dialogRef.instance.show();
    } finally {
      this.cleanupDialog();
    }
  }

  private cleanupDialog(): void {
    if (this.dialogRef) {
      this.appRef.detachView(this.dialogRef.hostView);
      this.dialogRef.destroy();
      this.dialogRef = null;
    }
  }
}
