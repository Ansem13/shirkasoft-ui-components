import { Component } from '@angular/core';
import { FileUploadComponent } from '@shirkasoft/ui-components';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-file-upload',
  standalone: true,
  imports: [FileUploadComponent, ShowcaseUsage],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">File Upload</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Subida de archivos con drag & drop, vista previa y validación.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Simple (imágenes)</h3>
        <shk-file-upload
          label="Subir imagen"
          accept="image/*"
          [maxFileSize]="5 * 1024 * 1024"
          fileUploadText="Seleccionar imagen"
          fileRecommendation="PNG, JPG hasta 5 MB"
        />
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Múltiples archivos</h3>
        <shk-file-upload
          label="Subir documentos"
          accept=".pdf,.doc,.docx"
          [maxFileSize]="10 * 1024 * 1024"
          [multiple]="true"
          [maxFiles]="5"
          fileUploadText="Seleccionar documentos"
          fileRecommendation="PDF, DOC hasta 10 MB, máximo 5 archivos"
        />
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Sin restricciones</h3>
        <shk-file-upload
          label="Cualquier archivo"
          accept="*"
          fileUploadText="Elegir archivo"
        />
      </section>
    </div>
  `,
})
export class FileUploadPage {
  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { FileUploadComponent } from 'shirkasoft-ui-components';

@Component({
  // ...
  imports: [FileUploadComponent],
})
export class AppComponent {
  onFilesSelected(files: File[]) {
    console.log('Archivos:', files);
  }

  onFileError(err: { type: 'size' | 'type'; message: string; file: File }) {
    console.error(err.message);
  }
}`,
    },
    {
      file: 'app.component.html',
      code: `<shk-file-upload
  label="Subir imagen"
  accept="image/*"
  [maxFileSize]="5 * 1024 * 1024"
  [multiple]="true"
  [maxFiles]="5"
  fileUploadText="Seleccionar archivos"
  fileRecommendation="PNG, JPG hasta 5 MB"
  (fileSelected)="onFilesSelected($event)"
  (fileError)="onFileError($event)"
/>`,
    },
  ];
}