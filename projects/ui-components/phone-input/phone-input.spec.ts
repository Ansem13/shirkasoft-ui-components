/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { isValidPhone, parsePhone, PHONE_COUNTRIES } from './countries';
import { PhoneInputComponent } from './phone-input.component';

@Component({
  imports: [PhoneInputComponent],
  template: `<shk-phone-input label="Mobile" defaultCountry="ES" [(value)]="phone" />`,
})
class Host {
  phone = signal<string | null>(null);
}

describe('Phone input', () => {
  it('parses E.164 numbers, preferring the selected country for shared codes', () => {
    expect(parsePhone('+34600111222', PHONE_COUNTRIES)).toEqual({
      country: { iso: 'ES', dial: '34' },
      national: '600111222',
    });
    expect(parsePhone('+15551234567', PHONE_COUNTRIES, 'CA').country?.iso).toBe('CA');
    expect(isValidPhone('+34600111222')).toBe(true);
    expect(isValidPhone('+3460')).toBe(false);
  });

  it('writes the value in E.164 and follows a value set from outside', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector<HTMLInputElement>('input[type="tel"]')!;
    const select = el.querySelector<HTMLSelectElement>('select')!;
    expect(select.value).toBe('ES');
    expect(select.getAttribute('aria-label')).toBe('Country');

    input.value = '600 11 12 22';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.phone()).toBe('+34600111222');
    expect(input.value).toBe('600 11 12 22');

    fixture.componentInstance.phone.set('+5215512345678');
    await fixture.whenStable();
    expect(select.value).toBe('MX');
    expect(input.value).toBe('15512345678');

    input.value = '';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.phone()).toBeNull();
  });
});
