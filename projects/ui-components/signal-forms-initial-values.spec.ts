/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form } from '@angular/forms/signals';
import { By } from '@angular/platform-browser';
import { Translation, TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { DatePickerComponent } from './date-picker/date-picker.component';
import { SelectComponent } from './select/select.component';
import { TextFieldComponent } from './text-field/text-field.component';
import { ToggleComponent } from './toggle/toggle.component';

class FakeLoader implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}

@Component({
  imports: [TextFieldComponent, SelectComponent, DatePickerComponent, ToggleComponent, FormField],
  template: `
    <shk-text-field label="Name" [formField]="f.name" />
    <shk-select label="Country" [options]="options" [formField]="f.country" />
    <shk-date-picker label="Start" [formField]="f.start" />
    <shk-toggle label="Active" [formField]="f.active" />
  `,
})
class SignalHost {
  options = [{ label: 'Mexico', value: 'mx' }];
  model = signal({
    name: 'Ana',
    country: 'mx',
    start: '2026-03-10',
    active: true,
  });
  f = form(this.model);
}

describe('CVA controls with Signal Forms initial values', () => {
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

  it('keeps the initial value in text-field, select, date-picker and toggle', async () => {
    const fixture = TestBed.createComponent(SignalHost);
    fixture.detectChanges();
    await fixture.whenStable();
    const el: HTMLElement = fixture.nativeElement;

    const text = fixture.debugElement.query(By.directive(TextFieldComponent))
      .componentInstance as TextFieldComponent;
    const select = fixture.debugElement.query(By.directive(SelectComponent))
      .componentInstance as SelectComponent;
    const date = fixture.debugElement.query(By.directive(DatePickerComponent))
      .componentInstance as DatePickerComponent;
    const toggle = fixture.debugElement.query(By.directive(ToggleComponent))
      .componentInstance as ToggleComponent;

    expect(text.value()).toBe('Ana');
    expect(el.querySelector<HTMLInputElement>('shk-text-field input')?.value).toBe('Ana');

    expect(select.value()).toBe('mx');
    expect(el.querySelector('shk-select')?.textContent).toContain('Mexico');

    expect(date.value()).toBe('2026-03-10');
    expect(el.querySelector<HTMLInputElement>('shk-date-picker input')?.value).toContain('2026');

    expect(toggle.checked()).toBe(true);
    expect(
      el.querySelector('shk-toggle [role="switch"]')?.getAttribute('aria-checked'),
    ).toBe('true');
  });
});
