import { Component } from '@angular/core';
import { FileUploadComponent } from '@shirkasoft/ui-components/file-upload';


import { TranslocoModule } from '@jsverse/transloco';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-file-upload',
  standalone: true,
  imports: [FileUploadComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="max-w-3xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">File Upload</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'fileUpload.desc' | transloco }}</p>
      </div>

      <showcase-example [title]="'fileUpload.simpleImages' | transloco" [snippets]="usageSimple">
        <shk-file-upload
          [label]="'fileUpload.uploadImage' | transloco"
          accept="image/*"
          [maxFileSize]="5 * 1024 * 1024"
          [fileUploadText]="'fileUpload.selectImage' | transloco"
          [fileRecommendation]="'fileUpload.recommendImage' | transloco"
        />
      </showcase-example>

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

      <showcase-example [title]="'fileUpload.noRestrictions' | transloco" [snippets]="usageOpen">
        <shk-file-upload
          [label]="'fileUpload.anyFile' | transloco"
          accept="*"
          [fileUploadText]="'fileUpload.chooseFile' | transloco"
        />
      </showcase-example>
    </div>
  `,
})
export class FileUploadPage {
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
}