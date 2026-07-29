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
  untracked,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  LucideDynamicIcon,
  LucideX,
  LucideCheck,
  LucideMaximize2,
  LucideMinimize2,
  LucideLoaderCircle,
} from '@lucide/angular';
import { Subscription } from 'rxjs';
import { FormControl, FormGroup } from '@angular/forms';
import { TranslocoService } from '@jsverse/transloco';
import { ModalService, ModalConfig } from './modal.service';
import { NotificationService } from '../notification/notification.service';

const icons: Record<string, any> = {
  x: LucideX,
  check: LucideCheck,
  'maximize-2': LucideMaximize2,
  'minimize-2': LucideMinimize2,
  'loader-circle': LucideLoaderCircle,
};

@Component({
  selector: 'shk-modal',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  templateUrl: './modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalComponent {
  protected getIcon = (name: string) => icons[name] ?? LucideX;

  private notificationSrv = inject(NotificationService);
  private destroyRef = inject(DestroyRef);
  private modalSrv = inject(ModalService);
  private transloco = inject(TranslocoService);
  private cdr = inject(ChangeDetectorRef);

  container = viewChild('dynamicContent', { read: ViewContainerRef });

  currentConfig = signal<ModalConfig | null>(null);
  title = signal('');
  visible = signal(false);
  loading = signal(false);
  isProcessing = signal(false);
  isExpanded = signal(false);
  isFormValid = signal(false);

  componentRef: ComponentRef<any> | null = null;
  private subscriptions: Subscription[] = [];

  computedModalWidth = computed(() => {
    return this.isExpanded() ? '100vw' : (this.currentConfig()?.width ?? '560px');
  });

  modalButtonsVisible = computed(() => this.currentConfig()?.showButtons ?? true);
  showExpandButton = computed(() => this.currentConfig()?.showExpandButton ?? false);
  cancelLabel = computed(() => this.currentConfig()?.cancelLabel || 'Cancelar');
  acceptLabel = computed(() => this.currentConfig()?.acceptLabel || 'Aceptar');

  constructor() {
    effect(() => {
      const config = this.modalSrv.currentModal();
      if (config) {
        this.currentConfig.set(config);
        this.title.set(config.title);
        this.isExpanded.set(false);
        this.visible.set(true);
        this.isProcessing.set(false);
        this.loading.set(false);
        this.cdr.markForCheck();
        setTimeout(() => {
          untracked(() => this.loadComponent(config));
        });
      } else {
        this.visible.set(false);
        this.currentConfig.set(null);
        this.cdr.markForCheck();
      }
    });

    this.destroyRef.onDestroy(() => this.cleanup());
  }

  onVisibleChange(show: boolean) {
    this.visible.set(show);
    if (!show) {
      this.closeModal();
    }
    this.cdr.markForCheck();
  }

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
    this.subscribeToOutput(instance.submitSuccess, () =>
      this.handleSubmit(true),
    );
    this.subscribeToOutput(instance.submitError, () =>
      this.handleSubmit(false),
    );

    this.componentRef.changeDetectorRef.markForCheck();
    this.cdr.markForCheck();
  }

  private subscribeToOutput(output: any, callback: (value: any) => void) {
    if (output?.subscribe) {
      this.subscriptions.push(output.subscribe(callback));
    }
  }

  private handleSubmit(success: boolean) {
    this.isProcessing.set(false);
    this.loading.set(false);
    this.cdr.markForCheck();
    if (success) {
      untracked(() => this.modalSrv.accept());
    }
  }

  closeModal() {
    if (this.componentRef?.instance?.handleCancel) {
      this.componentRef.instance.handleCancel();
    }
    this.doClose();
  }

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
      this.modalSrv.close();
    }, 100);
  }

  toggleExpand() {
    this.isExpanded.update((v) => !v);
    this.cdr.markForCheck();
  }

  onAccept() {
    if (!this.componentRef || !this.isDynamicComponent(this.componentRef.instance)) return;

    if (this.isProcessing()) return;

    const instance = this.componentRef.instance;
    const form = this.getForm(instance);

    if (form) {
      this.markAllAsTouched(form);
      this.componentRef.changeDetectorRef.markForCheck();
      this.cdr.markForCheck();

      if (this.hasRealErrors(form)) {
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

  private getForm(instance: any): FormGroup | null {
    if (!instance['form']) return null;
    return typeof instance['form'] === 'function'
      ? instance['form']()
      : instance['form'];
  }

  private hasRealErrors(control: FormGroup | FormControl): boolean {
    if (control instanceof FormControl) {
      const errors = control.errors;
      return errors
        ? Object.keys(errors).some((key) => key !== 'warning')
        : false;
    }

    const groupErrors = control.errors;
    if (
      groupErrors &&
      Object.keys(groupErrors).some((key) => key !== 'warning')
    ) {
      return true;
    }

    return Object.values(control.controls).some((child) =>
      this.hasRealErrors(child as any),
    );
  }

  private markAllAsTouched(control: FormGroup | FormControl): void {
    control.markAsTouched();
    control.updateValueAndValidity({ onlySelf: true, emitEvent: true });

    if (control instanceof FormGroup) {
      Object.values(control.controls).forEach((child) =>
        this.markAllAsTouched(child as any),
      );
    }
  }

  private isDynamicComponent(instance: any): boolean {
    return typeof instance?.onSubmit === 'function' && instance?.form !== undefined;
  }

  private cleanup() {
    this.subscriptions.forEach((sub) => sub.unsubscribe());
    this.subscriptions = [];

    if (this.componentRef) {
      this.componentRef.destroy();
      this.componentRef = null;
    }
  }
}
