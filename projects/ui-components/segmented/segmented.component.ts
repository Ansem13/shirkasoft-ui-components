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
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** One choice of the segmented control. */
export interface SegmentedOption<T = string> {
  label: string;
  value: T;
  /** Optional icon: registered name or `IconNode` data. */
  icon?: string | any;
  disabled?: boolean;
}

export type SegmentedSize = 'small' | 'medium';

let nextId = 0;

/**
 * Segmented control: a row of mutually exclusive options (a radio group that
 * looks like joined buttons). Use it for 2-5 short choices that change what
 * the form shows, such as a mode or a unit.
 *
 * Implements `FormValueControl<T | null>`, so it works with `[formField]`, and
 * `[(value)]` binds it to a signal. Keyboard: arrows move and select (skipping
 * disabled options), Home/End jump to the ends.
 */
@Component({
  selector: 'shk-segmented',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  template: `
    @if (label()) {
      <span class="shk-segmented-label" [id]="labelId">{{ label() }}</span>
    }
    <div
      class="shk-segmented"
      role="radiogroup"
      [class.shk-segmented-sm]="size() === 'small'"
      [class.shk-segmented-block]="fullWidth()"
      [class.shk-segmented-invalid]="showError()"
      [attr.aria-labelledby]="label() ? labelId : null"
      [attr.aria-label]="!label() ? ariaLabel() || null : null"
      [attr.aria-disabled]="disabled() || null"
      [attr.aria-invalid]="showError() || null"
    >
      @for (opt of options(); track $index; let i = $index) {
        <button
          type="button"
          role="radio"
          class="shk-segmented-option"
          [class.shk-segmented-active]="isSelected(opt)"
          [attr.aria-checked]="isSelected(opt)"
          [attr.tabindex]="i === focusIndex() ? 0 : -1"
          [disabled]="disabled() || opt.disabled"
          (click)="select(opt)"
          (keydown)="onKeydown($event, i)"
          (blur)="onBlur($event)"
        >
          @if (opt.icon) {
            <svg [shkIcon]="getIcon(opt.icon)" class="shk-segmented-icon"></svg>
          }
          <span>{{ opt.label }}</span>
        </button>
      }
    </div>
    @if (showError() && errorText()) {
      <p class="shk-segmented-error" role="alert">{{ errorText() }}</p>
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      :host:has(.shk-segmented-block) {
        display: flex;
      }
      .shk-segmented-label {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-segmented {
        display: inline-flex;
        gap: 0.125rem;
        padding: 0.125rem;
        border-radius: 0.5rem;
        border: 1px solid var(--shk-surface-200);
        background-color: var(--shk-surface-100);
      }
      .shk-segmented-block {
        display: flex;
      }
      .shk-segmented-block .shk-segmented-option {
        flex: 1 1 0;
      }
      .shk-segmented-invalid {
        border-color: var(--shk-error-500);
      }
      .shk-segmented-option {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.375rem;
        padding: 0.375rem 0.75rem;
        border: 0;
        border-radius: 0.375rem;
        background: transparent;
        color: var(--shk-surface-600);
        font-size: 0.875rem;
        font-weight: 500;
        line-height: 1.25rem;
        white-space: nowrap;
        cursor: pointer;
        transition:
          background-color 0.15s ease,
          color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .shk-segmented-sm .shk-segmented-option {
        padding: 0.25rem 0.625rem;
        font-size: 0.75rem;
        line-height: 1rem;
      }
      .shk-segmented-option:hover:not(:disabled):not(.shk-segmented-active) {
        color: var(--shk-surface-800);
      }
      .shk-segmented-option:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--shk-primary-500) 55%, transparent);
      }
      .shk-segmented-option:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
      .shk-segmented-active {
        background-color: #ffffff;
        color: var(--shk-primary-700);
        font-weight: 600;
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
      }
      /* Dark: the surface scale is inverted (700 is light), so the raised
         pill uses 200 over the 100 track. */
      :host-context(.dark) .shk-segmented-active {
        background-color: var(--shk-surface-200);
        color: var(--shk-primary-300);
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.4);
      }
      .shk-segmented-icon {
        width: 1rem;
        height: 1rem;
        flex-shrink: 0;
      }
      .shk-segmented-sm .shk-segmented-icon {
        width: 0.875rem;
        height: 0.875rem;
      }
      .shk-segmented-error {
        margin: 0;
        font-size: 0.75rem;
        color: var(--shk-error-600);
      }
    `,
  ],
})
export class SegmentedComponent<T = string> implements FormValueControl<T | null> {
  /** Selected value. Two-way bindable; also the Signal Forms value. */
  value = model<T | null>(null);
  /** Choices, in order. */
  options = input<SegmentedOption<T>[]>([]);
  /** Visible label above the control (also its accessible name). */
  label = input<string>('');
  /** Accessible name when there is no visible label. */
  ariaLabel = input<string>('');
  /** Size variant. */
  size = input<SegmentedSize>('medium');
  /** Stretches the control and its options to the full width. */
  fullWidth = input<boolean>(false);
  /** Disables every option (set by Signal Forms from `disabled()` rules). */
  disabled = input<boolean>(false);
  /** Validation errors (set by Signal Forms). */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Whether the field is invalid (set by Signal Forms). */
  invalid = input<boolean>(false);
  /** Whether the field was touched (set by Signal Forms). */
  touched = input<boolean>(false);
  /** Message per error kind (e.g. `{ required: 'Pick a mode' }`); falls back to the error's message. */
  errorMessages = input<{ [key: string]: string }>({});

  /** Emitted when focus leaves the control, so Signal Forms marks it as touched. */
  touch = output<void>();

  protected readonly getIcon = getIcon;
  protected readonly labelId = `shk-segmented-label-${nextId++}`;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Option that takes the Tab stop: the selected one, or the first enabled. */
  protected readonly focusIndex = computed(() => {
    const opts = this.options();
    const selected = opts.findIndex((o) => this.isSelected(o));
    if (selected >= 0) return selected;
    return Math.max(0, opts.findIndex((o) => !o.disabled));
  });

  protected readonly showError = computed(() => this.invalid() && this.touched());

  protected readonly errorText = computed(() => {
    const first = this.errors()[0];
    if (!first) return '';
    return this.errorMessages()[first.kind] ?? first.message ?? '';
  });

  protected isSelected(opt: SegmentedOption<T>): boolean {
    return Object.is(opt.value, this.value());
  }

  /** Selects an option (unless it or the control is disabled). */
  select(opt: SegmentedOption<T>): void {
    if (this.disabled() || opt.disabled || this.isSelected(opt)) return;
    this.value.set(opt.value);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    const opts = this.options();
    let target = -1;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        target = this.nextEnabled(index, 1);
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        target = this.nextEnabled(index, -1);
        break;
      case 'Home':
        target = this.nextEnabled(-1, 1);
        break;
      case 'End':
        target = this.nextEnabled(opts.length, -1);
        break;
      default:
        return;
    }
    event.preventDefault();
    if (target < 0) return;
    this.select(opts[target]);
    this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.shk-segmented-option')[target]?.focus();
  }

  /** Marks as touched only when focus leaves the whole group. */
  protected onBlur(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) this.touch.emit();
  }

  /** Next enabled option from `from` in `step` direction, wrapping around. */
  private nextEnabled(from: number, step: 1 | -1): number {
    const opts = this.options();
    const n = opts.length;
    for (let k = 1; k <= n; k++) {
      const i = (((from + step * k) % n) + n) % n;
      if (!opts[i].disabled) return i;
    }
    return -1;
  }
}
