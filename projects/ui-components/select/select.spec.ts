/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { FormField, form, required } from '@angular/forms/signals';
import { Translation, TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { SelectComponent, type SelectOption } from './select.component';

class FakeLoader implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}

const COUNTRIES: SelectOption[] = [
  { label: 'Mexico', value: 'mx' },
  { label: 'Spain', value: 'es' },
];

@Component({
  imports: [SelectComponent],
  template: `
    <shk-select
      label="Countries"
      [options]="options"
      [multiple]="true"
      [control]="ctrl"
    />
  `,
})
class ReactiveMultipleHost {
  options = COUNTRIES;
  ctrl = new FormControl<string[]>([], (c) =>
    c.value?.length ? null : { required: true },
  );
}

@Component({
  imports: [SelectComponent, FormField],
  template: `<shk-select label="Country" [options]="options" [formField]="f.country" />`,
})
class SignalHost {
  options = COUNTRIES;
  model = signal<{ country: string | null }>({ country: null });
  f = form(this.model, (p) => required(p.country));
}

async function render<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const trigger = el.querySelector<HTMLElement>('[role="combobox"]')!;
  const options = () =>
    Array.from(document.querySelectorAll<HTMLElement>('.shk-select-option'));
  return { fixture, host: fixture.componentInstance, el, trigger, options };
}

describe('SelectComponent', () => {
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

  it('updates a bound FormControl in multiple mode and clears the required error', async () => {
    const { fixture, host, el, trigger, options } = await render(ReactiveMultipleHost);

    host.ctrl.markAsTouched();
    host.ctrl.updateValueAndValidity();
    fixture.detectChanges();
    expect(el.querySelector('.shk-select-required')).toBeTruthy();
    expect(el.querySelector('.shk-select-errors')).toBeTruthy();

    trigger.click();
    fixture.detectChanges();
    options()[0].click();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(host.ctrl.value).toEqual(['mx']);
    expect(host.ctrl.valid).toBe(true);
    expect(el.querySelector('.shk-select-errors')).toBeFalsy();
  });

  it('shows the asterisk for a Signal Forms required() field without a template binding', async () => {
    const { el } = await render(SignalHost);
    expect(el.querySelector('.shk-select-required')?.textContent).toBe('*');
  });
});
