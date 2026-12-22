import {
  Injectable,
  ComponentRef,
  ApplicationRef,
  createComponent,
  EnvironmentInjector,
  DestroyRef,
  inject,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router } from '@angular/router';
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
    // Cancel the open dialog on navigation and on service destruction.
    inject(Router)
      .events.pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((event) => {
        if (event instanceof NavigationStart) this.close();
      });
    this.destroyRef.onDestroy(() => this.close());
  }

  /**
   * Opens a confirmation dialog with the given configuration and returns a
   * promise resolving with the user's choice.
   */
  async confirm(config: ConfirmConfig): Promise<boolean> {
    this.close();

    const ref = createComponent(ConfirmDialogComponent, {
      environmentInjector: this.injector,
    });
    this.dialogRef = ref;

    // Only the values the caller set are forwarded: the dialog resolves the
    // rest from its own translation keys, with an English fallback.
    if (config.title !== undefined) ref.setInput('title', config.title);
    ref.setInput('message', config.message);
    if (config.confirmLabel !== undefined) ref.setInput('confirmLabel', config.confirmLabel);
    if (config.cancelLabel !== undefined) ref.setInput('cancelLabel', config.cancelLabel);
    if (config.loadingText !== undefined) ref.setInput('loadingText', config.loadingText);
    ref.setInput('type', config.type ?? 'danger');
    ref.setInput('showCancel', config.showCancel ?? true);
    ref.setInput('loading', config.loading ?? false);

    document.body.appendChild(ref.location.nativeElement);
    this.appRef.attachView(ref.hostView);
    try {
      return await ref.instance.show();
    } finally {
      // `close()` may have removed it already, even with another one open.
      if (this.dialogRef === ref) this.cleanupDialog();
    }
  }

  /** Cancels the open dialog, if any: its promise resolves with `false`. */
  close(): void {
    this.dialogRef?.instance.onCancel();
    this.cleanupDialog();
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