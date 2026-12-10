/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { FormField, form, required } from '@angular/forms/signals';
import { Translation, TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { DatePickerComponent, type DateRangeValue } from './date-picker.component';
import { DateRangePickerComponent } from './date-range-picker.component';

class FakeLoader implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}

@Component({
  imports: [DateRangePickerComponent],
  template: `<shk-date-range-picker [(value)]="range" />`,
})
class SignalHost {
  range = signal<DateRangeValue | null>({ start: '2026-03-01', end: '2026-03-10' });
}

@Component({
  imports: [DateRangePickerComponent, FormField],
  template: `<shk-date-range-picker [formField]="f.period" />`,
})
class FormHost {
  model = signal<{ period: DateRangeValue | null }>({ period: null });
  f = form(this.model, (p) => required(p.period));
}

async function render<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();
  const picker = fixture.debugElement.query(By.directive(DatePickerComponent))
    .componentInstance as DatePickerComponent;
  return { fixture, host: fixture.componentInstance, picker };
}

describe('DateRangePickerComponent', () => {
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

  it('shows the initial range of a bound signal', async () => {
    const { picker } = await render(SignalHost);
    expect(picker.value()).toBe('2026-03-01|2026-03-10');
  });

  it('writes the picked range back as { start, end }', async () => {
    const { fixture, host, picker } = await render(SignalHost);
    picker.rangeStart.set('2026-04-02');
    picker.rangeEnd.set('2026-04-05');
    picker.apply();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(host.range()).toEqual({ start: '2026-04-02', end: '2026-04-05' });
  });

  it('clears to null', async () => {
    const { fixture, host, picker } = await render(SignalHost);
    picker.clear();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(host.range()).toBeNull();
  });

  it('follows a parent reset', async () => {
    const { fixture, host, picker } = await render(SignalHost);
    host.range.set({ start: '2026-05-01', end: '2026-05-31' });
    fixture.detectChanges();
    await fixture.whenStable();
    expect(picker.value()).toBe('2026-05-01|2026-05-31');
  });

  it('works with [formField] and its validation', async () => {
    const { fixture, host, picker } = await render(FormHost);
    expect(host.f.period().valid()).toBe(false);
    picker.rangeStart.set('2026-06-01');
    picker.rangeEnd.set('2026-06-03');
    picker.apply();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(host.model().period).toEqual({ start: '2026-06-01', end: '2026-06-03' });
    expect(host.f.period().valid()).toBe(true);
  });
});
