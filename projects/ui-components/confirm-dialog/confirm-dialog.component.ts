import { Component, ChangeDetectionStrategy, computed, inject, input, output, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShkIconDirective, LucideTriangleAlert } from 'shirkasoft-ui-components/icons';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';
import { ShkLabels } from 'shirkasoft-ui-components/config';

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
  imports: [CommonModule, ShkIconDirective],
  templateUrl: './confirm-dialog.component.html',
  styles: [
    `
      /* Own enter animation (the animate-in/zoom-in utilities used before
         need a Tailwind plugin that isn't part of the library). */
      .shk-dialog-backdrop {
        animation: shk-dialog-fade 0.15s ease-out;
      }
      .shk-dialog-panel {
        border: 1px solid var(--shk-surface-200);
        box-shadow:
          0 24px 48px -12px rgba(0, 0, 0, 0.25),
          0 8px 16px -8px rgba(0, 0, 0, 0.1);
        animation: shk-dialog-in 0.2s cubic-bezier(0.21, 1.02, 0.73, 1);
      }
      :host-context(.dark) .shk-dialog-panel {
        box-shadow:
          0 24px 48px -12px rgba(0, 0, 0, 0.7),
          0 8px 16px -8px rgba(0, 0, 0, 0.5);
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
