import {
  Component,
  Directive,
  TemplateRef,
  ChangeDetectionStrategy,
  computed,
  contentChildren,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective, LucideChevronRight } from 'shirkasoft-ui-components/icons';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';

/** A step of the wizard shown in the stepper. */
export interface WizardStep {
  id: string | number;
  label: string;
  /** Optional icon (name or `IconNode` data) rendered inside the step circle. */
  icon?: string;
  /** Overrides the primary footer button label for this step. */
  primaryLabel?: string;
  /** Overrides the primary footer button icon for this step. */
  primaryIcon?: string;
}

/** Declares a step's content template: <ng-template shkWizardStepContent="stepId">…</ng-template>. */
@Directive({
  selector: 'ng-template[shkWizardStepContent]',
})
export class ShkWizardStepContent {
  stepId = input.required<string | number>({ alias: 'shkWizardStepContent' });
  constructor(public templateRef: TemplateRef<unknown>) {}
}

let wizardCounter = 0;

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Multi-step wizard with a progress stepper, header, footer actions and
 * content templates declared with `shkWizardStepContent`.
 */
@Component({
  selector: 'shk-wizard',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ShkIconDirective],
  templateUrl: './wizard.component.html',
  styles: [
    `
      :host {
        display: block;
      }
      .shk-wizard {
        min-height: 100%;
        background-color: transparent;
      }
      .shk-wizard-header {
        position: sticky;
        top: 0;
        z-index: 20;
        background-color: #fff;
        border-bottom: 1px solid var(--shk-surface-200);
        box-shadow: 0 1px 2px 0 rgb(0 0 0 / 0.05);
      }
      :host-context(.dark) .shk-wizard-header {
        background-color: var(--shk-surface-50);
      }
      .shk-wizard-container {
        width: 100%;
        padding-left: 1rem;
        padding-right: 1rem;
      }
      @media (min-width: 640px) {
        .shk-wizard-container {
          padding-left: 1.5rem;
          padding-right: 1.5rem;
        }
      }
      @media (min-width: 1024px) {
        .shk-wizard-container {
          padding-left: 2rem;
          padding-right: 2rem;
        }
      }
      .shk-wizard-container-header {
        padding-top: 1rem;
        padding-bottom: 1rem;
      }
      .shk-wizard-container-content {
        padding-top: 1.5rem;
        padding-bottom: 7rem;
      }
      .shk-wizard-container-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.75rem;
        padding-top: 1rem;
        padding-bottom: 1rem;
      }
      .shk-wizard-head-row {
        display: flex;
        align-items: center;
        gap: 1rem;
        margin-bottom: 1rem;
      }
      .shk-wizard-title-wrap {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 0.625rem;
      }
      .shk-wizard-head-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 0.5rem;
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-700);
      }
      :host-context(.dark) .shk-wizard-head-icon {
        background-color: color-mix(in srgb, var(--shk-primary-900) 30%, transparent);
      }
      .shk-wizard-head-icon svg {
        width: 1rem;
        height: 1rem;
      }
      .shk-wizard-heading {
        min-width: 0;
      }
      .shk-wizard-title {
        font-size: 1.25rem;
        line-height: 1.75rem;
        font-weight: 700;
        color: var(--shk-surface-800);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-wizard-subtitle {
        margin-top: 0.125rem;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-surface-500);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-wizard-stepper {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        width: 100%;
        max-width: 48rem;
        margin-left: auto;
        margin-right: auto;
      }
      .shk-wizard-step {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        flex-shrink: 0;
      }
      .shk-wizard-dot-active {
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        color: #fff;
      }
      .shk-wizard-dot-pending {
        background-color: var(--shk-surface-200);
        color: var(--shk-surface-500);
      }
      .shk-wizard-dot-clickable {
        cursor: pointer;
      }
      .shk-wizard-stepper-dot:not(.shk-wizard-dot-clickable) {
        cursor: default;
      }
      .shk-wizard-step-label {
        display: none;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 600;
        color: var(--shk-surface-500);
        white-space: nowrap;
        transition: color 0.15s ease;
      }
      @media (min-width: 640px) {
        .shk-wizard-step-label {
          display: inline;
        }
      }
      .shk-wizard-step-label-active {
        color: var(--shk-surface-800);
      }
      .shk-wizard-connector {
        flex: 1;
        height: 0.125rem;
        position: relative;
        overflow: hidden;
        border-radius: 9999px;
        background-color: var(--shk-surface-200);
      }
      .shk-wizard-connector-fill {
        position: absolute;
        top: 0;
        bottom: 0;
        left: 0;
        width: 0;
        background-color: var(--shk-primary-600);
        transition: all 0.3s ease;
      }
      .shk-wizard-connector-fill-full {
        width: 100%;
      }
      .shk-wizard-empty {
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-500);
      }
      .shk-wizard-footer {
        position: sticky;
        bottom: 0;
        z-index: 20;
        margin-top: 2rem;
        background-color: #fff;
        border-top: 1px solid var(--shk-surface-200);
        box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.04);
      }
      :host-context(.dark) .shk-wizard-footer {
        background-color: var(--shk-surface-50);
      }
      .shk-wizard-step-counter {
        margin-right: auto;
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-500);
      }
      .shk-wizard-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        border-radius: 9999px;
        color: var(--shk-surface-600);
        transition: background-color 0.15s ease-in-out, color 0.15s ease-in-out;
      }
      .shk-wizard-icon-btn:hover:not(:disabled) {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-800);
      }
      .shk-wizard-icon-btn:disabled {
        cursor: default;
      }
      .shk-wizard-icon-btn svg {
        width: 1rem !important;
        height: 1rem !important;
      }
      .shk-wizard-stepper-dot {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 2.25rem;
        height: 2.25rem;
        border-radius: 9999px;
        font-size: 0.875rem;
        font-weight: 700;
        flex-shrink: 0;
        transition: background-color 0.15s ease-in-out, color 0.15s ease-in-out;
      }
      .shk-wizard-stepper-dot svg {
        width: 1rem !important;
        height: 1rem !important;
      }
      .shk-wizard-btn-secondary {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--shk-surface-700);
        background-color: transparent;
        border: 1px solid var(--shk-surface-200);
        transition: background-color 0.15s ease-in-out, border-color 0.15s ease-in-out,
          color 0.15s ease-in-out;
      }
      .shk-wizard-btn-secondary:hover:not(:disabled) {
        background-color: var(--shk-surface-100);
        border-color: var(--shk-surface-300);
        color: var(--shk-surface-900);
      }
      .shk-wizard-btn-secondary:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .shk-wizard-btn-secondary svg {
        width: 1rem !important;
        height: 1rem !important;
      }
      .shk-wizard-btn-primary {
        display: inline-flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        font-weight: 500;
        color: #fff;
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        box-shadow: 0 6px 20px -6px color-mix(in srgb, var(--shk-primary-600) 55%, transparent);
        transition: background-color 0.15s ease-in-out, opacity 0.15s ease-in-out;
      }
      .shk-wizard-btn-primary:hover:not(:disabled) {
        background-color: var(--shk-primary-solid-hover, var(--shk-primary-800));
      }
      .shk-wizard-btn-primary:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        box-shadow: none;
      }
      .shk-wizard-btn-primary svg {
        width: 1rem !important;
        height: 1rem !important;
      }
      .shk-wizard-spin {
        animation: shk-wizard-spin 0.8s linear infinite;
      }
      @keyframes shk-wizard-spin {
        to {
          transform: rotate(360deg);
        }
      }
      .shk-wizard-fade {
        animation: shk-wizard-fade 0.25s ease-out;
      }
      @keyframes shk-wizard-fade {
        from {
          opacity: 0;
          transform: translateY(4px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .shk-wizard-head-icon,
      .dark .shk-wizard-head-icon {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class WizardComponent {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideChevronRight);

  private readonly labels = inject(ShkLabels);

  /** Steps definition shown in the stepper and used to resolve step content. */
  steps = input<WizardStep[]>([]);
  /** Active step id. Two-way bindable with [(currentStep)]. Null resolves to the first step. */
  currentStep = model<string | number | null>(null);

  // Header
  /** Shows the sticky header (back button + title). */
  showHeader = input<boolean>(true);
  headerTitle = input<string>('');
  headerSubtitle = input<string>('');
  /** Shows the round back button in the header. */
  showBackButton = input<boolean>(true);
  backTooltip = input<string | undefined>(undefined);
  /** Optional icon (name or `IconNode` data) shown before the title. */
  headerIcon = input<string>('');

  // Stepper
  /** Shows the progress stepper (hide it for edit mode, like wac-app does). */
  showStepper = input<boolean>(true);
  /** Lets the user click on previous steps to jump back. */
  stepperClickable = input<boolean>(false);

  // Footer
  showFooter = input<boolean>(true);
  /** Shows a "Paso X / N" counter on the left of the footer. */
  showStepCounter = input<boolean>(false);
  stepCounterPrefix = input<string | undefined>(undefined);
  /** Shows the Cancel button on the first step (instead of a back button). */
  showCancel = input<boolean>(true);
  /** Auto-advances to the next step on the primary button when it is not the last step. */
  advanceOnNext = input<boolean>(true);

  prevLabel = input<string | undefined>(undefined);
  prevIcon = input<string>('chevron-left');
  cancelLabel = input<string | undefined>(undefined);
  cancelIcon = input<string>('x');
  nextLabel = input<string | undefined>(undefined);
  nextIcon = input<string>('chevron-right');
  finishLabel = input<string | undefined>(undefined);
  finishIcon = input<string>('check');

  /** Overrides the primary footer button label for every step. */
  primaryLabel = input<string | null>(null);
  /** Overrides the primary footer button icon for every step. */
  primaryIcon = input<string | null>(null);
  /** Shows a loading spinner on the primary button and disables it. */
  primaryLoading = input<boolean>(false);
  /** Disables the primary footer button (e.g. while the step form is invalid). */
  primaryDisabled = input<boolean>(false);

  // Outputs
  back = output<void>();
  cancel = output<void>();
  prev = output<void>();
  next = output<void>();
  finish = output<void>();
  stepChange = output<{ step: WizardStep | null; index: number }>();

  readonly stepContents = contentChildren(ShkWizardStepContent);

  currentIndex = computed(() => {
    const id = this.currentStep();
    if (id == null) return this.steps().length > 0 ? 0 : -1;
    return this.steps().findIndex((s) => s.id === id);
  });

  currentStepObj = computed(() => this.steps()[this.currentIndex()] ?? null);
  isFirstStep = computed(() => this.currentIndex() === 0);
  isLastStep = computed(() => this.currentIndex() === this.steps().length - 1);

  // ---------- Resolved labels (input override → translation key → English) ----------
  protected readonly backText = computed(
    () => this.backTooltip() ?? this.labels.get('ui.wizard.back', 'Back'),
  );
  protected readonly stepText = computed(
    () => this.stepCounterPrefix() ?? this.labels.get('ui.wizard.step', 'Step'),
  );
  protected readonly prevText = computed(
    () => this.prevLabel() ?? this.labels.get('ui.wizard.prev', 'Back'),
  );
  protected readonly cancelText = computed(
    () => this.cancelLabel() ?? this.labels.get('ui.wizard.cancel', 'Cancel'),
  );
  protected readonly nextText = computed(
    () => this.nextLabel() ?? this.labels.get('ui.wizard.next', 'Continue'),
  );
  protected readonly finishText = computed(
    () => this.finishLabel() ?? this.labels.get('ui.wizard.finish', 'Finish'),
  );
  /** Placeholder shown when the active step declares no content template. */
  protected readonly emptyStepText = computed(() =>
    this.labels.get('ui.wizard.emptyStep', 'No content defined for step "{{step}}".', {
      step: this.currentStepObj()?.label ?? '',
    }),
  );

  primaryActionLabel = computed(() => {
    if (this.primaryLabel()) return this.primaryLabel()!;
    const step = this.currentStepObj();
    if (step?.primaryLabel) return step.primaryLabel;
    return this.isLastStep() ? this.finishText() : this.nextText();
  });

  primaryActionIcon = computed(() => {
    if (this.primaryIcon()) return this.primaryIcon()!;
    const step = this.currentStepObj();
    if (step?.primaryIcon) return step.primaryIcon;
    return this.isLastStep() ? this.finishIcon() : this.nextIcon();
  });

  getStepTemplate(id: string | number): TemplateRef<unknown> | undefined {
    return this.stepContents().find((c) => c.stepId() === id)?.templateRef;
  }

  goTo(stepId: string | number): void {
    const idx = this.steps().findIndex((s) => s.id === stepId);
    if (idx < 0) return;
    if (this.currentStep() === stepId) return;
    this.currentStep.set(stepId);
    this.stepChange.emit({ step: this.steps()[idx], index: idx });
  }

  onPrev(): void {
    const idx = this.currentIndex();
    if (idx <= 0) return;
    this.prev.emit();
    this.goTo(this.steps()[idx - 1].id);
  }

  onNext(): void {
    const idx = this.currentIndex();
    const next = this.steps()[idx + 1];
    if (!next) return;
    this.next.emit();
    if (this.advanceOnNext()) {
      this.goTo(next.id);
    }
  }

  onPrimary(): void {
    if (this.primaryLoading() || this.primaryDisabled()) return;
    if (this.isLastStep()) {
      this.finish.emit();
    } else {
      this.onNext();
    }
  }
}
