import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  forwardRef,
  inject,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { PortalDirective, SHK_FIELD_STYLES, ShkValueControl } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

let nextTagsId = 0;

/**
 * List of short texts (labels, emails, keywords) typed as chips. The value
 * is a `string[]`.
 *
 * ```html
 * <shk-tags-input label="Labels" [suggestions]="known" [formField]="f.labels" />
 * ```
 *
 * Enter, comma or Tab (with text) add the text; Backspace on an empty input
 * removes the last chip; pasting "a, b, c" adds three. `suggestions` shows
 * matching options while typing (Arrow keys + Enter to pick).
 */
@Component({
  selector: 'shk-tags-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PortalDirective],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TagsInputComponent), multi: true }],
  host: { '(window:resize)': 'reposition()' },
  template: `
    @if (label()) {
      <label class="shk-field-label" [for]="inputId">
        {{ label() }}
        @if (required()) {
          <span class="shk-field-required" aria-hidden="true">*</span>
        }
      </label>
    }
    <div
      #box
      class="shk-control shk-field-box shk-tags"
      [class.shk-control-disabled]="isDisabled()"
      [attr.aria-invalid]="!!errorText() || null"
      (click)="field.focus()"
    >
      <ul class="shk-tags-list" [attr.aria-label]="label() || ariaLabel() || null">
        @for (tag of tags(); track tag + $index; let i = $index) {
          <li class="shk-tags-chip">
            <span class="shk-tags-text">{{ tag }}</span>
            @if (!isDisabled() && !readonly()) {
              <button
                type="button"
                class="shk-tags-remove"
                [attr.aria-label]="removeLabel(tag)"
                (click)="remove(i); $event.stopPropagation(); field.focus()"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            }
          </li>
        }
      </ul>
      <input
        #field
        class="shk-field-input shk-tags-input"
        type="text"
        role="combobox"
        autocomplete="off"
        aria-autocomplete="list"
        [id]="inputId"
        [value]="text()"
        [placeholder]="tags().length ? '' : placeholder() || addLabel()"
        [disabled]="isDisabled() || full()"
        [readOnly]="readonly()"
        [attr.aria-label]="!label() ? ariaLabel() || addLabel() : null"
        [attr.aria-expanded]="panelOpen()"
        [attr.aria-controls]="panelOpen() ? listId : null"
        [attr.aria-activedescendant]="activeIndex() >= 0 && panelOpen() ? listId + '-' + activeIndex() : null"
        [attr.aria-describedby]="hint() || errorText() ? messageId : null"
        (input)="onInput($event)"
        (keydown)="onKeydown($event)"
        (paste)="onPaste($event)"
        (focus)="focused.set(true)"
        (blur)="onBlur()"
      />
    </div>
    @if (panelOpen()) {
      <ul
        shkPortal
        class="shk-tags-panel"
        role="listbox"
        [id]="listId"
        [style.top.px]="position().top"
        [style.left.px]="position().left"
        [style.width.px]="position().width"
        (mousedown)="$event.preventDefault()"
      >
        @for (s of matches(); track s; let i = $index) {
          <li
            class="shk-tags-option"
            role="option"
            [id]="listId + '-' + i"
            [class.shk-tags-option-active]="i === activeIndex()"
            [attr.aria-selected]="i === activeIndex()"
            (mouseenter)="activeIndex.set(i)"
            (click)="add(s)"
          >
            {{ s }}
          </li>
        }
      </ul>
    }
    <div [id]="messageId">
      @if (errorText(); as e) {
        <p class="shk-field-error" role="alert">{{ e }}</p>
      } @else if (hint()) {
        <p class="shk-field-hint">{{ hint() }}</p>
      }
    </div>
  `,
  styles: [
    SHK_FIELD_STYLES +
      `
      :host {
        display: block;
      }
      .shk-tags {
        flex-wrap: wrap;
        gap: 0.25rem;
        padding: 0.25rem 0.375rem;
        cursor: text;
      }
      .shk-tags-list {
        display: contents;
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .shk-tags-chip {
        display: inline-flex;
        align-items: center;
        gap: 0.125rem;
        max-width: 100%;
        padding: 0.125rem 0.25rem 0.125rem 0.5rem;
        border-radius: 0.375rem;
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-800);
        font-size: 0.8125rem;
        line-height: 1.25rem;
      }
      :host-context(.dark) .shk-tags-chip {
        background-color: var(--shk-surface-200);
        color: var(--shk-primary-300);
      }
      .shk-tags-text {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-tags-remove {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 1.125rem;
        height: 1.125rem;
        padding: 0;
        border: 0;
        border-radius: 0.25rem;
        background: transparent;
        color: inherit;
        cursor: pointer;
        opacity: 0.7;
      }
      .shk-tags-remove:hover,
      .shk-tags-remove:focus-visible {
        opacity: 1;
        background-color: color-mix(in srgb, currentColor 15%, transparent);
        outline: none;
      }
      .shk-tags-remove svg {
        width: 0.75rem;
        height: 0.75rem;
        fill: none;
        stroke: currentColor;
        stroke-width: 2.5;
        stroke-linecap: round;
      }
      .shk-tags-input {
        min-width: 6rem;
        padding: 0.25rem 0.375rem;
      }
      .shk-tags-panel {
        position: fixed;
        z-index: 9999;
        box-sizing: border-box;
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
      .shk-tags-option {
        padding: 0.5rem 0.625rem;
        border-radius: 0.375rem;
        font-size: 0.875rem;
        color: var(--shk-surface-700);
        cursor: pointer;
      }
      .shk-tags-option-active {
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-700);
      }
      /* Portaled to <body>: :host-context() does not reach it, so .dark too. */
      :host-context(.dark) .shk-tags-option-active,
      .dark .shk-tags-option-active {
        background-color: var(--shk-surface-200);
        color: var(--shk-primary-300);
      }
    `,
  ],
})
export class TagsInputComponent extends ShkValueControl<string[]> {
  private readonly labels = inject(ShkLabels);

  value = model<string[]>([]);
  placeholder = input<string>('');
  /** Options offered while typing (case-insensitive match). */
  suggestions = input<readonly string[]>([]);
  /** Maximum number of tags; the input is disabled when reached. (`max` is taken by Signal Forms.) */
  maxTags = input<number | null>(null);
  allowDuplicates = input<boolean>(false);
  /** Keys that add the typed text, besides Enter. */
  separators = input<readonly string[]>([',']);
  /** Returns `false` to reject a text (e.g. not an email). */
  validate = input<((tag: string) => boolean) | null>(null);

  protected readonly inputId = `shk-tags-${++nextTagsId}`;
  protected readonly listId = `${this.inputId}-list`;
  protected readonly messageId = `${this.inputId}-message`;
  protected readonly text = signal('');
  protected readonly focused = signal(false);
  protected readonly activeIndex = signal(-1);
  protected readonly position = signal({ top: 0, left: 0, width: 0 });
  private readonly box = viewChild.required<ElementRef<HTMLElement>>('box');
  private readonly field = viewChild.required<ElementRef<HTMLInputElement>>('field');

  protected readonly tags = computed(() => this.value() ?? []);
  protected readonly addLabel = computed(() => this.labels.t('tags.add'));
  protected readonly full = computed(() => {
    const max = this.maxTags();
    return max !== null && this.tags().length >= max;
  });

  protected readonly matches = computed(() => {
    const query = this.text().trim().toLocaleLowerCase();
    if (!query) return [];
    const taken = new Set(this.tags().map((t) => t.toLocaleLowerCase()));
    return this.suggestions()
      .filter((s) => s.toLocaleLowerCase().includes(query))
      .filter((s) => this.allowDuplicates() || !taken.has(s.toLocaleLowerCase()))
      .slice(0, 50);
  });

  protected readonly panelOpen = computed(() => this.focused() && this.matches().length > 0);

  protected removeLabel(tag: string): string {
    return this.labels.t('common.remove', { label: tag });
  }

  /** Adds a tag (trimmed); ignored when empty, repeated, invalid or full. */
  add(raw: string): boolean {
    const tag = raw.trim();
    if (!tag || this.full()) return false;
    if (!this.allowDuplicates() && this.tags().some((t) => t.toLocaleLowerCase() === tag.toLocaleLowerCase())) {
      this.clearText();
      return false;
    }
    const validate = this.validate();
    if (validate && !validate(tag)) return false;
    this.commit([...this.tags(), tag]);
    this.clearText();
    this.activeIndex.set(-1);
    return true;
  }

  remove(index: number): void {
    this.commit(this.tags().filter((_, i) => i !== index));
  }

  protected onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    const sep = this.separators().find((s) => s.length === 1 && value.includes(s));
    if (sep) {
      const parts = value.split(sep);
      const last = parts.pop() ?? '';
      parts.forEach((p) => this.add(p));
      this.text.set(last);
      this.field().nativeElement.value = last;
    } else {
      this.text.set(value);
    }
    this.activeIndex.set(this.matches().length ? 0 : -1);
    this.reposition();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const matches = this.matches();
    switch (event.key) {
      case 'ArrowDown':
        if (!matches.length) return;
        event.preventDefault();
        this.activeIndex.set((this.activeIndex() + 1) % matches.length);
        return;
      case 'ArrowUp':
        if (!matches.length) return;
        event.preventDefault();
        this.activeIndex.set((this.activeIndex() - 1 + matches.length) % matches.length);
        return;
      case 'Escape':
        if (this.panelOpen()) {
          event.preventDefault();
          this.clearText();
        }
        return;
      case 'Backspace':
        if (!this.text() && this.tags().length) {
          event.preventDefault();
          this.remove(this.tags().length - 1);
        }
        return;
      case 'Enter':
      case 'Tab': {
        const picked = this.panelOpen() && this.activeIndex() >= 0 ? matches[this.activeIndex()] : '';
        const text = picked || this.text();
        if (!text.trim()) return;
        // Tab with text adds it and stays, Enter never submits the form.
        event.preventDefault();
        this.add(text);
        return;
      }
      default:
        if (this.separators().includes(event.key) && this.text().trim()) {
          event.preventDefault();
          this.add(this.text());
        }
    }
  }

  protected onPaste(event: ClipboardEvent): void {
    const text = event.clipboardData?.getData('text') ?? '';
    if (!/[,;\n\t]/.test(text)) return;
    event.preventDefault();
    text.split(/[,;\n\t]/).forEach((p) => this.add(p));
  }

  protected onBlur(): void {
    this.focused.set(false);
    if (this.text().trim()) this.add(this.text());
    this.markTouched();
  }

  /**
   * Empties the input. Also on the element: the `[value]` binding may still
   * hold '' (the typed text was never rendered), so '' → '' changes nothing.
   */
  private clearText(): void {
    this.text.set('');
    this.field().nativeElement.value = '';
  }

  protected reposition(): void {
    const rect = this.box().nativeElement.getBoundingClientRect();
    this.position.set({ top: rect.bottom + 4, left: rect.left, width: rect.width });
  }
}
