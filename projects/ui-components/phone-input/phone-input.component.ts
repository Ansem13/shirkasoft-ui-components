import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  computed,
  effect,
  forwardRef,
  inject,
  input,
  model,
  signal,
  untracked,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { SHK_FIELD_STYLES, ShkValueControl } from 'shirkasoft-ui-components/utils';
import { PHONE_COUNTRIES, type PhoneCountry, countryFlag, isValidPhone, parsePhone } from './countries';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

let nextPhoneId = 0;

/**
 * Phone number with a country selector. The value is the number in E.164
 * (`+34600111222`) or `null` while empty, ready to store or send.
 *
 * ```html
 * <shk-phone-input label="Mobile" defaultCountry="ES" [formField]="f.phone" />
 * ```
 *
 * Validate it with `isValidPhone()` (e.g. in a Signal Forms `validate()`);
 * the control also marks a number that is too short or too long once
 * touched. Country names follow `locale` (default: the page language).
 */
@Component({
  selector: 'shk-phone-input',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => PhoneInputComponent), multi: true }],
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
      class="shk-control shk-field-box shk-phone"
      [class.shk-control-disabled]="isDisabled()"
      [attr.aria-invalid]="showInvalid() || null"
    >
      <span class="shk-phone-country">
        <span class="shk-phone-flag" aria-hidden="true">{{ flag() }}</span>
        <span class="shk-phone-dial" aria-hidden="true">+{{ country().dial }}</span>
        <svg class="shk-phone-caret" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        <select
          class="shk-phone-select"
          [attr.aria-label]="countryLabel()"
          [disabled]="isDisabled() || readonly()"
          (change)="onCountry($event)"
          (blur)="onBlur($event)"
        >
          @for (c of options(); track c.iso) {
            <!-- [selected] per option: a [value] on the select runs before the options exist. -->
            <option [value]="c.iso" [selected]="c.iso === country().iso">{{ c.name }} (+{{ c.dial }})</option>
          }
        </select>
      </span>
      <input
        class="shk-field-input"
        type="tel"
        inputmode="tel"
        autocomplete="tel-national"
        [id]="inputId"
        [value]="national()"
        [placeholder]="placeholder()"
        [disabled]="isDisabled()"
        [readOnly]="readonly()"
        [attr.aria-label]="!label() ? ariaLabel() || null : null"
        [attr.aria-required]="required() || null"
        [attr.aria-invalid]="showInvalid() || null"
        [attr.aria-describedby]="messageId"
        (input)="onInput($event)"
        (blur)="onBlur($event)"
      />
    </div>
    <div [id]="messageId">
      @if (message(); as m) {
        <p class="shk-field-error" role="alert">{{ m }}</p>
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
      .shk-phone {
        overflow: hidden;
      }
      .shk-phone-country {
        position: relative;
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        gap: 0.375rem;
        align-self: stretch;
        padding: 0 0.5rem 0 0.75rem;
        border-right: 1px solid var(--shk-surface-200);
        color: var(--shk-surface-700);
      }
      .shk-phone-country:focus-within {
        color: var(--shk-primary-700);
      }
      .shk-phone-flag {
        font-size: 1.125rem;
        line-height: 1;
      }
      .shk-phone-dial {
        font-variant-numeric: tabular-nums;
      }
      .shk-phone-caret {
        width: 0.875rem;
        height: 0.875rem;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        opacity: 0.6;
      }
      /* Native select over the flag: accessible list, keyboard and mobile picker for free. */
      .shk-phone-select {
        position: absolute;
        inset: 0;
        width: 100%;
        opacity: 0;
        cursor: pointer;
        font-size: 1rem;
      }
      .shk-phone-select:disabled {
        cursor: not-allowed;
      }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .shk-phone-country:focus-within,
      .dark .shk-phone-country:focus-within {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class PhoneInputComponent extends ShkValueControl<string | null> {
  private readonly labels = inject(ShkLabels);
  private readonly document = inject(DOCUMENT);

  /** Number in E.164 (`+34600111222`), or `null` when empty. */
  value = model<string | null>(null);
  /** Country selected while the value is empty (ISO code). */
  defaultCountry = input<string>('US');
  /** Limits the list to these ISO codes. */
  countries = input<readonly string[]>([]);
  /** ISO codes shown first in the list. */
  preferredCountries = input<readonly string[]>([]);
  placeholder = input<string>('');
  /** Language of the country names; default: `<html lang>` or the browser's. */
  locale = input<string>('');

  protected readonly inputId = `shk-phone-${++nextPhoneId}`;
  protected readonly messageId = `${this.inputId}-message`;
  protected readonly countryLabel = computed(() => this.labels.t('phone.country'));

  /** Country chosen by the user; the value's country wins when it has one. */
  private readonly pickedIso = signal<string | null>(null);
  /** Digits typed, kept as typed (spaces, dashes) while the value matches them. */
  private readonly typed = signal<string>('');

  private readonly available = computed<readonly PhoneCountry[]>(() => {
    const only = this.countries().map((c) => c.toUpperCase());
    return only.length ? PHONE_COUNTRIES.filter((c) => only.includes(c.iso)) : PHONE_COUNTRIES;
  });

  private readonly parsed = computed(() =>
    parsePhone(this.value(), this.available(), this.pickedIso() ?? this.defaultCountry().toUpperCase()),
  );

  protected readonly country = computed<PhoneCountry>(() => {
    const list = this.available();
    const iso = this.pickedIso() ?? this.defaultCountry().toUpperCase();
    const fromValue = this.parsed().country;
    return fromValue ?? list.find((c) => c.iso === iso) ?? list[0] ?? { iso: 'US', dial: '1' };
  });

  protected readonly flag = computed(() => countryFlag(this.country().iso));

  /** Text in the input: what the user typed while it still matches the value. */
  protected readonly national = computed(() => {
    const typed = this.typed();
    const digits = this.parsed().national;
    return typed.replace(/\D/g, '') === digits ? typed : digits;
  });

  protected readonly options = computed(() => {
    const names = this.displayNames();
    const preferred = this.preferredCountries().map((c) => c.toUpperCase());
    const named = this.available().map((c) => ({ ...c, name: names?.of(c.iso) ?? c.iso }));
    const rank = (iso: string) => {
      const i = preferred.indexOf(iso);
      return i < 0 ? preferred.length : i;
    };
    return named.sort((a, b) => rank(a.iso) - rank(b.iso) || a.name.localeCompare(b.name));
  });

  private readonly displayNames = computed(() => {
    const locale =
      this.locale() || this.document.documentElement.lang || globalThis.navigator?.language || 'en';
    try {
      return new Intl.DisplayNames([locale, 'en'], { type: 'region' });
    } catch {
      return null;
    }
  });

  protected readonly showInvalid = computed(
    () => (this.invalid() && this.wasTouched()) || this.badNumber(),
  );

  /** Too short or too long, once touched (independent of the form validators). */
  private readonly badNumber = computed(
    () => this.wasTouched() && this.value() !== null && !isValidPhone(this.value()),
  );

  protected readonly message = computed(
    () => this.errorText() || (this.badNumber() ? this.labels.t('phone.invalid') : ''),
  );

  constructor() {
    super();
    // A value set from outside that matches no country keeps the picked one.
    effect(() => {
      const c = this.parsed().country;
      if (c) untracked(() => this.pickedIso.set(c.iso));
    });
  }

  protected onInput(event: Event): void {
    const text = (event.target as HTMLInputElement).value.replace(/[^\d\s().-]/g, '');
    this.typed.set(text);
    this.commit(this.compose(this.country(), text));
  }

  protected onCountry(event: Event): void {
    const iso = (event.target as HTMLSelectElement).value;
    const country = this.available().find((c) => c.iso === iso);
    if (!country) return;
    this.pickedIso.set(iso);
    this.commit(this.compose(country, this.national()));
  }

  /** Touched when the focus leaves the whole control. */
  protected onBlur(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    const box = (event.target as HTMLElement).closest('.shk-phone');
    if (!next || !box?.contains(next)) this.markTouched();
  }

  private compose(country: PhoneCountry, national: string): string | null {
    const digits = national.replace(/\D/g, '');
    return digits ? `+${country.dial}${digits}` : null;
  }
}
