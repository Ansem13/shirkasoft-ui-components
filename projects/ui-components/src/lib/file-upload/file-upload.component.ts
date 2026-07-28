import { Component, input, output, signal, computed, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslocoService } from '@jsverse/transloco';
import { LucideDynamicIcon, LucideUpload, LucideFile, LucideX } from '@lucide/angular';

const icons: Record<string, any> = {
  upload: LucideUpload,
  file: LucideFile,
  x: LucideX,
};

export interface FileUploadError {
  type: 'size' | 'type';
  message: string;
  file: File;
}

@Component({
  selector: 'shk-file-upload',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  templateUrl: './file-upload.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileUploadComponent {
  protected getIcon = (name: string) => icons[name] ?? LucideUpload;
  private transloco = inject(TranslocoService);

  label = input<string>('Cargar archivo');
  accept = input<string>('image/*');
  maxFileSize = input<number>(2 * 1024 * 1024);
  maxFiles = input<number>(0);
  fileUploadText = input<string>('Seleccionar archivo');
  fileRecommendation = input<string>('');
  changeFilesText = input<string>('Cambiar archivos');
  multiple = input<boolean>(false);

  fileSelected = output<File[]>();
  fileRemoved = output<void>();
  fileError = output<FileUploadError>();
  fileWarning = output<FileUploadError>();

  selectedFiles = signal<File[]>([]);
  errorMessage = signal<string>('');
  isDragOver = signal<boolean>(false);

  private previewUrls = new Map<File, string>();

  canAddMore = computed(() => {
    if (!this.multiple()) return this.selectedFiles().length === 0;
    const max = this.maxFiles();
    if (max <= 0) return true;
    return this.selectedFiles().length < max;
  });

  maxReached = computed(() => {
    const max = this.maxFiles();
    if (max <= 0) return false;
    return this.selectedFiles().length >= max;
  });

  isImageFile(file: File): boolean {
    return file.type.startsWith('image/');
  }

  previewUrl(file: File): string {
    if (!this.previewUrls.has(file)) {
      this.previewUrls.set(file, URL.createObjectURL(file));
    }
    return this.previewUrls.get(file) ?? '';
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(true);
  }

  onDragLeave(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(false);

    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      this.processFiles(Array.from(files));
    }
  }

  onFileChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const files = input.files;
    if (files && files.length > 0) {
      this.processFiles(Array.from(files));
    }
    input.value = '';
  }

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

  changeFiles(): void {
    this.clearPreviews();
    this.selectedFiles.set([]);
    this.errorMessage.set('');
  }

  private clearPreviews(): void {
    for (const [file, url] of this.previewUrls) {
      URL.revokeObjectURL(url);
    }
    this.previewUrls.clear();
  }

  private formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
}