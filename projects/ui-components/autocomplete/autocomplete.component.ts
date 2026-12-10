import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  model,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { PortalDirective } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** One suggestion of the list. */
export interface AutocompleteSuggestion<T = unknown> {
  /** Main line; also the text written in the field when picked. */
  label: string;
  /** Secondary line under the label. */
  description?: string;
  /** Data returned by `pick`. */
  value: T;
  disabled?: boolean;
}

let nextId = 0;

/**
 * Free text field with suggestions that the caller loads while the user types
 * (e.g. from the server). The value is the typed text; picking a suggestion
 * writes its label and emits `pick` with its value.
 *
 * Flow: the field emits `search` (debounced, once the text reaches
 * `minChars`), the caller loads and passes `suggestions`, the list opens.
 * Keyboard: Down/Up move, Enter picks, Escape closes (WAI-ARIA combobox with
 * `aria-activedescendant`).
 *
 * Implements `FormValueControl<string>`, so it works with `[formField]`.
 * For richer rows, project an `<ng-template let-suggestion let-active="active">`.
 */
@Component({
  selector: 'shk-autocomplete',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, PortalDirective],
  template: `
    @if (label()) {
      <label class="shk-ac-label" [for]="inputId">{{ label() }}</label>
    }
    <input
      #field
      class="shk-ac-input"
      type="text"
      role="combobox"
      autocomplete="off"
      aria-autocomplete="list"
      [id]="inputId"
      [value]="value()"
      [placeholder]="placeholder()"
      [disabled]="disabled()"
      [readOnly]="readonly()"
      [class.shk-ac-invalid]="showError()"
      [attr.aria-label]="!label() ? ariaLabel() || null : null"
      [attr.aria-expanded]="isOpen()"
      [attr.aria-controls]="isOpen() ? listId : null"
      [attr.aria-activedescendant]="activeId()"
      [attr.aria-invalid]="showError() || null"
      (input)="onInput($event)"
      (keydown)="onKeydown($event)"
      (focus)="onFocus()"
      (blur)="onBlur()"
    />
    @if (isOpen()) {
      <ul
        shkPortal
        class="shk-ac-panel"
        role="listbox"
        [id]="listId"
        [attr.aria-label]="label() || ariaLabel() || null"
        [style.top.px]="position().top"
        [style.left.px]="position().left"
        [style.width.px]="position().width"
        (mousedown)="$event.preventDefault()"
      >
        @if (loading() && !suggestions().length) {
          <li class="shk-ac-empty" role="presentation">{{ loadingText() }}</li>
        } @else if (!suggestions().length) {
          <li class="shk-ac-empty" role="presentation">{{ emptyText() }}</li>
        }
        @for (s of suggestions(); track $index; let i = $index) {
          @let active = i === activeIndex();
          <li
            class="shk-ac-option"
            role="option"
            [id]="optionId(i)"
            [class.shk-ac-option-active]="active"
            [class.shk-ac-option-disabled]="s.disabled"
            [attr.aria-selected]="active"
            [attr.aria-disabled]="s.disabled || null"
            (mouseenter)="activeIndex.set(i)"
            (click)="choose(i)"
          >
            @if (suggestionTemplate(); as tpl) {
              <ng-container *ngTemplateOutlet="tpl; context: { $implicit: s, active }" />
            } @else {
              <span class="shk-ac-option-label">{{ s.label }}</span>
              @if (s.description) {
                <span class="shk-ac-option-description">{{ s.description }}</span>
              }
            }
          </li>
        }
      </ul>
    }
    @if (showError() && errorText()) {
      <p class="shk-ac-error" role="alert">{{ errorText() }}</p>
    }
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
        margin-bottom: 1rem;
      }
      .shk-ac-label {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-ac-input {
        display: block;
        width: 100%;
        padding: 0.5rem 0.75rem;
        border: 1px solid var(--shk-surface-300);
        border-radius: 0.5rem;
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-700);
        font: inherit;
        font-size: 0.875rem;
        line-height: 1.25rem;
        transition:
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .shk-ac-input::placeholder {
        color: var(--shk-surface-400);
      }
      .shk-ac-input:focus {
        outline: none;
        border-color: var(--shk-primary-500);
        box-shadow: 0 0 0 1px var(--shk-primary-500);
      }
      .shk-ac-input:disabled {
        cursor: not-allowed;
        opacity: 0.7;
      }
      .shk-ac-invalid,
      .shk-ac-invalid:focus {
        border-color: var(--shk-error-500);
        box-shadow: 0 0 0 1px var(--shk-error-500);
      }
      .shk-ac-panel {
        position: fixed;
        z-index: 9999;
        max-height: 15rem;
        margin: 0;
        padding: 0.25rem;
        overflow-y: auto;
        list-style: none;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.5rem;
        background-color: var(--shk-surface-50);
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
      }
      .shk-ac-option {
        display: flex;
        flex-direction: column;
        gap: 0.125rem;
        padding: 0.5rem 0.75rem;
        border-radius: 0.375rem;
        font-size: 0.875rem;
        cursor: pointer;
      }
      .shk-ac-option-active {
        background-color: color-mix(in srgb, var(--shk-primary-500) 10%, transparent);
      }
      .shk-ac-option-disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .shk-ac-option-label {
        font-weight: 500;
        color: var(--shk-surface-800);
      }
      .shk-ac-option-description {
        font-size: 0.75rem;
        color: var(--shk-surface-500);
      }
      .shk-ac-empty {
        padding: 0.5rem 0.75rem;
        font-size: 0.875rem;
        color: var(--shk-surface-500);
      }
      .shk-ac-error {
        margin: 0;
        font-size: 0.75rem;
        color: var(--shk-error-600);
      }
    `,
  ],
  host: {
    '(window:resize)': 'reposition()',
  },
})
export class AutocompleteComponent<T = unknown> implements FormValueControl<string> {
  /** Typed text. Two-way bindable; also the Signal Forms value. */
  value = model<string>('');
  /** Suggestions for the current text, loaded by the caller on `search`. */
  suggestions = input<AutocompleteSuggestion<T>[]>([]);
  /** Shows the loading row while the caller fetches suggestions. */
  loading = input<boolean>(false);
  /** Visible label above the field. */
  label = input<string>('');
  /** Accessible name when there is no visible label. */
  ariaLabel = input<string>('');
  /** Placeholder of the field. */
  placeholder = input<string>('');
  /** Characters needed before `search` is emitted and the list opens. */
  minChars = input<number>(2);
  /** Milliseconds to wait after the last keystroke before emitting `search`. */
  debounce = input<number>(300);
  /** Text of the row shown when there are no suggestions. */
  noResultsText = input<string | undefined>(undefined);
  /** Disables the field (set by Signal Forms from `disabled()` rules). */
  disabled = input<boolean>(false);
  /** Read-only field (set by Signal Forms from `readonly()` rules). */
  readonly = input<boolean>(false);
  /** Validation errors (set by Signal Forms). */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Whether the field is invalid (set by Signal Forms). */
  invalid = input<boolean>(false);
  /** Whether the field was touched (set by Signal Forms). */
  touched = input<boolean>(false);
  /** Message per error kind (e.g. `{ required: 'Write a name' }`); falls back to the error's message. */
  errorMessages = input<{ [key: string]: string }>({});

  /** Text to look up, debounced. Load the matching `suggestions` in response. */
  search = output<string>();
  /** A suggestion was picked; its label is already written in the field. */
  pick = output<T>();
  /** Emitted on blur so Signal Forms marks the field as touched. */
  touch = output<void>();

  /** Optional row template: `<ng-template let-suggestion let-active="active">`. */
  protected readonly suggestionTemplate = contentChild(TemplateRef);

  private readonly labels = inject(ShkLabels);
  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  private readonly uid = nextId++;
  protected readonly inputId = `shk-ac-input-${this.uid}`;
  protected readonly listId = `shk-ac-list-${this.uid}`;

  /** Whether the user asked for suggestions (typed past `minChars`) and the list was not dismissed. */
  private readonly wanted = signal(false);
  protected readonly activeIndex = signal(-1);
  protected readonly position = signal({ top: 0, left: 0, width: 0 });
  private timer: ReturnType<typeof setTimeout> | null = null;

  protected readonly isOpen = computed(
    () =>
      this.wanted() &&
      !this.disabled() &&
      !this.readonly() &&
      this.value().trim().length >= this.minChars() &&
      (this.suggestions().length > 0 || this.loading() || this.noResultsText() !== undefined),
  );

  protected readonly activeId = computed(() => {
    const i = this.activeIndex();
    return this.isOpen() && i >= 0 && i < this.suggestions().length ? this.optionId(i) : null;
  });

  protected readonly emptyText = computed(
    () => this.noResultsText() ?? this.labels.get('ui.autocomplete.noResults', 'No results'),
  );
  protected readonly loadingText = computed(() => this.labels.get('ui.autocomplete.loading', 'Searching…'));

  protected readonly showError = computed(() => this.invalid() && this.touched());

  protected readonly errorText = computed(() => {
    const first = this.errors()[0];
    if (!first) return '';
    return this.errorMessages()[first.kind] ?? first.message ?? '';
  });

  constructor() {
    // Captura: tambien el scroll de contenedores internos, como el cuerpo de un modal.
    const onScroll = () => {
      if (this.isOpen()) this.reposition();
    };
    document.addEventListener('scroll', onScroll, true);
    inject(DestroyRef).onDestroy(() => {
      this.clearTimer();
      document.removeEventListener('scroll', onScroll, true);
    });
  }

  /** Moves the focus to the field. */
  focus(): void {
    this.field().nativeElement.focus();
  }

  protected optionId(i: number): string {
    return `shk-ac-option-${this.uid}-${i}`;
  }

  protected onInput(event: Event): void {
    const text = (event.target as HTMLInputElement).value;
    this.value.set(text);
    this.activeIndex.set(-1);
    this.clearTimer();
    if (text.trim().length < this.minChars()) {
      this.wanted.set(false);
      return;
    }
    this.wanted.set(true);
    this.reposition();
    this.timer = setTimeout(() => this.search.emit(text.trim()), this.debounce());
  }

  protected onFocus(): void {
    if (this.value().trim().length >= this.minChars() && this.suggestions().length) {
      this.reposition();
      this.wanted.set(true);
    }
  }

  protected onBlur(): void {
    this.wanted.set(false);
    this.activeIndex.set(-1);
    this.touch.emit();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const count = this.suggestions().length;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (!this.isOpen()) {
          this.onFocus();
          return;
        }
        if (count) this.move(1);
        return;
      case 'ArrowUp':
        if (!this.isOpen() || !count) return;
        event.preventDefault();
        this.move(-1);
        return;
      case 'Enter':
        if (!this.isOpen() || this.activeIndex() < 0) return;
        event.preventDefault();
        this.choose(this.activeIndex());
        return;
      case 'Escape':
        if (!this.isOpen()) return;
        event.preventDefault();
        event.stopPropagation();
        this.wanted.set(false);
        this.activeIndex.set(-1);
        return;
    }
  }

  /** Picks the suggestion at `index`: writes its label and emits `pick`. */
  protected choose(index: number): void {
    const s = this.suggestions()[index];
    if (!s || s.disabled) return;
    this.clearTimer();
    this.value.set(s.label);
    this.wanted.set(false);
    this.activeIndex.set(-1);
    this.pick.emit(s.value);
  }

  /** Recomputes the fixed position of the panel under the field. */
  protected reposition(): void {
    const el = this.field()?.nativeElement;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    this.position.set({ top: rect.bottom + 4, left: rect.left, width: rect.width });
  }

  /** Next enabled suggestion in `step` direction, wrapping around. */
  private move(step: 1 | -1): void {
    const list = this.suggestions();
    const n = list.length;
    let i = this.activeIndex();
    for (let k = 0; k < n; k++) {
      i = (((i + step) % n) + n) % n;
      if (!list[i].disabled) break;
    }
    this.activeIndex.set(i);
    document.getElementById(this.optionId(i))?.scrollIntoView?.({ block: 'nearest' });
  }

  private clearTimer(): void {
    if (this.timer) clearTimeout(this.timer);
    this.timer = null;
  }
}
