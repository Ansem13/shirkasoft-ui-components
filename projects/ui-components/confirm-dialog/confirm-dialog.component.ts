import { Component, ChangeDetectionStrategy, computed, inject, input, output, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShkIconDirective, LucideTriangleAlert } from 'shirkasoft-ui-components/icons';
import { ShkFocusTrapDirective, getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';
import { ShkLabels } from 'shirkasoft-ui-components/config';

/** Counter for unique title/message ids across confirm dialogs. */
let nextConfirmId = 0;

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
  imports: [CommonModule, ShkIconDirective, ShkFocusTrapDirective],
  templateUrl: './confirm-dialog.component.html',
  styles: [
    `
      /* Own enter animation, in plain CSS. */
      .shk-dialog-backdrop {
        position: fixed;
        inset: 0;
        z-index: 9999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem;
        background-color: rgb(0 0 0 / 0.4);
        backdrop-filter: blur(4px);
        animation: shk-dialog-fade 0.15s ease-out;
      }
      /* Focused by the focus trap only when it has nothing focusable yet. */
      .shk-dialog-panel:focus {
        outline: none;
      }
      .shk-dialog-panel {
        width: 100%;
        max-width: 24rem;
        overflow: hidden;
        border-radius: 1rem;
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        box-shadow:
          0 24px 48px -12px rgba(0, 0, 0, 0.25),
          0 8px 16px -8px rgba(0, 0, 0, 0.1);
        animation: shk-dialog-in 0.2s cubic-bezier(0.21, 1.02, 0.73, 1);
      }
      :host-context(.dark) .shk-dialog-panel {
        background-color: var(--shk-surface-100);
        box-shadow:
          0 24px 48px -12px rgba(0, 0, 0, 0.7),
          0 8px 16px -8px rgba(0, 0, 0, 0.5);
      }
      .shk-confirm-body {
        padding: 1.5rem;
      }
      .shk-confirm-head {
        display: flex;
        align-items: flex-start;
        gap: 1rem;
        margin-bottom: 1rem;
      }
      .shk-confirm-icon {
        width: 3rem;
        height: 3rem;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 9999px;
      }
      .shk-confirm-icon-danger {
        background-color: var(--shk-error-50);
        color: var(--shk-error-600);
      }
      .shk-confirm-icon-info {
        background-color: var(--shk-info-50);
        color: var(--shk-info-600);
      }
      .shk-confirm-icon-warning {
        background-color: var(--shk-warning-50);
        color: var(--shk-warning-600);
      }
      :host-context(.dark) .shk-confirm-icon-danger {
        background-color: color-mix(in srgb, var(--shk-error-800) 30%, transparent);
        color: var(--shk-error-400);
      }
      :host-context(.dark) .shk-confirm-icon-info {
        background-color: color-mix(in srgb, var(--shk-info-800) 30%, transparent);
        color: var(--shk-info-400);
      }
      :host-context(.dark) .shk-confirm-icon-warning {
        background-color: color-mix(in srgb, var(--shk-amber-900) 30%, transparent);
        color: var(--shk-warning-400);
      }
      .shk-confirm-icon-svg {
        width: 1.5rem;
        height: 1.5rem;
      }
      .shk-confirm-title {
        font-size: 1.125rem;
        line-height: 1.75rem;
        font-weight: 700;
        color: var(--shk-surface-800);
      }
      .shk-confirm-message {
        margin-bottom: 1.5rem;
        font-size: 0.875rem;
        line-height: 1.625;
        color: var(--shk-surface-500);
      }
      .shk-confirm-actions {
        display: flex;
        gap: 0.75rem;
      }
      .shk-confirm-btn {
        flex: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 600;
        border-radius: 0.5rem;
        transition:
          background-color 0.15s ease,
          color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .shk-confirm-btn-icon {
        width: 1rem;
        height: 1rem;
      }
      .shk-confirm-btn-cancel {
        color: var(--shk-surface-600);
        background-color: var(--shk-surface-100);
      }
      .shk-confirm-btn-cancel:hover:not(:disabled) {
        background-color: var(--shk-surface-200);
      }
      :host-context(.dark) .shk-confirm-btn-cancel:hover:not(:disabled) {
        background-color: var(--shk-surface-300);
      }
      .shk-confirm-btn:disabled {
        cursor: not-allowed;
      }
      .shk-confirm-btn-confirm {
        color: #fff;
        box-shadow:
          0 4px 6px -1px rgb(0 0 0 / 0.1),
          0 2px 4px -2px rgb(0 0 0 / 0.1);
      }
      .shk-confirm-btn-danger {
        background-color: var(--shk-error-600);
      }
      .shk-confirm-btn-danger:hover:not(:disabled) {
        background-color: var(--shk-error-700);
      }
      .shk-confirm-btn-info {
        background-color: var(--shk-primary-600);
      }
      .shk-confirm-btn-info:hover:not(:disabled) {
        background-color: var(--shk-primary-700);
      }
      .shk-confirm-btn-warning {
        background-color: var(--shk-warning-600);
      }
      .shk-confirm-btn-warning:hover:not(:disabled) {
        background-color: var(--shk-amber-700);
      }
      .shk-confirm-spin {
        animation: shk-confirm-spin 1s linear infinite;
      }
      @keyframes shk-confirm-spin {
        to {
          transform: rotate(360deg);
        }
      }
      @keyframes shk-dialog-fade {
        from {
          opacity: 0;
        }
      }
      @keyframes shk-dialog-in {
        from {
          opacity: 0;
          transform: translateY(8px) scale(0.97);
        }
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ConfirmDialogComponent implements OnDestroy {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideTriangleAlert);

  private readonly labels = inject(ShkLabels);
  /** ids of the title and message, so the dialog is announced with them. */
  private readonly uid = ++nextConfirmId;
  protected readonly titleId = `shk-confirm-title-${this.uid}`;
  protected readonly messageId = `shk-confirm-message-${this.uid}`;

  /** Title shown in the dialog header. Defaults to the translated label. */
  title = input<string | undefined>(undefined);
  /** Message body of the dialog. Defaults to the translated label. */
  message = input<string | undefined>(undefined);
  /** Label of the confirm button. Defaults to the translated label. */
  confirmLabel = input<string | undefined>(undefined);
  /** Label of the cancel button. Defaults to the translated label. */
  cancelLabel = input<string | undefined>(undefined);
  /** Text shown on the confirm button while `loading` is true. */
  loadingText = input<string | undefined>(undefined);
  /** Visual style: 'danger', 'info' or 'warning'. */
  type = input<'danger' | 'info' | 'warning'>('danger');
  /** Shows a spinner and disables the confirm button. */
  loading = input<boolean>(false);
  /** Whether the cancel button is shown. */
  showCancel = input<boolean>(true);

  protected readonly titleText = computed(
    () => this.title() ?? this.labels.get('ui.confirmDialog.title', 'Confirm action'),
  );
  protected readonly messageText = computed(
    () => this.message() ?? this.labels.get('ui.confirmDialog.message', 'Are you sure you want to continue?'),
  );
  protected readonly confirmText = computed(
    () => this.confirmLabel() ?? this.labels.get('ui.confirmDialog.confirm', 'Confirm'),
  );
  protected readonly cancelText = computed(
    () => this.cancelLabel() ?? this.labels.get('ui.confirmDialog.cancel', 'Cancel'),
  );
  protected readonly loadingLabel = computed(
    () => this.loadingText() ?? this.labels.get('ui.confirmDialog.loading', 'Processing…'),
  );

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
