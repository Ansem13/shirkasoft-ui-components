import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  forwardRef,
  inject,
  input,
  model,
  output,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { SHK_FIELD_STYLES, ShkValueControl } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type OtpMode = 'numeric' | 'alphanumeric';

let nextOtpId = 0;

/**
 * One-time code in separate boxes (SMS or authenticator codes). The value is
 * the code as a string.
 *
 * ```html
 * <shk-otp-input label="Verification code" [length]="6" (completed)="verify($event)" [(value)]="code" />
 * ```
 *
 * Typing moves to the next box, Backspace to the previous one, and pasting
 * fills them all. The first box has `autocomplete="one-time-code"`, so phones
 * offer the code received by SMS.
 */
@Component({
  selector: 'shk-otp-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => OtpInputComponent), multi: true }],
  template: `
    @if (label()) {
      <span class="shk-field-label" [id]="labelId">
        {{ label() }}
        @if (required()) {
          <span class="shk-field-required" aria-hidden="true">*</span>
        }
      </span>
    }
    <div
      class="shk-otp"
      role="group"
      [attr.aria-labelledby]="label() ? labelId : null"
      [attr.aria-label]="!label() ? ariaLabel() || null : null"
    >
      @for (i of slots(); track i) {
        @if (separatorAfter() && i === separatorAfter()) {
          <span class="shk-otp-separator" aria-hidden="true">–</span>
        }
        <input
          class="shk-control shk-otp-box"
          [attr.type]="mask() ? 'password' : 'text'"
          [attr.inputmode]="mode() === 'numeric' ? 'numeric' : 'text'"
          [attr.autocomplete]="i === 0 ? 'one-time-code' : 'off'"
          [attr.maxlength]="i === 0 ? length() : 1"
          [attr.aria-label]="digitLabel(i)"
          [attr.aria-invalid]="showError() || null"
          [value]="chars()[i] ?? ''"
          [disabled]="isDisabled()"
          [readOnly]="readonly()"
          (input)="onInput($event, i)"
          (keydown)="onKeydown($event, i)"
          (paste)="onPaste($event, i)"
          (focus)="select($event)"
          (blur)="onBlur($event)"
        />
      }
    </div>
    @if (errorText(); as e) {
      <p class="shk-field-error" role="alert">{{ e }}</p>
    } @else if (hint()) {
      <p class="shk-field-hint">{{ hint() }}</p>
    }
  `,
  styles: [
    SHK_FIELD_STYLES +
      `
      :host {
        display: block;
      }
      .shk-otp {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }
      .shk-otp-box {
        width: 2.75rem;
        height: 3rem;
        box-sizing: border-box;
        padding: 0;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.5rem;
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-900);
        font: inherit;
        font-size: 1.25rem;
        font-weight: 600;
        text-align: center;
        font-variant-numeric: tabular-nums;
        caret-color: var(--shk-primary-500);
      }
      .shk-otp-separator {
        color: var(--shk-surface-500);
      }
    `,
  ],
})
export class OtpInputComponent extends ShkValueControl<string> {
  private readonly labels = inject(ShkLabels);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** The code typed so far. */
  value = model<string>('');
  /** Number of characters. */
  length = input<number>(6);
  /** Digits only, or letters and digits (stored in upper case). */
  mode = input<OtpMode>('numeric');
  /** Hides the characters like a password. */
  mask = input<boolean>(false);
  /** Shows a dash before this box (e.g. 3 for "123–456"); 0 = none. */
  separatorAfter = input<number>(0);

  /** Emitted with the code when every box is filled. */
  completed = output<string>();

  protected readonly labelId = `shk-otp-${++nextOtpId}`;
  protected readonly slots = computed(() => Array.from({ length: Math.max(1, this.length()) }, (_, i) => i));
  protected readonly chars = computed(() => Array.from(this.value() ?? ''));
  protected readonly showError = computed(() => !!this.errorText());

  protected digitLabel(i: number): string {
    return this.labels.t('otp.digit', { index: i + 1, total: this.length() });
  }

  protected select(event: FocusEvent): void {
    (event.target as HTMLInputElement).select();
  }

  protected onInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const typed = this.clean(input.value);
    if (!typed) {
      input.value = this.chars()[index] ?? '';
      return;
    }
    // One character, or the whole code at once (autofill on the first box).
    this.fill(typed, index);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    switch (event.key) {
      case 'Backspace': {
        event.preventDefault();
        const chars = this.chars();
        if (chars[index]) this.setChars(chars.slice(0, index).concat(chars.slice(index + 1)));
        else if (index > 0) {
          this.setChars(chars.slice(0, index - 1).concat(chars.slice(index)));
          this.focusBox(index - 1);
        }
        break;
      }
      case 'ArrowLeft':
        event.preventDefault();
        this.focusBox(index - 1);
        break;
      case 'ArrowRight':
        event.preventDefault();
        this.focusBox(index + 1);
        break;
      case 'Home':
        event.preventDefault();
        this.focusBox(0);
        break;
      case 'End':
        event.preventDefault();
        this.focusBox(this.length() - 1);
        break;
    }
  }

  protected onPaste(event: ClipboardEvent, index: number): void {
    const text = this.clean(event.clipboardData?.getData('text') ?? '');
    event.preventDefault();
    if (text) this.fill(text, text.length >= this.length() ? 0 : index);
  }

  protected onBlur(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (!next || !this.host.nativeElement.contains(next)) this.markTouched();
  }

  /** Writes `text` from box `index` on and moves the focus after it. */
  private fill(text: string, index: number): void {
    // The code has no holes: typing past the end goes to the first empty box.
    const at = Math.min(index, this.chars().length);
    const before = this.chars().slice(0, at);
    const rest = this.chars().slice(at + text.length);
    this.setChars(before.concat(Array.from(text), rest));
    this.focusBox(Math.min(at + text.length, this.length() - 1));
  }

  private setChars(chars: string[]): void {
    // Keep it contiguous: the code never has holes.
    const code = chars.join('').slice(0, this.length());
    this.commit(code);
    if (code.length === this.length()) this.completed.emit(code);
  }

  private focusBox(index: number): void {
    const boxes = this.host.nativeElement.querySelectorAll<HTMLInputElement>('.shk-otp-box');
    const target = boxes[Math.max(0, Math.min(index, boxes.length - 1))];
    target?.focus();
  }

  private clean(text: string): string {
    const pattern = this.mode() === 'numeric' ? /[^0-9]/g : /[^0-9a-zA-Z]/g;
    const cleaned = text.replace(pattern, '');
    return this.mode() === 'numeric' ? cleaned : cleaned.toUpperCase();
  }
}
