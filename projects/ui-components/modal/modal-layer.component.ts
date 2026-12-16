import {
  Component,
  viewChild,
  ViewContainerRef,
  ComponentRef,
  inject,
  effect,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  signal,
  DestroyRef,
  computed,
  input,
  untracked,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  ShkIconDirective,
  LucideX,
} from 'shirkasoft-ui-components/icons';
import { Subscription } from 'rxjs';
import { TranslocoService } from '@jsverse/transloco';
import { ModalService, ModalConfig } from './modal.service';
import { NotificationService } from 'shirkasoft-ui-components/notification';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';
import { ShkLabels } from 'shirkasoft-ui-components/config';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Minimal structural view of a reactive-form control.
 *
 * The modal only needs to walk errors and mark controls as touched, so it
 * checks the shape instead of importing `@angular/forms` at runtime. This
 * keeps the whole forms package out of apps that use the modal without forms.
 */
interface FormControlLike {
  errors: Record<string, unknown> | null;
  controls?: Record<string, FormControlLike> | FormControlLike[];
  markAsTouched(): void;
  updateValueAndValidity(options?: {
    onlySelf?: boolean;
    emitEvent?: boolean;
  }): void;
  getRawValue?(): unknown;
}

/**
 * Minimal structural view of an Angular Signal Forms `FieldState`
 * (what calling a `FieldTree` such as `form(model)` returns).
 */
interface SignalFieldStateLike {
  value(): unknown;
  errorSummary(): ReadonlyArray<{ kind: string }>;
  markAsTouched(): void;
}

/** A form the modal knows how to validate. */
type ModalForm = FormControlLike | SignalFieldStateLike;

/**
 * One modal of the stack: renders its dynamically loaded component, tracks
 * its form validity and submit outputs, and closes its own entry of the
 * shared ModalService. Rendered by `<shk-modal>`, one per open modal.
 */
@Component({
  selector: 'shk-modal-layer',
  imports: [CommonModule, ShkIconDirective],
  templateUrl: './modal-layer.component.html',
  styles: [
    `
      /* Own enter animation (the animate-in/zoom-in utilities used before
         need a Tailwind plugin that isn't part of the library). */
      .shk-dialog-backdrop {
        animation: shk-dialog-fade 0.15s ease-out;
      }
      /* A modal over another one: lighter backdrop, without blurring twice. */
      .shk-dialog-backdrop.shk-dialog-backdrop-nested {
        background-color: rgba(0, 0, 0, 0.2);
        backdrop-filter: none;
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
      .shk-modal-header {
        padding-top: 1.25rem;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'onEscape($event)' },
})
export class ModalLayerComponent {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideX);

  private notificationSrv = inject(NotificationService);
  private destroyRef = inject(DestroyRef);
  private modalSrv = inject(ModalService);
  private transloco = inject(TranslocoService);
  private labels = inject(ShkLabels);
  private cdr = inject(ChangeDetectorRef);

  /** Modal of the stack this layer renders. */
  config = input.required<ModalConfig>();
  /** Position in the stack (0 = bottom). Nested backdrops are lighter. */
  level = input<number>(0);
  /** Whether this is the top-most modal; the ones below are inert. */
  top = input<boolean>(true);

  /** Reference where the dynamic content is rendered. */
  container = viewChild('dynamicContent', { read: ViewContainerRef });

  /** Configuration of this modal. */
  currentConfig = signal<ModalConfig | null>(null);
  /** Modal title. */
  title = signal('');
  /** Whether the modal is visible. */
  visible = signal(false);
  /** Generic loading flag for the footer actions. */
  loading = signal(false);
  /** Whether the accept action is being processed. */
  isProcessing = signal(false);
  /** Whether the modal is currently expanded to fullscreen. */
  isExpanded = signal(false);
  /** True when the dynamic component reports a valid form. */
  isFormValid = signal(false);

  /** Reference to the dynamically created component. */
  componentRef: ComponentRef<any> | null = null;
  /** Subscriptions to the dynamic component outputs. */
  private subscriptions: Subscription[] = [];

  /** Width of the modal (fullscreen when expanded). */
  computedModalWidth = computed(() => {
    return this.isExpanded() ? '100vw' : (this.currentConfig()?.width ?? '560px');
  });

  /** Whether the footer buttons should be rendered. */
  modalButtonsVisible = computed(() => this.currentConfig()?.showButtons ?? true);
  /** Whether the expand/fullscreen button is shown. */
  showExpandButton = computed(() => this.currentConfig()?.showExpandButton ?? false);
  /** Resolved cancel button label (config → `modal.cancel` → English). */
  cancelLabel = computed(
    () => this.currentConfig()?.cancelLabel || this.labels.get('ui.modal.cancel', 'Cancel'),
  );
  /** Resolved accept button label (config → `modal.accept` → English). */
  acceptLabel = computed(
    () => this.currentConfig()?.acceptLabel || this.labels.get('ui.modal.accept', 'Accept'),
  );

  constructor() {
    effect(() => {
      const config = this.config();
      untracked(() => {
        this.currentConfig.set(config);
        this.title.set(config.title);
        this.isExpanded.set(false);
        this.visible.set(true);
        this.isProcessing.set(false);
        this.loading.set(false);
        this.cdr.markForCheck();
        setTimeout(() => this.loadComponent(config));
      });
    });

    this.destroyRef.onDestroy(() => this.cleanup());
  }

  /** Updates visibility when the backdrop/close controls change. */
  onVisibleChange(show: boolean) {
    this.visible.set(show);
    if (!show) {
      this.closeModal();
    }
    this.cdr.markForCheck();
  }

  /** Creates the dynamic component and wires its form/submit outputs. */
  private loadComponent(config: ModalConfig) {
    const containerRef = this.container();
    if (!containerRef) return;

    this.cleanup();
    containerRef.clear();

    this.componentRef = containerRef.createComponent(config.component);

    if (config.data) {
      Object.entries(config.data).forEach(([key, value]) => {
        this.componentRef?.setInput(key, value);
      });
    }

    const instance = this.componentRef.instance;

    this.subscribeToOutput(instance.formValid, (valid: boolean) => {
      this.isFormValid.set(valid);
      this.cdr.markForCheck();
    });
    this.subscribeToOutput(instance.submitSuccess, (payload: any) =>
      this.handleSubmit(true, payload),
    );
    this.subscribeToOutput(instance.submitError, () =>
      this.handleSubmit(false),
    );

    this.componentRef.changeDetectorRef.markForCheck();
    this.cdr.markForCheck();
  }

  /** Subscribes to a dynamic component output if it exists. */
  private subscribeToOutput(output: any, callback: (value: any) => void) {
    if (output?.subscribe) {
      this.subscriptions.push(output.subscribe(callback));
    }
  }

  /** Finalizes the submit flow, accepting the modal on success. */
  private handleSubmit(success: boolean, payload?: any) {
    this.isProcessing.set(false);
    this.loading.set(false);
    this.cdr.markForCheck();
    if (success) {
      // Hand the payload to `onAccept` (only when the modal config defines it).
      const onAccept = this.currentConfig()?.onAccept;
      if (onAccept) {
        untracked(() => onAccept(payload !== undefined ? payload : this.getFormValue()));
      }
      untracked(() => this.modalSrv.closeModal(this.config()));
    }
  }

  /** Raw value of the dynamic component's form, or undefined when it has none. */
  private getFormValue(): any {
    const instance = this.componentRef?.instance;
    const form = instance ? this.getForm(instance) : null;
    if (!form) return undefined;
    return this.isSignalField(form) ? form.value() : form.getRawValue?.();
  }

  /**
   * Escape closes the top-most modal only, like the backdrop click and the
   * cancel button. While the accept action runs it does nothing, so a save
   * in flight is not dropped half way.
   */
  onEscape(event: Event) {
    if (!this.top() || !this.visible() || this.isProcessing() || event.defaultPrevented) return;
    event.preventDefault();
    this.closeModal();
  }

  /** Closes the modal, calling the dynamic component's `handleCancel` if any. */
  closeModal() {
    if (this.componentRef?.instance?.handleCancel) {
      this.componentRef.instance.handleCancel();
    }
    this.doClose();
  }

  /** Performs the actual close sequence and cleanup. */
  doClose() {
    this.visible.set(false);
    this.isProcessing.set(false);
    this.loading.set(false);
    if (this.isExpanded()) {
      this.isExpanded.set(false);
    }
    this.cdr.markForCheck();
    setTimeout(() => {
      this.cleanup();
      this.modalSrv.closeModal(this.config());
    }, 100);
  }

  /** Toggles between normal width and fullscreen. */
  toggleExpand() {
    this.isExpanded.update((v) => !v);
    this.cdr.markForCheck();
  }

  /** Validates the dynamic component form and triggers its `onSubmit`. */
  onAccept() {
    if (!this.componentRef || !this.isDynamicComponent(this.componentRef.instance)) return;

    if (this.isProcessing()) return;

    const instance = this.componentRef.instance;
    const form = this.getForm(instance);

    if (form) {
      // Signal Forms: markAsTouched() already cascades to every descendant.
      if (this.isSignalField(form)) form.markAsTouched();
      else this.markAllAsTouched(form);
      this.componentRef.changeDetectorRef.markForCheck();
      this.cdr.markForCheck();

      const invalid = this.isSignalField(form)
        ? form.errorSummary().some((error) => error.kind !== 'warning')
        : this.hasRealErrors(form);
      if (invalid) {
        this.notificationSrv.addNotification(
          this.transloco.translate('modal.formInvalid'),
          'warning',
        );
        return;
      }
    }

    this.isProcessing.set(true);
    this.loading.set(true);
    this.cdr.markForCheck();
    instance.onSubmit();
  }

  /**
   * Resolves the dynamic component's form: a reactive form (property or getter
   * function) or a Signal Forms `FieldTree`, which is itself a function that
   * returns its `FieldState`.
   */
  private getForm(instance: any): ModalForm | null {
    if (!instance['form']) return null;
    return typeof instance['form'] === 'function'
      ? instance['form']()
      : instance['form'];
  }

  /** True when the form is a Signal Forms `FieldState`, not a reactive control. */
  private isSignalField(form: ModalForm): form is SignalFieldStateLike {
    return typeof (form as SignalFieldStateLike).errorSummary === 'function';
  }

  /** Recursively checks for real validation errors (ignoring 'warning'). */
  private hasRealErrors(control: FormControlLike): boolean {
    const errors = control.errors;
    if (errors && Object.keys(errors).some((key) => key !== 'warning')) {
      return true;
    }

    // A leaf control has no `controls`; groups and arrays do.
    return this.childControls(control).some((child) =>
      this.hasRealErrors(child),
    );
  }

  /** Marks a form (and all its descendants) as touched. */
  private markAllAsTouched(control: FormControlLike): void {
    control.markAsTouched();
    control.updateValueAndValidity({ onlySelf: true, emitEvent: true });

    this.childControls(control).forEach((child) =>
      this.markAllAsTouched(child),
    );
  }

  /** Normalizes `controls` (record for groups, array for form arrays). */
  private childControls(control: FormControlLike): FormControlLike[] {
    if (!control.controls) return [];
    return Array.isArray(control.controls)
      ? control.controls
      : Object.values(control.controls);
  }

  /**
   * True when the component exposes `onSubmit`. The `form` is optional:
   * without it, validation is skipped and `onSubmit` runs directly.
   */
  private isDynamicComponent(instance: any): boolean {
    return typeof instance?.onSubmit === 'function';
  }

  /** Unsubscribes outputs and destroys the dynamic component. */
  private cleanup() {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];

    if (this.componentRef) {
      this.componentRef.destroy();
      this.componentRef = null;
    }
  }
}
