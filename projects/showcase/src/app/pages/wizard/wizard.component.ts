import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  LucideDynamicIcon,
  LucideInfo,
  LucideBuilding,
  LucideClipboardCheck,
  LucideUserRound,
} from '@lucide/angular';
import {
  WizardComponent,
  WizardStep,
  ShkWizardStepContent,
  TextFieldComponent,
  SelectComponent,
  SelectOption,
  NotificationService,
} from '@shirkasoft/ui-components';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-wizard',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    WizardComponent,
    ShkWizardStepContent,
    TextFieldComponent,
    SelectComponent,
    LucideDynamicIcon,
    ShowcaseExample,
  ],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Wizard
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Asistente multi-paso con header sticky, stepper de progreso, contenido por paso (vía
          <code class="_shk-text-primary">ng-template shkWizardStepContent</code>), y footer sticky
          con navegación, validación y estado de guardado.
        </p>
      </div>

      <showcase-example
        title="Creación de contrato (multi-paso con validación)"
        [snippets]="usageCreate"
      >
        <shk-wizard
          [steps]="stepsCreate"
          [(currentStep)]="currentStepCreate"
          headerTitle="Nuevo contrato"
          headerSubtitle="Completa los datos del contrato"
          headerIcon="file-contract"
          [primaryDisabled]="createStepInvalid()"
          [primaryLoading]="createSaving()"
          (stepChange)="onStepChange($event.step?.label)"
          (finish)="onFinishCreate()"
          (cancel)="onCancel()"
        >
          <ng-template shkWizardStepContent="info">
            <div
              class="bg-white dark:[background-color:var(--shk-surface-50)] border _shk-border dark:[border-color:var(--shk-surface-200)] rounded-xl p-6 space-y-4"
            >
              <div
                class="flex items-center gap-2 pb-3 border-b _shk-border dark:[border-color:var(--shk-surface-200)]"
              >
                <span
                  class="w-9 h-9 rounded-lg _shk-bg-primary-soft _shk-text-primary flex items-center justify-center shrink-0"
                >
                  <svg [lucideIcon]="LucideInfo" class="w-4 h-4"></svg>
                </span>
                <h3
                  class="text-lg font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >
                  Información general
                </h3>
              </div>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <shk-text-field
                  [control]="createInfoForm.controls['contract_name']"
                  label="Nombre del contrato"
                  placeholder="Ej. Tarifa hotelera 2026"
                  [errorMessages]="{ required: 'El nombre es obligatorio' }"
                />
                <shk-text-field
                  [control]="createInfoForm.controls['contract_number']"
                  label="Número de contrato"
                  placeholder="Ej. CT-0001"
                />
              </div>
            </div>
          </ng-template>

          <ng-template shkWizardStepContent="supplier">
            <div
              class="bg-white dark:[background-color:var(--shk-surface-50)] border _shk-border dark:[border-color:var(--shk-surface-200)] rounded-xl p-6 space-y-4"
            >
              <div
                class="flex items-center gap-2 pb-3 border-b _shk-border dark:[border-color:var(--shk-surface-200)]"
              >
                <span
                  class="w-9 h-9 rounded-lg _shk-bg-primary-soft _shk-text-primary flex items-center justify-center shrink-0"
                >
                  <svg [lucideIcon]="LucideBuilding" class="w-4 h-4"></svg>
                </span>
                <h3
                  class="text-lg font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >
                  Proveedor
                </h3>
              </div>
              <shk-select
                [options]="supplierOptions"
                [control]="createSupplierCtrl"
                [isSearchable]="true"
                placeholder="Buscar proveedor..."
                label="Proveedor"
              />
            </div>
          </ng-template>

          <ng-template shkWizardStepContent="review">
            <div
              class="bg-white dark:[background-color:var(--shk-surface-50)] border _shk-border dark:[border-color:var(--shk-surface-200)] rounded-xl p-6 space-y-4"
            >
              <div
                class="flex items-center gap-2 pb-3 border-b _shk-border dark:[border-color:var(--shk-surface-200)]"
              >
                <span
                  class="w-9 h-9 rounded-lg _shk-bg-primary-soft _shk-text-primary flex items-center justify-center shrink-0"
                >
                  <svg [lucideIcon]="LucideClipboardCheck" class="w-4 h-4"></svg>
                </span>
                <h3
                  class="text-lg font-semibold _shk-text-surface-700 dark:[color:var(--shk-surface-700)]"
                >
                  Revisión
                </h3>
              </div>
              <div
                class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)] space-y-1.5"
              >
                <p>
                  <span class="font-semibold">Contrato:</span>
                  {{ createInfoForm.value.contract_name || '—' }}
                </p>
                <p>
                  <span class="font-semibold">Número:</span>
                  {{ createInfoForm.value.contract_number || '—' }}
                </p>
                <p><span class="font-semibold">Proveedor:</span> {{ selectedSupplierLabel() }}</p>
              </div>
              <p class="text-xs _shk-text-surface-400">
                Pulsa «Crear contrato» para finalizar el asistente.
              </p>
            </div>
          </ng-template>
        </shk-wizard>
      </showcase-example>

      <showcase-example title="Modo edición (sin stepper)" [snippets]="usageEdit">
        <shk-wizard
          [steps]="stepsEdit"
          [(currentStep)]="currentStepEdit"
          [showStepper]="false"
          headerTitle="Editar proveedor"
          headerSubtitle="Hotel Palace S.A."
          headerIcon="user-round"
          [primaryDisabled]="editForm.invalid"
          primaryLabel="Guardar cambios"
          primaryIcon="check"
          (finish)="onFinishEdit()"
          (back)="onBack()"
        >
          <ng-template shkWizardStepContent="edit">
            <div
              class="bg-white dark:[background-color:var(--shk-surface-50)] border _shk-border dark:[border-color:var(--shk-surface-200)] rounded-xl p-6 space-y-4"
            >
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <shk-text-field
                  [control]="editForm.controls['name']"
                  label="Nombre"
                  [errorMessages]="{ required: 'El nombre es obligatorio' }"
                />
                <shk-text-field
                  [control]="editForm.controls['email']"
                  label="Email"
                  [errorMessages]="{
                    required: 'El email es obligatorio',
                    email: 'Email no válido',
                  }"
                />
              </div>
            </div>
          </ng-template>
        </shk-wizard>
      </showcase-example>

      <showcase-example
        title="Stepper navegable con contador y labels por paso"
        [snippets]="usageClickable"
      >
        <shk-wizard
          [steps]="stepsClickable"
          [(currentStep)]="currentStepClickable"
          [stepperClickable]="true"
          [showStepCounter]="true"
          headerTitle="Tour package"
          headerSubtitle="Creación asistida"
          stepCounterPrefix="Paso"
          (finish)="notify('Wizard finalizado')"
        >
          <ng-template shkWizardStepContent="general">
            <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)]">
              Paso 1 — Información general. Puedes hacer clic en cualquier paso anterior del
              stepper.
            </p>
          </ng-template>
          <ng-template shkWizardStepContent="suppliers">
            <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)]">
              Paso 2 — Proveedores. El botón primario usa el label propio de este paso.
            </p>
          </ng-template>
          <ng-template shkWizardStepContent="days">
            <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)]">
              Paso 3 — Días del itinerario.
            </p>
          </ng-template>
          <ng-template shkWizardStepContent="pax">
            <p class="text-sm _shk-text-surface-600 dark:[color:var(--shk-surface-600)]">
              Paso 4 — Grupos PAX. Último paso: el botón muestra «Crear paquete».
            </p>
          </ng-template>
        </shk-wizard>
      </showcase-example>
    </div>
  `,
})
export class WizardPage {
  private fb = inject(FormBuilder);
  private notificationSrv = inject(NotificationService);

  protected readonly LucideInfo = LucideInfo;
  protected readonly LucideBuilding = LucideBuilding;
  protected readonly LucideClipboardCheck = LucideClipboardCheck;
  protected readonly LucideUserRound = LucideUserRound;

  // ── Demo 1: create flow with validation ──
  currentStepCreate = signal<string | number>('info');
  createSaving = signal(false);

  createInfoForm = this.fb.group({
    contract_name: ['', Validators.required],
    contract_number: [''],
  });

  createSupplierCtrl = this.fb.control<string | number | null>(null);

  supplierOptions: SelectOption[] = [
    { label: 'Hotel Palace S.A.', value: 1 },
    { label: 'AeroBus S.L.', value: 2 },
    { label: 'Madrid Walks', value: 3 },
  ];

  selectedSupplierLabel = computed(() => {
    this.formTick();
    const v = this.createSupplierCtrl.value;
    return this.supplierOptions.find((o) => o.value === v)?.label ?? '—';
  });

  private formTick = signal(0);

  constructor() {
    this.createInfoForm.statusChanges.subscribe(() => this.formTick.update((n) => n + 1));
    this.createSupplierCtrl.valueChanges.subscribe(() => this.formTick.update((n) => n + 1));
  }

  stepsCreate: WizardStep[] = [
    { id: 'info', label: 'Información' },
    { id: 'supplier', label: 'Proveedor' },
    { id: 'review', label: 'Revisión', primaryLabel: 'Crear contrato', primaryIcon: 'check' },
  ];

  createStepInvalid = computed(() => {
    this.formTick();
    switch (this.currentStepCreate()) {
      case 'info':
        return this.createInfoForm.invalid;
      case 'supplier':
        return this.createSupplierCtrl.value == null;
      default:
        return false;
    }
  });

  onStepChange(label?: string): void {
    if (label) this.notify(`Cambiaste al paso «${label}»`);
  }

  onFinishCreate(): void {
    this.createSaving.set(true);
    setTimeout(() => {
      this.createSaving.set(false);
      this.notify('Contrato creado correctamente');
      this.currentStepCreate.set('info');
      this.createInfoForm.reset({ contract_name: '', contract_number: '' });
      this.createSupplierCtrl.setValue(null);
    }, 800);
  }

  onCancel(): void {
    this.notify('Creación cancelada');
  }

  // ── Demo 2: edit mode (no stepper) ──
  currentStepEdit = signal<string | number>('edit');

  editForm = this.fb.group({
    name: ['Hotel Palace S.A.', Validators.required],
    email: ['reservas@palace.com', [Validators.required, Validators.email]],
  });

  onFinishEdit(): void {
    this.notify('Cambios guardados');
  }

  onBack(): void {
    this.notify('Volver atrás');
  }

  stepsEdit: WizardStep[] = [{ id: 'edit', label: 'Editar' }];

  // ── Demo 3: clickable stepper + counter + per-step labels ──
  currentStepClickable = signal<string | number>('general');

  stepsClickable: WizardStep[] = [
    { id: 'general', label: 'General' },
    { id: 'suppliers', label: 'Proveedores', primaryLabel: 'Ir a días' },
    { id: 'days', label: 'Días' },
    {
      id: 'pax',
      label: 'PAX',
      primaryLabel: 'Crear paquete',
      primaryIcon: 'check',
    },
  ];

  usageCreate: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-wizard
  [steps]="steps"
  [(currentStep)]="currentStep"
  headerTitle="Nuevo contrato"
  headerSubtitle="Completa los datos del contrato"
  headerIcon="file-contract"
  [primaryDisabled]="stepInvalid()"
  [primaryLoading]="saving()"
  (stepChange)="onStepChange($event)"
  (finish)="onFinish()"
  (cancel)="onCancel()"
>
  <ng-template shkWizardStepContent="info">
    <shk-text-field [control]="infoForm.controls['contract_name']" label="Nombre del contrato" />
  </ng-template>
  <ng-template shkWizardStepContent="supplier">
    <shk-select [options]="supplierOptions" [control]="supplierCtrl" label="Proveedor" />
  </ng-template>
  <ng-template shkWizardStepContent="review">
    <p>Revisión de los datos.</p>
  </ng-template>
</shk-wizard>`,
    },
    {
      file: 'app.component.ts',
      code: `import { WizardComponent, WizardStep, ShkWizardStepContent, TextFieldComponent, SelectComponent } from '@shirkasoft/ui-components';

currentStep = signal<string | number>('info');

steps: WizardStep[] = [
  { id: 'info', label: 'Información' },
  { id: 'supplier', label: 'Proveedor' },
  { id: 'review', label: 'Revisión', primaryLabel: 'Crear contrato', primaryIcon: 'check' },
];

stepInvalid = computed(() => {
  if (this.currentStep() === 'info') return this.infoForm.invalid;
  if (this.currentStep() === 'supplier') return this.supplierCtrl.value == null;
  return false;
});`,
    },
  ];

  usageEdit: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-wizard
  [steps]="steps"
  [(currentStep)]="currentStep"
  [showStepper]="false"
  headerTitle="Editar proveedor"
  headerSubtitle="Hotel Palace S.A."
  headerIcon="user-round"
  [primaryDisabled]="editForm.invalid"
  primaryLabel="Guardar cambios"
  primaryIcon="check"
  (finish)="onSave()"
  (back)="goBack()"
>
  <ng-template shkWizardStepContent="edit">
    <shk-text-field [control]="editForm.controls['name']" label="Nombre" />
  </ng-template>
</shk-wizard>`,
    },
    {
      file: 'app.component.ts',
      code: `steps: WizardStep[] = [{ id: 'edit', label: 'Editar' }];
currentStep = signal<string | number>('edit');
// En edición ocultamos el stepper, igual que wac-app.`,
    },
  ];

  usageClickable: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-wizard
  [steps]="steps"
  [(currentStep)]="currentStep"
  [stepperClickable]="true"
  [showStepCounter]="true"
  headerTitle="Tour package"
  headerSubtitle="Creación asistida"
  stepCounterPrefix="Paso"
  (finish)="onFinish()"
>
  <ng-template shkWizardStepContent="general"><p>Información general</p></ng-template>
  <ng-template shkWizardStepContent="suppliers"><p>Proveedores</p></ng-template>
</shk-wizard>`,
    },
    {
      file: 'app.component.ts',
      code: `steps: WizardStep[] = [
  { id: 'general', label: 'General' },
  { id: 'suppliers', label: 'Proveedores', primaryLabel: 'Ir a días' },
  { id: 'days', label: 'Días' },
  { id: 'pax', label: 'PAX', primaryLabel: 'Crear paquete', primaryIcon: 'check' },
];`,
    },
  ];

  notify(message: string) {
    this.notificationSrv.addNotification(message, 'success');
  }
}
