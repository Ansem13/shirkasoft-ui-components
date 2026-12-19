import {
  Component,
  input,
  model,
  output,
  signal,
  computed,
  ChangeDetectionStrategy,
  inject,
  OnDestroy,
  ElementRef,
  viewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective, LucideUpload } from 'shirkasoft-ui-components/icons';
import {
  errorMessagesFromMap,
  getIcon as getIconFromCentral,
  signalErrorsToMap,
} from 'shirkasoft-ui-components/utils';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';

export interface FileUploadError {
  type: 'size' | 'type';
  message: string;
  file: File;
}

export interface ExistingFile {
  id?: number | string;
  name: string;
  url?: string;
  mimeType?: string;
  size?: number;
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
  imports: [CommonModule, ReactiveFormsModule, ShkIconDirective],
  templateUrl: './file-upload.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .shk-file-upload {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .shk-file-upload-input {
        display: none;
      }
      .shk-file-upload-label {
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-file-upload-required {
        margin-left: 0.25rem;
        font-weight: 700;
        color: var(--shk-required-color);
      }
      .shk-file-upload-dropzone {
        position: relative;
        border: 2px dashed var(--shk-surface-200);
        border-radius: 0.5rem;
        padding: 1rem;
        transition: border-color 0.15s ease;
      }
      .shk-file-upload-dropzone:hover {
        border-color: var(--shk-primary-400);
      }
      .shk-file-upload-dropzone.drag-over,
      .shk-file-upload-dropzone.drag-over:hover {
        border-color: var(--shk-primary-500);
        background-color: color-mix(in srgb, var(--shk-primary-500) 8%, transparent);
      }
      .shk-file-upload-trigger {
        display: inline-flex;
        align-self: flex-start;
        border-radius: 0.5rem;
      }
      .shk-file-upload-trigger.drag-over {
        outline: 2px dashed var(--shk-primary-500);
        outline-offset: 2px;
      }
      .shk-file-upload-dropzone[aria-invalid='true'],
      .shk-file-upload-dropzone[aria-invalid='true']:hover {
        border-color: var(--shk-error-500);
      }
      .shk-file-upload-dropzone-inner {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        cursor: pointer;
      }
      .shk-file-upload-icon {
        width: 2rem;
        height: 2rem;
        color: var(--shk-surface-300);
      }
      .shk-file-upload-select {
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-700);
      }
      .shk-file-upload-recommendation {
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-surface-500);
      }
      .shk-file-upload-max {
        padding: 0.5rem 0;
        text-align: center;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-surface-500);
      }
      .shk-file-upload-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.75rem;
      }
      .shk-file-upload-item {
        position: relative;
      }
      .shk-file-upload-preview {
        width: 5rem;
        height: 5rem;
        object-fit: cover;
        border-radius: 0.5rem;
        border: 1px solid var(--shk-surface-200);
      }
      .shk-file-upload-tile {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.25rem;
        width: 5rem;
        height: 5rem;
        border-radius: 0.5rem;
        border: 1px solid var(--shk-surface-200);
        background-color: var(--shk-surface-50);
      }
      .shk-file-upload-tile-icon {
        width: 1.5rem;
        height: 1.5rem;
        color: var(--shk-surface-500);
      }
      .shk-file-upload-tile-name {
        max-width: 70px;
        padding: 0 0.25rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        text-align: center;
        font-size: 10px;
        color: var(--shk-surface-500);
      }
      .shk-file-upload-remove {
        position: absolute;
        top: -0.375rem;
        right: -0.375rem;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 1.25rem;
        height: 1.25rem;
        border-radius: 9999px;
        background-color: var(--shk-error-500);
        color: #fff;
        font-size: 0.75rem;
        opacity: 0;
        transition: opacity 0.15s ease;
        box-shadow:
          0 1px 3px 0 rgb(0 0 0 / 0.1),
          0 1px 2px -1px rgb(0 0 0 / 0.1);
      }
      .shk-file-upload-item:hover .shk-file-upload-remove,
      .shk-file-upload-existing-tile:hover .shk-file-upload-remove {
        opacity: 1;
      }
      .shk-file-upload-remove svg {
        width: 0.75rem;
        height: 0.75rem;
      }
      .shk-file-upload-change {
        align-self: flex-start;
        padding: 0;
        background: transparent;
        border: 0;
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-primary-700);
        text-decoration: underline;
        cursor: pointer;
      }
      .shk-file-upload-change:hover {
        color: var(--shk-primary-700);
      }
      .shk-file-upload-existing-tile {
        position: relative;
        width: 80px;
      }
      .shk-file-upload-existing-box {
        position: relative;
        width: 5rem;
        height: 5rem;
        overflow: hidden;
        border-radius: 0.5rem;
        border: 1px solid var(--shk-surface-200);
        cursor: pointer;
      }
      .shk-file-upload-existing-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
      }
      .shk-file-upload-existing-fallback {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 0.25rem;
        width: 100%;
        height: 100%;
        background-color: var(--shk-surface-50);
      }
      .shk-file-upload-existing-badge {
        padding: 0.125rem 0.375rem;
        border-radius: 0.25rem;
        font-size: 9px;
        line-height: 1;
        font-weight: 600;
      }
      .shk-file-badge-pdf {
        background-color: #fee2e2;
        color: #dc2626;
      }
      .shk-file-badge-doc {
        background-color: #dbeafe;
        color: #2563eb;
      }
      .shk-file-badge-xls {
        background-color: #dcfce7;
        color: #16a34a;
      }
      .shk-file-badge-file {
        background-color: #f1f5f9;
        color: #64748b;
      }
      .shk-file-upload-existing-overlay {
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        border-radius: 0.5rem;
        background-color: rgb(0 0 0 / 0.4);
        opacity: 0;
        transition: opacity 0.15s ease;
      }
      .shk-file-upload-existing-box:hover .shk-file-upload-existing-overlay {
        opacity: 1;
      }
      .shk-file-upload-existing-download {
        width: 1.25rem;
        height: 1.25rem;
        color: #fff;
      }
      .shk-file-upload-existing-name {
        display: block;
        max-width: 80px;
        margin-top: 0.25rem;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        text-align: center;
        font-size: 10px;
        color: var(--shk-surface-500);
      }
      .shk-file-upload-chip {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.25rem 0.375rem 0.25rem 0.75rem;
        font-size: 0.875rem;
        line-height: 1.25rem;
        color: var(--shk-surface-700);
        background-color: var(--shk-surface-50);
        border: 1px solid var(--shk-surface-200);
        border-radius: 9999px;
      }
      .shk-file-upload-chip-icon {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
        color: var(--shk-surface-500);
      }
      .shk-file-upload-chip-name {
        max-width: 200px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-file-upload-chip-btn {
        padding: 0.25rem;
        border-radius: 9999px;
        color: var(--shk-surface-500);
      }
      .shk-file-upload-chip-btn:hover {
        background-color: var(--shk-surface-200);
        color: var(--shk-primary-700);
      }
      .shk-file-upload-chip-remove:hover {
        background-color: var(--shk-error-50);
        color: var(--shk-error-600);
      }
      .shk-file-upload-chip-btn svg {
        width: 0.875rem;
        height: 0.875rem;
      }
      .shk-file-upload-error {
        font-size: 0.75rem;
        line-height: 1rem;
        color: var(--shk-error-500);
      }
      :host-context(.dark) .shk-file-upload-dropzone:hover {
        border-color: var(--shk-primary-500);
      }
      :host-context(.dark) .shk-file-upload-dropzone.drag-over,
      :host-context(.dark) .shk-file-upload-dropzone.drag-over:hover {
        border-color: var(--shk-primary-400);
      }
      :host-context(.dark) .shk-file-upload-trigger.drag-over {
        outline-color: var(--shk-primary-400);
      }
      :host-context(.dark) .shk-file-upload-change {
        color: var(--shk-primary-400);
      }
      :host-context(.dark) .shk-file-upload-change:hover {
        color: var(--shk-primary-300);
      }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .shk-file-upload-chip-btn:hover,
      .dark .shk-file-upload-chip-btn:hover {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class FileUploadComponent implements OnDestroy, FormValueControl<File[]> {
  protected getIcon = (name: any) => getIconFromCentral(name, LucideUpload);
  private readonly labels = inject(ShkLabels);
  /** Main label of the uploader. Defaults to the translated label. */
  label = input<string | undefined>(undefined);
  /** Marca el campo como requerido. */
  required = input<boolean>(false);

  /** Reactive control (optional). Used to auto-detect `required` validator. */
  control = input<FormControl<File[] | null> | undefined>(undefined);

  /** Parent form group to resolve the control from `label`. */
  formGroup = input<FormGroup | undefined>(undefined);

  /** `true` cuando el campo es requerido, ya sea por el input o por el validador del FormControl vinculado. */
  readonly isRequired = computed(() => this.required() || this.hasRequiredValidator());

  /** Resolves the reactive control: explicit `control`, or `formGroup.get(label)`, or undefined. */
  readonly actualControl = computed<FormControl<File[] | null> | undefined>(() => {
    const ctrl = this.control();
    if (ctrl) return ctrl;
    const fg = this.formGroup();
    const lbl = this.label();
    if (fg && lbl) {
      return (fg.get(lbl) as FormControl<File[]> | null) ?? undefined;
    }
    return undefined;
  });

  /** Detecta si el control vinculado tiene el validador `Validators.required`. */
  private hasRequiredValidator(): boolean {
    const ctrl = this.actualControl();
    if (!ctrl || !ctrl.validator) return false;
    const errors = ctrl.validator(new FormControl(''));
    return !!errors && 'required' in errors;
  }
  /** Accepted MIME types/extensions (e.g. 'image/*', '.pdf'). */
  accept = input<string>('image/*');
  /** Maximum allowed size per file (bytes). */
  maxFileSize = input<number>(2 * 1024 * 1024);
  /** Maximum number of files (0 = unlimited). */
  maxFiles = input<number>(0);
  /** Text of the file picker button. Defaults to the translated label. */
  fileUploadText = input<string | undefined>(undefined);
  /** Helper text shown next to the label. */
  fileRecommendation = input<string>('');
  /** Text shown when files are already loaded. Defaults to the translated label. */
  changeFilesText = input<string | undefined>(undefined);
  /** Enables selecting more than one file at once. */
  multiple = input<boolean>(false);
  /** Files already stored by the parent (read-only; the component only emits events). */
  existingFiles = input<ExistingFile[]>([]);
  /** How existing files are rendered. */
  existingDisplay = input<'chips' | 'tiles'>('chips');
  /**
   * `'box'` (default) draws the drop zone, the previews and the label.
   * `'trigger'` draws nothing of its own: only the projected content and the
   * error message. The picker is opened with `open()` from your own trigger,
   * e.g. a "Change" button next to a large preview, or the last cell of a
   * sortable grid.
   */
  display = input<'box' | 'trigger'>('box');
  /** Whether files can be dropped onto the box or trigger area (default `true`). */
  dragAndDrop = input<boolean>(true);
  /** Errors bound automatically by the Signal Forms `[formField]` directive. */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Invalid status bound automatically by `[formField]`. */
  invalid = input<boolean>(false);
  /** Touched status bound automatically by `[formField]`. */
  touched = input<boolean>(false);
  /** Dirty status bound automatically by `[formField]`. */
  dirty = input<boolean>(false);

  /** Emitted with the currently selected files. */
  fileSelected = output<File[]>();
  /** Emitted when the last selected file is removed. */
  fileRemoved = output<void>();
  /** Emitted when a file fails validation (type/size). */
  fileError = output<FileUploadError>();
  /** Emitted when a file is near the size limit. */
  fileWarning = output<FileUploadError>();
  /** Emitted when an existing file is requested for download/view. */
  existingFileAction = output<ExistingFile>();
  /** Emitted when an existing file should be removed (parent deletes it). */
  existingFileRemove = output<ExistingFile>();

  /** Currently selected files. Two-way bindable and used by `[formField]`. */
  value = model<File[]>([]);
  /** Alias kept for the existing implementation and templates. */
  get selectedFiles() {
    return this.value;
  }
  private readonly fileInput = viewChild<ElementRef<HTMLInputElement>>('fileInput');

  /** Emitted when the selection changes so Signal Forms marks the field as touched. */
  touch = output<void>();
  /** Localized error message displayed to the user. */
  errorMessage = signal<string>('');
  /** Whether the user is dragging files over the zone. */
  isDragOver = signal<boolean>(false);

  /** Main label, resolved from `fileUpload.label` when the caller passes none. */
  protected readonly labelText = computed(
    () => this.label() ?? this.labels.get('ui.fileUpload.label', 'Upload file'),
  );
  /** Text of the picker button, resolved from `fileUpload.select`. */
  protected readonly selectText = computed(
    () => this.fileUploadText() ?? this.labels.get('ui.fileUpload.select', 'Select file'),
  );
  /** Text shown once files are loaded, resolved from `fileUpload.change`. */
  protected readonly changeText = computed(
    () => this.changeFilesText() ?? this.labels.get('ui.fileUpload.change', 'Change files'),
  );
  /** Text shown when the maximum number of files is reached. */
  protected readonly maxReachedText = computed(() =>
    this.labels.t('fileUpload.maxReached', { max: this.maxFiles() }),
  );

  /**
   * Error message rendered under the uploader. Local type/size errors take
   * precedence; otherwise the first Signal Forms error is shown once the field
   * has been touched or modified.
   */
  displayError = computed(() => {
    const local = this.errorMessage();
    if (local) return local;

    if (!this.invalid() || (!this.touched() && !this.dirty())) return '';

    const translate = (key: string, params?: Record<string, any>) =>
      this.labels.t(key, params);

    return (
      errorMessagesFromMap(signalErrorsToMap(this.errors()), {}, translate)[0] ?? ''
    );
  });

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

  /** Marks the drop target as active while dragging files over it. */
  onDragOver(event: DragEvent): void {
    if (!this.dragAndDrop()) return;
    const types = event.dataTransfer?.types;
    if (types && types.length > 0 && !Array.from(types).includes('Files')) {
      this.isDragOver.set(false);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver.set(true);
  }

  /** Clears the drag-over state when the drag leaves the target. */
  onDragLeave(event: DragEvent): void {
    if (!this.dragAndDrop()) {
      this.isDragOver.set(false);
      return;
    }
    event.preventDefault();
    event.stopPropagation();
    const current = event.currentTarget as Node | null;
    const next = event.relatedTarget as Node | null;
    if (current && next && current.contains(next)) return;
    this.isDragOver.set(false);
  }

  /** Processes the files dropped on the target. */
  onDrop(event: DragEvent): void {
    this.isDragOver.set(false);
    if (!this.dragAndDrop()) return;
    event.preventDefault();
    event.stopPropagation();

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
        const errorMsg = this.labels.t('fileUpload.maxFiles', { max });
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

    this.touch.emit();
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
          message: this.labels.t('fileUpload.invalidType', { accept: acceptStr }),
          file,
        };
      }
    }

    if (this.maxFileSize() > 0 && file.size > this.maxFileSize()) {
      return {
        type: 'size',
        message: this.labels.t('fileUpload.fileTooLarge', { size: this.formatFileSize(this.maxFileSize()) }),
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
        message: this.labels.t('fileUpload.sizeWarning', { size: this.formatFileSize(this.maxFileSize()) }),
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

  /**
   * Opens the native file picker. With a single file the new pick replaces the
   * current one; cancelling the picker keeps it.
   */
  open(): void {
    this.fileInput()?.nativeElement.click();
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

  /** Revokes pending preview URLs when the component is destroyed. */
  ngOnDestroy(): void {
    this.clearPreviews();
  }

  /** Emits the action (download/view) for an existing file. */
  onExistingAction(file: ExistingFile): void {
    this.existingFileAction.emit(file);
  }

  /** Emits the removal request for an existing file. */
  onExistingRemove(file: ExistingFile): void {
    this.existingFileRemove.emit(file);
  }

  /** Whether an existing file is an image (by mime type or extension). */
  isExistingImage(file: ExistingFile): boolean {
    const mime = (file.mimeType || '').toLowerCase();
    if (mime.startsWith('image/')) return true;
    const ext = this.getExtension(file.name).toLowerCase();
    return ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(ext);
  }

  /** Resolves the extension of a file name. */
  getExtension(name: string): string {
    return name.split('.').pop()?.toLowerCase() || '';
  }

  /** Icon + colored badge shown for non-image files, hinting at the type. */
  getExistingBadge(file: ExistingFile): { label: string; color: string; icon: string } {
    const ext = this.getExtension(file.name);
    switch (ext) {
      case 'pdf':
        return { label: 'PDF', color: 'shk-file-badge-pdf', icon: 'file-text' };
      case 'doc':
      case 'docx':
        return { label: 'DOC', color: 'shk-file-badge-doc', icon: 'file-text' };
      case 'xls':
      case 'xlsx':
        return { label: 'XLS', color: 'shk-file-badge-xls', icon: 'file-spreadsheet' };
      default:
        return { label: ext.toUpperCase() || 'FILE', color: 'shk-file-badge-file', icon: 'file' };
    }
  }

  /** trackBy for existing files. */
  trackExistingFile(file: ExistingFile): any {
    return file.id ?? file.name;
  }

  /** Human readable size (B/KB/MB). */
  private formatFileSize(bytes: number): string {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  }
}