import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { type FormValueControl, type ValidationError } from '@angular/forms/signals';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** One card of the list. */
export interface RadioCardOption<T = string> {
  value: T;
  /** Main line (also the accessible name of the card). */
  label: string;
  /** Secondary line under the label. */
  description?: string;
  disabled?: boolean;
  /** Free data for a custom card template. */
  data?: any;
}

let nextId = 0;

/**
 * Single choice from a list of cards: a radio group where each option is a
 * card with several lines (a contract with its hotels, number and dates).
 * Use it when the options are many or long; for 2-5 short choices use
 * `shk-segmented`.
 *
 * Implements `FormValueControl<T | null>`, so it works with `[formField]`, and
 * `[(value)]` binds it to a signal. Keyboard: arrows move and select (skipping
 * disabled cards), Home/End jump to the ends. `maxHeight` makes the list
 * scroll.
 *
 * The card shows `label` and `description` by default. For richer content,
 * project an `<ng-template let-option let-selected="selected">`.
 */
@Component({
  selector: 'shk-radio-cards',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet],
  template: `
    @if (label()) {
      <span class="shk-radio-cards-label" [id]="labelId">{{ label() }}</span>
    }
    <div
      class="shk-radio-cards"
      role="radiogroup"
      [style.max-height]="maxHeight()"
      [class.shk-radio-cards-scroll]="!!maxHeight()"
      [attr.aria-labelledby]="label() ? labelId : null"
      [attr.aria-label]="!label() ? ariaLabel() || null : null"
      [attr.aria-disabled]="disabled() || null"
      [attr.aria-invalid]="showError() || null"
    >
      @for (opt of options(); track $index; let i = $index) {
        @let selected = isSelected(opt);
        <button
          type="button"
          role="radio"
          class="shk-radio-card"
          [class.shk-radio-card-active]="selected"
          [attr.aria-checked]="selected"
          [attr.aria-label]="opt.label"
          [attr.tabindex]="i === focusIndex() ? 0 : -1"
          [disabled]="disabled() || opt.disabled"
          (click)="select(opt)"
          (keydown)="onKeydown($event, i)"
          (blur)="onBlur($event)"
        >
          <span class="shk-radio-card-dot" aria-hidden="true"></span>
          <span class="shk-radio-card-body">
            @if (cardTemplate(); as tpl) {
              <ng-container *ngTemplateOutlet="tpl; context: { $implicit: opt, selected }" />
            } @else {
              <span class="shk-radio-card-title">{{ opt.label }}</span>
              @if (opt.description) {
                <span class="shk-radio-card-description">{{ opt.description }}</span>
              }
            }
          </span>
        </button>
      }
    </div>
    @if (showError() && errorText()) {
      <p class="shk-radio-cards-error" role="alert">{{ errorText() }}</p>
    }
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }
      .shk-radio-cards-label {
        font-size: 0.875rem;
        font-weight: 500;
        color: var(--shk-surface-700);
      }
      .shk-radio-cards {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
      }
      .shk-radio-cards-scroll {
        overflow-y: auto;
        padding-right: 0.25rem;
      }
      .shk-radio-card {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        width: 100%;
        padding: 0.75rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.5rem;
        background-color: #ffffff;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
        transition:
          border-color 0.15s ease,
          background-color 0.15s ease,
          box-shadow 0.15s ease;
      }
      .shk-radio-card:hover:not(:disabled):not(.shk-radio-card-active) {
        border-color: var(--shk-primary-300);
      }
      .shk-radio-card:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--shk-primary-500) 55%, transparent);
      }
      .shk-radio-card:disabled {
        opacity: 0.55;
        cursor: not-allowed;
      }
      .shk-radio-card-active {
        border-color: var(--shk-primary-500);
        background-color: color-mix(in srgb, var(--shk-primary-500) 8%, transparent);
      }
      :host-context(.dark) .shk-radio-card {
        background-color: var(--shk-surface-50);
      }
      :host-context(.dark) .shk-radio-card-active {
        background-color: color-mix(in srgb, var(--shk-primary-500) 14%, var(--shk-surface-50));
      }
      :host-context(.dark) .shk-radio-card-active .shk-radio-card-dot {
        border-color: var(--shk-primary-400);
      }
      .shk-radio-card-dot {
        flex-shrink: 0;
        width: 1rem;
        height: 1rem;
        margin-top: 0.125rem;
        border: 2px solid var(--shk-surface-300);
        border-radius: 9999px;
        transition: border 0.15s ease;
      }
      .shk-radio-card-active .shk-radio-card-dot {
        border: 5px solid var(--shk-primary-600);
      }
      .shk-radio-card-body {
        display: flex;
        flex: 1 1 auto;
        min-width: 0;
        flex-direction: column;
        gap: 0.125rem;
      }
      .shk-radio-card-title {
        font-size: 0.875rem;
        font-weight: 600;
        color: var(--shk-surface-800);
        overflow-wrap: anywhere;
      }
      .shk-radio-card-description {
        font-size: 0.75rem;
        color: var(--shk-surface-600);
        overflow-wrap: anywhere;
      }
      .shk-radio-cards-error {
        margin: 0;
        font-size: 0.75rem;
        color: var(--shk-error-600);
      }
    `,
  ],
})
export class RadioCardsComponent<T = string> implements FormValueControl<T | null> {
  /** Selected value. Two-way bindable; also the Signal Forms value. */
  value = model<T | null>(null);
  /** Cards, in order. */
  options = input<RadioCardOption<T>[]>([]);
  /** Visible label above the list (also its accessible name). */
  label = input<string>('');
  /** Accessible name when there is no visible label. */
  ariaLabel = input<string>('');
  /** Maximum height (CSS value); beyond it the list scrolls. */
  maxHeight = input<string | null>(null);
  /** Disables every card (set by Signal Forms from `disabled()` rules). */
  disabled = input<boolean>(false);
  /** Validation errors (set by Signal Forms). */
  errors = input<readonly ValidationError.WithOptionalFieldTree[]>([]);
  /** Whether the field is invalid (set by Signal Forms). */
  invalid = input<boolean>(false);
  /** Whether the field was touched (set by Signal Forms). */
  touched = input<boolean>(false);
  /** Message per error kind (e.g. `{ required: 'Pick a contract' }`); falls back to the error's message. */
  errorMessages = input<{ [key: string]: string }>({});

  /** Emitted when focus leaves the list, so Signal Forms marks it as touched. */
  touch = output<void>();

  /** Optional card template: `<ng-template let-option let-selected="selected">`. */
  protected readonly cardTemplate = contentChild(TemplateRef);

  protected readonly labelId = `shk-radio-cards-label-${nextId++}`;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Card that takes the Tab stop: the selected one, or the first enabled. */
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

  protected isSelected(opt: RadioCardOption<T>): boolean {
    return Object.is(opt.value, this.value());
  }

  /** Selects a card (unless it or the list is disabled). */
  select(opt: RadioCardOption<T>): void {
    if (this.disabled() || opt.disabled || this.isSelected(opt)) return;
    this.value.set(opt.value);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    const opts = this.options();
    let target = -1;
    switch (event.key) {
      case 'ArrowDown':
      case 'ArrowRight':
        target = this.nextEnabled(index, 1);
        break;
      case 'ArrowUp':
      case 'ArrowLeft':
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
    const card = this.host.nativeElement.querySelectorAll<HTMLButtonElement>('.shk-radio-card')[target];
    card?.focus();
    card?.scrollIntoView?.({ block: 'nearest' });
  }

  /** Marks as touched only when focus leaves the whole list. */
  protected onBlur(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) this.touch.emit();
  }

  /** Next enabled card from `from` in `step` direction, wrapping around. */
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
