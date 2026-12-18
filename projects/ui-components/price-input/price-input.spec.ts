/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form } from '@angular/forms/signals';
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

async function render() {
  const fixture = TestBed.createComponent(SignalHost);
  fixture.detectChanges();
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const input = el.querySelector<HTMLInputElement>('input')!;
  return { fixture, host: fixture.componentInstance, el, input };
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
    const { fixture, host, el, input } = await render();
    const cmp = fixture.debugElement.children[0].componentInstance as PriceInputComponent;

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
    const { fixture } = await render();
    const cmp = fixture.debugElement.children[0].componentInstance as PriceInputComponent;

    cmp.writeValue(0);
    fixture.detectChanges();
    expect(cmp.value()).toBe(0);

    cmp.writeValue(null);
    fixture.detectChanges();
    expect(cmp.value()).toBeNull();
  });
});
