import { Component, inject, signal } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { FileUploadComponent, ExistingFile } from '@shirkasoft/ui-components/file-upload';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-file-upload',
  standalone: true,
  imports: [ButtonComponent, FileUploadComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">
          File Upload
        </h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'fileUpload.desc' | transloco }}</p>
      </div>

      <!-- Ejemplo 1: Imagen simple -->
      <showcase-example [title]="'fileUpload.simpleImages' | transloco" [snippets]="usageSimple">
        <shk-file-upload
          [label]="'fileUpload.uploadImage' | transloco"
          accept="image/*"
          [maxFileSize]="5 * 1024 * 1024"
          [fileUploadText]="'fileUpload.selectImage' | transloco"
          [fileRecommendation]="'fileUpload.recommendImage' | transloco"
        />
      </showcase-example>

      <!-- Ejemplo 2: Múltiples documentos -->
      <showcase-example [title]="'fileUpload.multipleFiles' | transloco" [snippets]="usageMultiple">
        <shk-file-upload
          [label]="'fileUpload.uploadDocs' | transloco"
          accept=".pdf,.doc,.docx"
          [maxFileSize]="10 * 1024 * 1024"
          [multiple]="true"
          [maxFiles]="5"
          [fileUploadText]="'fileUpload.selectDocs' | transloco"
          [fileRecommendation]="'fileUpload.recommendDocs' | transloco"
        />
      </showcase-example>

      <!-- Ejemplo 3: Sin restricciones -->
      <showcase-example [title]="'fileUpload.noRestrictions' | transloco" [snippets]="usageOpen">
        <shk-file-upload
          [label]="'fileUpload.anyFile' | transloco"
          accept="*"
          [fileUploadText]="'fileUpload.chooseFile' | transloco"
        />
      </showcase-example>

      <!-- Validación: tipo y tamaño -->
      <showcase-example [title]="'fileUpload.validation' | transloco" [snippets]="usageValidation">
        <p class="text-xs _shk-text-surface-400 mb-3">{{ 'fileUpload.validationDesc' | transloco }}</p>
        <shk-file-upload
          [label]="'fileUpload.validationLabel' | transloco"
          accept=".pdf"
          [maxFileSize]="100 * 1024"
          [fileUploadText]="'fileUpload.chooseFile' | transloco"
          [fileRecommendation]="'fileUpload.validationLabel' | transloco"
        />
      </showcase-example>

      <!-- Campo requerido -->
      <showcase-example [title]="'fileUpload.required' | transloco" [snippets]="usageRequired">
        <shk-file-upload
          [label]="'fileUpload.requiredLabel' | transloco"
          accept="*"
          [control]="requiredFilesCtrl"
          [required]="true"
        />
        <div class="mt-2 text-sm _shk-text-surface-400">
          {{ 'fileUpload.valueCount' | transloco: { count: requiredFilesCtrl.value?.length || 0 } }}
        </div>
      </showcase-example>

      <!-- Trigger: botón propio + drag & drop -->
      <showcase-example [title]="'fileUpload.triggerTitle' | transloco" [snippets]="usageTrigger">
        <div class="flex flex-wrap items-center gap-3">
          <shk-file-upload
            #triggerUpload
            display="trigger"
            [multiple]="true"
            accept="*"
            [(value)]="triggerFiles"
          >
            <shk-button
              [outlined]="true"
              [label]="'fileUpload.triggerButton' | transloco"
              (click)="triggerUpload.open()"
            />
          </shk-file-upload>
          <span class="text-sm _shk-text-surface-400">
            {{ 'fileUpload.valueCount' | transloco: { count: triggerFiles().length } }}
          </span>
        </div>
        <p class="mt-2 text-xs _shk-text-surface-400">{{ 'fileUpload.triggerHint' | transloco }}</p>
      </showcase-example>

      <!-- NUEVO: Ejemplo 4 - Existing files en modo TILES -->
      <showcase-example [title]="'fileUpload.existingTiles' | transloco" [snippets]="usageExistingTiles">
        <shk-file-upload
          [label]="'fileUpload.contractDocs' | transloco"
          accept=".pdf,.jpg,.jpeg,.png"
          [multiple]="true"
          [existingFiles]="mockExistingFiles"
          existingDisplay="tiles"
          (existingFileAction)="handleExistingAction($event)"
          (existingFileRemove)="handleExistingRemove($event)"
          (fileSelected)="handleNewFiles($event)"
        />
        <p class="mt-2 text-xs _shk-text-surface-400">{{ 'fileUpload.existingTilesHint' | transloco }}</p>
      </showcase-example>

      <!-- NUEVO: Ejemplo 5 - Existing files en modo CHIPS -->
      <showcase-example [title]="'fileUpload.existingChips' | transloco" [snippets]="usageExistingChips">
        <shk-file-upload
          [label]="'fileUpload.attachments' | transloco"
          accept=".pdf,.doc,.docx,.xls,.xlsx"
          [multiple]="true"
          [existingFiles]="mockExistingFiles"
          existingDisplay="chips"
          (existingFileAction)="handleExistingAction($event)"
          (existingFileRemove)="handleExistingRemove($event)"
          (fileSelected)="handleNewFiles($event)"
        />
        <p class="mt-2 text-xs _shk-text-surface-400">{{ 'fileUpload.existingChipsHint' | transloco }}</p>
      </showcase-example>
      <showcase-example [title]="'fileUpload.signalForms' | transloco" [snippets]="usageSignalForms">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <shk-file-upload [formField]="signalForm.files" [label]="'fileUpload.signalLabel' | transloco" accept="*" />
          <div class="text-sm _shk-text-surface-400 self-center md:col-span-2">
            {{ 'fileUpload.valueCount' | transloco: { count: signalModel().files.length } }}
            <div class="text-xs">{{ 'fileUpload.signalHint' | transloco }}</div>
          </div>
        </div>
      </showcase-example>
    </div>
  `,
})
export class FileUploadPage {
  private transloco = inject(TranslocoService);

  /** Signal Forms model and form tree, with real validation (at least one file). */
  signalModel = signal({ files: [] as File[] });
  signalForm = form(this.signalModel, (p) => {
    required(p.files);
  });

  /** Control reactivo con validador required para demostrar el asterisco rojo. */
  requiredFilesCtrl = new FormControl<File[]>([], Validators.required);

  /** Files selected through the trigger example (its own button + drop area). */
  protected triggerFiles = signal<File[]>([]);

  usageTrigger: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-file-upload
  #uploader
  display="trigger"
  [dragAndDrop]="true"
  [multiple]="true"
  accept="*"
  [(value)]="files"
>
  <shk-button label="Select files" outlined (click)="uploader.open()" />
</shk-file-upload>`,
    },
    {
      file: 'app.component.ts',
      code: `files = signal<File[]>([]);`,
    },
  ];

  usageSignalForms: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { form, required } from '@angular/forms/signals';

signalModel = signal({ files: [] as File[] });
signalForm = form(this.signalModel, (p) => {
  required(p.files);
});`,
    },
    {
      file: 'app.component.html',
      code: `<shk-file-upload [formField]="signalForm.files" label="Adjuntos" accept="*" />`,
    },
  ];

  // Datos mock de archivos existentes
  mockExistingFiles: ExistingFile[] = [
    {
      id: 1,
      name: 'contrato_2025.pdf',
      url: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', // URL real para prueba
      mimeType: 'application/pdf',
      size: 2048000, // 2 MB
    },
    {
      id: 2,
      name: 'factura_marzo.jpg',
      url: 'demo/receipt.svg', // imagen de ejemplo
      mimeType: 'image/jpeg',
      size: 512000, // 512 KB
    },
    {
      id: 3,
      name: 'propuesta_comercial.docx',
      url: undefined, // sin URL, se mostrará badge DOC
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      size: 1024000, // 1 MB
    },
    {
      id: 4,
      name: 'hoja_calculo.xlsx',
      url: undefined,
      mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      size: 1500000, // 1.5 MB
    },
  ];

  // Snippets para los ejemplos existentes
  usageSimple: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-file-upload
      label="Subir imagen"
      accept="image/*"
      [maxFileSize]="5 * 1024 * 1024"
      fileUploadText="Seleccionar imagen"
      fileRecommendation="PNG, JPG hasta 5 MB"
      (fileSelected)="onFilesSelected($event)"
      (fileError)="onFileError($event)"
    />`,
    },
  ];

  usageMultiple: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-file-upload
        label="Subir documentos"
        accept=".pdf,.doc,.docx"
        [maxFileSize]="10 * 1024 * 1024"
        [multiple]="true"
        [maxFiles]="5"
        fileUploadText="Seleccionar documentos"
        fileRecommendation="PDF, DOC hasta 10 MB, máximo 5 archivos"
      />`,
    },
  ];

  usageValidation: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<!-- Un archivo de otro tipo o de más de 100 KB marca la zona en rojo -->
<shk-file-upload
  label="Solo PDF de hasta 100 KB"
  accept=".pdf"
  [maxFileSize]="100 * 1024"
  (fileError)="onError($event)"
/>`,
    },
  ];

  usageOpen: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `onFilesSelected(files: File[]) {
        console.log('Archivos:', files);
      }

      onFileError(err: { type: 'size' | 'type'; message: string; file: File }) {
        console.error(err.message);
      }`,
    },
    {
      file: 'app.component.html',
      code: `<shk-file-upload label="Cualquier archivo" accept="*" fileUploadText="Elegir archivo" />`,
    },
  ];

  usageExistingTiles: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `// Datos mock (simulan archivos ya subidos)
      mockExistingFiles: ExistingFile[] = [
        { id: 1, name: 'contrato.pdf', url: '...', mimeType: 'application/pdf', size: 2048000 },
        { id: 2, name: 'factura.jpg', url: '...', mimeType: 'image/jpeg', size: 512000 },
        { id: 3, name: 'propuesta.docx', mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', size: 1024000 },
      ];

      // Eventos
      handleExistingAction(file: ExistingFile) {
        console.log('Acción sobre archivo existente:', file);
        // Aquí iría la lógica de descarga/visualización
      }

      handleExistingRemove(file: ExistingFile) {
        console.log('Eliminar archivo existente:', file);
        // Aquí eliminarías del backend y actualizarías la lista
      }

      handleNewFiles(files: File[]) {
        console.log('Nuevos archivos seleccionados:', files);
      }`,
    },
    {
      file: 'app.component.html',
      code: `<shk-file-upload
        label="Documentos del contrato"
        accept=".pdf,.jpg,.jpeg,.png"
        [multiple]="true"
        [existingFiles]="mockExistingFiles"
        existingDisplay="tiles"
        (existingFileAction)="handleExistingAction($event)"
        (existingFileRemove)="handleExistingRemove($event)"
        (fileSelected)="handleNewFiles($event)"
      />`,
    },
  ];

  usageExistingChips: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-file-upload
        label="Archivos adjuntos"
        accept=".pdf,.doc,.docx,.xls,.xlsx"
        [multiple]="true"
        [existingFiles]="mockExistingFiles"
        existingDisplay="chips"
        (existingFileAction)="handleExistingAction($event)"
        (existingFileRemove)="handleExistingRemove($event)"
        (fileSelected)="handleNewFiles($event)"
      />`,
    },
  ];

  usageRequired: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `requiredFilesCtrl = new FormControl<File[]>([], Validators.required);`,
    },
    {
      file: 'app.component.html',
      code: `<shk-file-upload
  label="Archivos requeridos"
  accept="*"
  [control]="requiredFilesCtrl"
  [required]="true"
/>`,
    },
  ];

  handleExistingAction(file: ExistingFile): void {
    console.log('Acción (descarga/visualización) sobre:', file);
    alert(this.transloco.translate('fileUpload.downloadAlert', { name: file.name }));
    if (file.url) {
      window.open(file.url, '_blank');
    } else {
      alert(this.transloco.translate('fileUpload.noPreviewAlert'));
    }
  }

  handleExistingRemove(file: ExistingFile): void {
    console.log('Eliminar archivo existente:', file);
    this.mockExistingFiles = this.mockExistingFiles.filter((f) => f.id !== file.id);
    alert(this.transloco.translate('fileUpload.removedAlert', { name: file.name }));
  }

  handleNewFiles(files: File[]): void {
    console.log('Nuevos archivos subidos:', files);
    alert(this.transloco.translate('fileUpload.selectedAlert', { count: files.length }));
  }
}
