import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** One box of the group. */
export interface CheckboxOption<T = string> {
  label: string;
  value: T;
  /** Secondary text under the label. */
  hint?: string;
  disabled?: boolean;
}

let nextId = 0;

/**
 * Group of checkboxes whose value is the array of checked values, in the
 * order of `options`. For a single boolean use `shk-toggle mode="checkbox"`.
 *
 * Implements `FormValueControl<T[]>`, so it works with `[formField]`, and
 * `[(value)]` binds it to a signal. For "at least one" use `minLength(path, 1)`:
 * Signal Forms' `required` does not treat an empty array as empty.
 */
@Component({
  selector: 'shk-checkbox-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <fieldset
      class="shk-cbg"
      [disabled]="disabled()"
      [attr.aria-invalid]="showError() || null"
      (focusout)="onFocusOut($event)"
    >
      @if (label()) {
        <legend class="shk-cbg-legend">{{ label() }}</legend>
      }
      <div class="shk-cbg-list" [style.--shk-cbg-columns]="columns()">
        @for (opt of options(); track $index; let i = $index) {
          <label class="shk-cbg-item" [class.shk-cbg-item-disabled]="disabled() || opt.disabled">
            <input
              type="checkbox"
              class="shk-cbg-input"
              [id]="baseId + '-' + i"
              [checked]="isChecked(opt)"
              [disabled]="disabled() || opt.disabled"
              (change)="toggle(opt)"
            />
            <span class="shk-cbg-box" aria-hidden="true">
              <svg viewBox="0 0 12 12" fill="none">
                <path d="M2 6l3 3 5-5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </span>
            <span class="shk-cbg-text">
              <span class="shk-cbg-label">{{ opt.label }}</span>
              @if (opt.hint) {
                <span class="shk-cbg-hint">{{ opt.hint }}</span>
              }
            </span>
          </label>
        }
      </div>
      @if (showError() && errorText()) {
        <p class="shk-cbg-error" role="alert">{{ errorText() }}</p>
      }
    </fieldset>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-cbg {
        margin: 0;
        padding: 0;
        border: 0;
        min-width: 0;
      }
      .shk-cbg-legend {
        margin-bottom: 0.5rem;
        padding: 0;
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-cbg-list {
        display: grid;
        grid-template-columns: repeat(var(--shk-cbg-columns, 1), minmax(0, 1fr));
        gap: 0.5rem 1rem;
      }
      .shk-cbg-item {
        position: relative;
        display: flex;
        align-items: flex-start;
        gap: 0.5rem;
        cursor: pointer;
        user-select: none;
      }
      .shk-cbg-item-disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      /* Native input kept for keyboard, forms and screen readers; drawn by the box. */
      .shk-cbg-input {
        position: absolute;
        opacity: 0;
        width: 1rem;
        height: 1rem;
        margin: 0.125rem 0 0;
        pointer-events: none;
      }
      .shk-cbg-box {
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 1rem;
        height: 1rem;
        margin-top: 0.125rem;
        border: 2px solid var(--shk-surface-300);
        border-radius: 0.3rem;
        color: transparent;
        transition:
          background-color 0.15s ease,
          border-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .shk-cbg-box svg {
        width: 0.75rem;
        height: 0.75rem;
      }
      .shk-cbg-input:checked + .shk-cbg-box {
        background-color: var(--shk-primary-solid, var(--shk-primary-700));
        border-color: var(--shk-primary-600);
        color: #ffffff;
      }
      .shk-cbg-item:not(.shk-cbg-item-disabled):hover .shk-cbg-input:not(:checked) + .shk-cbg-box {
        border-color: var(--shk-primary-400);
      }
      .shk-cbg-input:focus-visible + .shk-cbg-box {
        box-shadow: 0 0 0 3px color-mix(in srgb, var(--shk-primary-500) 30%, transparent);
      }
      :host-context(.dark) .shk-cbg-box {
        border-color: var(--shk-surface-600);
      }
      .shk-cbg-text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .shk-cbg-label {
        font-size: 0.875rem;
        color: var(--shk-surface-700);
      }
      .shk-cbg-hint {
        font-size: 0.75rem;
        color: var(--shk-surface-500);
      }
      .shk-cbg-error {
        margin: 0.375rem 0 0;
        font-size: 0.75rem;
        color: var(--shk-error-600);
      }
    `,
  ],
})
export class CheckboxGroupComponent<T = string> implements FormValueControl<T[]> {
  /** Checked values. Two-way bindable; also the Signal Forms value. */
  value = model<T[]>([]);
  /** Boxes, in order. */
  options = input<CheckboxOption<T>[]>([]);
  /** Legend of the group (its accessible name). */
  label = input<string>('');
  /** Number of columns of the grid. */
  columns = input<number>(1);
  /** Disables every box (set by Signal Forms from `disabled()` rules). */
  disabled = input<boolean>(false);
  /** Validation errors (set by Signal Forms). */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Whether the field is invalid (set by Signal Forms). */
  invalid = input<boolean>(false);
  /** Whether the field was touched (set by Signal Forms). */
  touched = input<boolean>(false);
  /** Message per error kind (e.g. `{ minLength: 'Pick at least one' }`); falls back to the error's message. */
  errorMessages = input<{ [key: string]: string }>({});

  /** Emitted when focus leaves the group, so Signal Forms marks it as touched. */
  touch = output<void>();

  protected readonly baseId = `shk-cbg-${nextId++}`;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  protected readonly showError = computed(() => this.invalid() && this.touched());

  protected readonly errorText = computed(() => {
    const first = this.errors()[0];
    if (!first) return '';
    return this.errorMessages()[first.kind] ?? first.message ?? '';
  });

  protected isChecked(opt: CheckboxOption<T>): boolean {
    return this.value().some((v) => Object.is(v, opt.value));
  }

  /** Checks or unchecks a box; the value keeps the order of `options`. */
  toggle(opt: CheckboxOption<T>): void {
    if (this.disabled() || opt.disabled) return;
    const checked = new Set(this.value());
    if (checked.has(opt.value)) checked.delete(opt.value);
    else checked.add(opt.value);
    const ordered = this.options()
      .map((o) => o.value)
      .filter((v) => checked.has(v));
    // Values no longer in `options` are kept at the end instead of being lost.
    const extra = this.value().filter((v) => !this.options().some((o) => Object.is(o.value, v)));
    this.value.set([...ordered, ...extra]);
  }

  /** Marks as touched only when focus leaves the whole group. */
  protected onFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) this.touch.emit();
  }
}
