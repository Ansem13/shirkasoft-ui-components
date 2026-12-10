import { Injectable, Type, signal, computed, inject, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Options for opening a modal through the service. */
export interface ModalConfig {
  /** Title shown in the modal header. */
  title: string;
  /** Component rendered inside the modal body. */
  component: Type<any>;
  /** Data passed to the modal component via inputs. */
  data?: Record<string, any>;
  /** Modal width (CSS value). */
  width?: string;
  /** Whether the accept/cancel buttons are shown. */
  showButtons?: boolean;
  /** Whether the expand (fullscreen) button is shown. */
  showExpandButton?: boolean;
  /** Label of the accept button. */
  acceptLabel?: string;
  /** Label of the cancel button. */
  cancelLabel?: string;
  /** Optional callback invoked when the modal closes. */
  onClose?: () => void;
  /**
   * Optional callback invoked when the modal is accepted, with the payload of
   * the dynamic component: the value emitted by its `submitSuccess` output or,
   * when it emits nothing, the raw value of its `form`. Omit it to keep the
   * previous behaviour.
   */
  onAccept?: (payload: any) => void;
}

/**
 * Global modal manager. Opens modals on a stack, exposing reactive access to
 * the current modal and the top-most opened config.
 */
@Injectable({ providedIn: 'root' })
export class ModalService {
  /** Stack of open modals (top-most renders on top). */
  private stackSignal = signal<ModalConfig[]>([]);
  /** Counter emitted on each close, used to trigger close animations. */
  private closeRequestSignal = signal<number>(0);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  constructor() {
    // Close all modals on navigation and on service destruction.
    this.router.events.subscribe(() => {
      this.stackSignal.set([]);
    });
    this.destroyRef.onDestroy(() => this.stackSignal.set([]));
  }

  /** Reactive list of open modals. */
  modalStack = computed(() => this.stackSignal());
  /** Top-most modal on the stack, or null. */
  currentModal = computed<ModalConfig | null>(() => {
    const stack = this.stackSignal();
    return stack.length > 0 ? stack[stack.length - 1] : null;
  });
  /** Reactive close-request counter. */
  closeRequest = computed(() => this.closeRequestSignal());

  /** Opens a new modal on top of the stack. */
  open(config: ModalConfig) {
    this.stackSignal.update((stack) => [...stack, config]);
  }

  /** Alias of `close()` used by the accept button. */
  accept() {
    this.close();
  }

  /** Closes the top-most modal, invoking its onClose callback. */
  close() {
    const stack = this.stackSignal();
    if (stack.length > 0) {
      stack[stack.length - 1]?.onClose?.();
      this.stackSignal.set(stack.slice(0, -1));
      this.closeRequestSignal.update((v) => v + 1);
    }
  }

  /**
   * Closes one specific modal of the stack (not necessarily the top-most),
   * invoking its onClose callback. Used by each modal layer so that a modal
   * below never closes the one opened on top of it.
   */
  closeModal(config: ModalConfig) {
    const stack = this.stackSignal();
    if (!stack.includes(config)) return;
    config.onClose?.();
    this.stackSignal.set(stack.filter((c) => c !== config));
    this.closeRequestSignal.update((v) => v + 1);
  }

  /** Closes all open modals at once. */
  clear() {
    this.stackSignal.set([]);
  }
}