import { Component, input, output, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { LucideDynamicIcon, LucideUpload } from '@lucide/angular';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';

export interface FileUploadError {
  type: 'size' | 'type';
  message: string;
  file: File;
}

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Drag & drop file uploader with file type/size validation, image previews,
 * multiple files support and localized error messages.
 */
@Component({
  selector: 'shk-file-upload',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  templateUrl: './file-upload.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileUploadComponent {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideUpload);
  private transloco = inject(TranslocoService);

  /** Main label of the uploader. */
  label = input<string>('Cargar archivo');
  /** Accepted MIME types/extensions (e.g. 'image/*', '.pdf'). */
  accept = input<string>('image/*');
  /** Maximum allowed size per file (bytes). */
  maxFileSize = input<number>(2 * 1024 * 1024);
  /** Maximum number of files (0 = unlimited). */
  maxFiles = input<number>(0);
  /** Text of the file picker button. */
  fileUploadText = input<string>('Seleccionar archivo');
  /** Helper text shown next to the label. */
  fileRecommendation = input<string>('');
  /** Text shown when files are already loaded. */
  changeFilesText = input<string>('Cambiar archivos');
  /** Enables selecting more than one file at once. */
  multiple = input<boolean>(false);

  /** Emitted with the currently selected files. */
  fileSelected = output<File[]>();
  /** Emitted when the last selected file is removed. */
  fileRemoved = output<void>();
  /** Emitted when a file fails validation (type/size). */
  fileError = output<FileUploadError>();
  /** Emitted when a file is near the size limit. */
  fileWarning = output<FileUploadError>();

  /** Currently selected files. */
  selectedFiles = signal<File[]>([]);
  /** Localized error message displayed to the user. */
  errorMessage = signal<string>('');
  /** Whether the user is dragging files over the zone. */
  isDragOver = signal<boolean>(false);

  /** Object URLs used for image previews. */
  private previewUrls = new Map<File, string>();

  /** Whether another selection is allowed. */
  canAddMore = computed(() => {
    if (!this.multiple()) return this.selectedFiles().length === 0;
    const max = this.maxFiles();
    if (max <= 0) return true;
    return this.selectedFiles().length < max;
  });

  /** True when the maximum number of files has been reached. */
  maxReached = computed(() => {
    const max = this.maxFiles();
    if (max <= 0) return false;
    return this.selectedFiles().length >= max;
  });

  /** Whether the file is an image (used for previews). */
  isImageFile(file: File): boolean {
    return file.type.startsWith('image/');
  }

  /** Returns (creating on demand) the object URL for a file preview. */
  previewUrl(file: File): string {
    if (!this.previewUrls.has(file)) {
      this.previewUrls.set(file, URL.createObjectURL(file));
    }
    return this.previewUrls.get(file) ?? '';
  }

  /** Marks the drop zone as active while dragging over it. */
  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(true);
  }

  /** Clears the drag-over state when the drag leaves the zone. */
  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);
  }

  /** Processes the files dropped on the zone. */
  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.processFiles(Array.from(files));
    }
  }

  /** Processes the files picked from the native file input. */
  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    if (files && files.length > 0) {
      this.processFiles(Array.from(files));
    }
    input.value = '';
  }

  /** Validates and appends the received files, emitting errors/warnings. */
  private processFiles(files: File[]): void {
    this.errorMessage.set('');
    const validFiles: File[] = [];

    for (const file of files) {
      const error = this.validateFile(file);
      if (error) {
        this.fileError.emit(error);
        this.errorMessage.set(error.message);
        return;
      }

      const warning = this.checkSizeWarning(file);
      if (warning) {
        this.fileWarning.emit(warning);
      }

      validFiles.push(file);
    }

    const max = this.maxFiles();
    if (max > 0) {
      const currentCount = this.selectedFiles().length;
      const allowed = max - currentCount;
      if (validFiles.length > allowed) {
        const errorMsg = this.transloco.translate('fileUpload.maxFiles', undefined, `Máximo ${max} archivos permitidos`);
        this.errorMessage.set(errorMsg);
        return;
      }
    }

    if (this.multiple()) {
      this.selectedFiles.set([...this.selectedFiles(), ...validFiles]);
    } else {
      this.clearPreviews();
      this.selectedFiles.set(validFiles);
    }

    this.fileSelected.emit(this.selectedFiles());
  }

  /** Validates a file against `accept` and `maxFileSize`. */
  private validateFile(file: File): FileUploadError | null {
    const acceptStr = this.accept();
    if (acceptStr && acceptStr !== '*') {
      const acceptTypes = acceptStr.split(',').map((t) => t.trim());
      const valid = acceptTypes.some((type) => {
        if (type.endsWith('/*')) {
          const category = type.replace('/*', '');
          return file.type.startsWith(category);
        }
        if (type.startsWith('.')) {
          const ext = type.slice(1).toLowerCase();
          return file.name.toLowerCase().endsWith('.' + ext);
        }
        if (type.includes('/')) {
          return file.type === type;
        }
        return false;
      });

      if (!valid) {
        return {
          type: 'type',
          message: this.transloco.translate('fileUpload.invalidType', { accept: acceptStr }, `Tipo de archivo no válido. Formatos aceptados: ${acceptStr}`),
          file,
        };
      }
    }

    if (this.maxFileSize() > 0 && file.size > this.maxFileSize()) {
      return {
        type: 'size',
        message: this.transloco.translate('fileUpload.fileTooLarge', { size: this.formatFileSize(this.maxFileSize()) }, `El archivo excede el tamaño máximo de ${this.formatFileSize(this.maxFileSize())}`),
        file,
      };
    }

    return null;
  }

  /** Emits a warning when the file is close to the size limit (>90%). */
  private checkSizeWarning(file: File): FileUploadError | null {
    if (this.maxFileSize() > 0 && file.size > this.maxFileSize() * 0.9) {
      return {
        type: 'size',
        message: this.transloco.translate('fileUpload.sizeWarning', { size: this.formatFileSize(this.maxFileSize()) }, `El archivo está cerca del límite de tamaño (${this.formatFileSize(this.maxFileSize())})`),
        file,
      };
    }
    return null;
  }

  /** Removes a file, revoking its preview URL. */
  removeFile(file: File): void {
    const url = this.previewUrls.get(file);
    if (url) {
      URL.revokeObjectURL(url);
      this.previewUrls.delete(file);
    }

    this.selectedFiles.update((files) => files.filter((f) => f !== file));
    this.errorMessage.set('');

    if (this.selectedFiles().length === 0) {
      this.fileRemoved.emit();
    }
  }

  /** Clears all selected files and previews. */
  changeFiles(): void {
    this.clearPreviews();
    this.selectedFiles.set([]);
    this.errorMessage.set('');
  }

  /** Revokes every stored preview object URL. */
  private clearPreviews(): void {
    for (const [file, url] of this.previewUrls) {
      URL.revokeObjectURL(url);
    }
    this.previewUrls.clear();
  }

  /** Human readable size (B/KB/MB). */
  private formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
}