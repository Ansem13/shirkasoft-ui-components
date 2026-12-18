/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form, required } from '@angular/forms/signals';
import { Translation, TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { PriceInputComponent } from './price-input.component';

class FakeLoader implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}

@Component({
  imports: [PriceInputComponent, FormField],
  template: `<shk-price-input label="Base price" [formField]="f.price" />`,
})
class SignalHost {
  model = signal<{ price: number | null }>({ price: 80 });
  f = form(this.model);
}

@Component({
  imports: [PriceInputComponent, FormField],
  template: `<shk-price-input label="Required price" [formField]="f.price" />`,
})
class RequiredSignalHost {
  model = signal<{ price: number | null }>({ price: null });
  f = form(this.model, (p) => required(p.price));
}

async function render<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const input = el.querySelector<HTMLInputElement>('input')!;
  const cmp = fixture.debugElement.children[0].componentInstance as PriceInputComponent;
  return { fixture, host: fixture.componentInstance, el, input, cmp };
}

describe('PriceInputComponent', () => {
  beforeEach(() =>
    TestBed.configureTestingModule({
      providers: [
        provideTransloco({
          config: { availableLangs: ['en'], defaultLang: 'en', fallbackLang: 'en' },
          loader: FakeLoader,
        }),
      ],
    }),
  );

  it('keeps the loaded Signal Forms value instead of painting the initial 0', async () => {
    const { fixture, host, el, input, cmp } = await render(SignalHost);

    expect(cmp.value()).toBe(80);
    expect(input.value).toBe('80');
    expect(host.model().price).toBe(80);

    // Focusing and blurring must keep the loaded value (no data loss).
    input.dispatchEvent(new Event('focus'));
    fixture.detectChanges();
    expect(input.value).toBe('80');

    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(input.value).toBe('80');
    expect(host.model().price).toBe(80);
    expect(el.querySelector('input')).toBe(input);
  });

  it('stores 0 and null written through the ControlValueAccessor', async () => {
    const { fixture, cmp } = await render(SignalHost);

    cmp.writeValue(0);
    fixture.detectChanges();
    expect(cmp.value()).toBe(0);
    expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).value).toBe('0');

    cmp.writeValue(null);
    fixture.detectChanges();
    expect(cmp.value()).toBeNull();
    expect((fixture.nativeElement.querySelector('input') as HTMLInputElement).value).toBe('');
  });

  it('shows the asterisk and empty input for a required Signal Forms field with null value', async () => {
    const { fixture, el, input, cmp } = await render(RequiredSignalHost);
    const host = fixture.componentInstance as RequiredSignalHost;

    expect(cmp.value()).toBeNull();
    expect(input.value).toBe('');
    expect(el.querySelector('.shk-price-input-required')?.textContent).toBe('*');
    expect(input.getAttribute('aria-required')).toBe('true');

    // Touch the field: it becomes invalid and must show the red border / aria-invalid.
    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();

    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(el.querySelector('.shk-price-input-field-error')).toBeTruthy();
    expect(host.model().price).toBeNull();
  });

  it('clears the value to null when the user empties the input and blurs', async () => {
    const { fixture, host, input, cmp } = await render(SignalHost);

    // Simulate the user selecting all and deleting.
    input.value = '';
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
    expect(cmp.value()).toBeNull();
    expect(host.model().price).toBeNull();

    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(cmp.value()).toBeNull();
    expect(input.value).toBe('');
    expect(host.model().price).toBeNull();
  });

  it('keeps an explicit 0 value without confusing it with empty', async () => {
    const { fixture, el, input, cmp } = await render(SignalHost);

    cmp.writeValue(0);
    fixture.detectChanges();
    expect(cmp.value()).toBe(0);
    expect(input.value).toBe('0');

    input.dispatchEvent(new Event('blur'));
    fixture.detectChanges();
    expect(cmp.value()).toBe(0);
    expect(input.value).toBe('0');
  });
});
