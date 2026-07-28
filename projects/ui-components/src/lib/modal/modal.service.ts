import { Injectable, Type, signal, computed, inject, DestroyRef } from '@angular/core';
import { Router } from '@angular/router';

export interface ModalConfig {
  title: string;
  component: Type<any>;
  data?: Record<string, any>;
  width?: string;
  showButtons?: boolean;
  showExpandButton?: boolean;
  acceptLabel?: string;
  cancelLabel?: string;
  onClose?: () => void;
}

@Injectable({ providedIn: 'root' })
export class ModalService {
  private stackSignal = signal<ModalConfig[]>([]);
  private closeRequestSignal = signal<number>(0);
  private router = inject(Router);
  private destroyRef = inject(DestroyRef);

  constructor() {
    this.router.events.subscribe(() => {
      this.stackSignal.set([]);
    });
    this.destroyRef.onDestroy(() => this.stackSignal.set([]));
  }

  modalStack = computed(() => this.stackSignal());
  currentModal = computed<ModalConfig | null>(() => {
    const stack = this.stackSignal();
    return stack.length > 0 ? stack[stack.length - 0] : null;
  });
  closeRequest = computed(() => this.closeRequestSignal());

  open(config: ModalConfig) {
    this.stackSignal.update((stack) => [...stack, config]);
  }

  accept() {
    this.close();
  }

  close() {
    const stack = this.stackSignal();
    if (stack.length > 0) {
      stack[stack.length - 1]?.onClose?.();
      this.stackSignal.set(stack.slice(0, -1));
      this.closeRequestSignal.update((v) => v + 1);
    }
  }

  clear() {
    this.stackSignal.set([]);
  }
}
