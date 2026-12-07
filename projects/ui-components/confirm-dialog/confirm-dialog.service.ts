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

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Options for opening a confirmation dialog. */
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

/**
 * Programmatically opens the confirmation dialog and resolves a Promise
 * with the user's decision (true = confirm, false = cancel).
 */
@Injectable({ providedIn: 'root' })
export class ConfirmDialogService {
  /** Reference to the currently open dialog, if any. */
  private dialogRef: ComponentRef<ConfirmDialogComponent> | null = null;

  private destroyRef  = inject(DestroyRef);
  private appRef      = inject(ApplicationRef);
  private injector    = inject(EnvironmentInjector);

  constructor() {
    this.destroyRef.onDestroy(() => this.cleanupDialog());
  }

  /**
   * Opens a confirmation dialog with the given configuration and returns a
   * promise resolving with the user's choice.
   */
  async confirm(config: ConfirmConfig): Promise<boolean> {
    if (this.dialogRef) this.cleanupDialog();

    this.dialogRef = createComponent(ConfirmDialogComponent, {
      environmentInjector: this.injector,
    });

    // Only the values the caller set are forwarded: the dialog resolves the
    // rest from its own translation keys, with an English fallback.
    if (config.title !== undefined) this.dialogRef.setInput('title', config.title);
    this.dialogRef.setInput('message', config.message);
    if (config.confirmLabel !== undefined) this.dialogRef.setInput('confirmLabel', config.confirmLabel);
    if (config.cancelLabel !== undefined) this.dialogRef.setInput('cancelLabel', config.cancelLabel);
    if (config.loadingText !== undefined) this.dialogRef.setInput('loadingText', config.loadingText);
    this.dialogRef.setInput('type', config.type ?? 'danger');
    this.dialogRef.setInput('showCancel', config.showCancel ?? true);
    this.dialogRef.setInput('loading', config.loading ?? false);

    document.body.appendChild(this.dialogRef.location.nativeElement);
    this.appRef.attachView(this.dialogRef.hostView);
    try {
      return await this.dialogRef.instance.show();
    } finally {
      this.cleanupDialog();
    }
  }

  /** Detaches and destroys the mounted dialog if present. */
  private cleanupDialog(): void {
    if (this.dialogRef) {
      this.appRef.detachView(this.dialogRef.hostView);
      this.dialogRef.destroy();
      this.dialogRef = null;
    }
  }
}