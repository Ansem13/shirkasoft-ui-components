/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form, minLength } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';

import { CheckboxGroupComponent, type CheckboxOption } from './checkbox-group.component';

const DAYS: CheckboxOption[] = [
  { label: 'Mon', value: 'mon' },
  { label: 'Tue', value: 'tue' },
  { label: 'Wed', value: 'wed', disabled: true },
  { label: 'Thu', value: 'thu' },
];

@Component({
  imports: [CheckboxGroupComponent],
  template: `<shk-checkbox-group [options]="days" [(value)]="picked" label="Days" />`,
})
class SignalHost {
  days = DAYS;
  picked = signal<string[]>(['thu']);
}

@Component({
  imports: [CheckboxGroupComponent, FormField],
  template: `<shk-checkbox-group [options]="days" [formField]="f.days" />`,
})
class FormHost {
  days = DAYS;
  model = signal<{ days: string[] }>({ days: [] });
  f = form(this.model, (p) => minLength(p.days, 1));
}

async function render<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const boxes = () => Array.from(el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'));
  return { fixture, host: fixture.componentInstance, el, boxes };
}

describe('CheckboxGroupComponent', () => {
  it('checks the boxes of the value and labels the group', async () => {
    const { el, boxes } = await render(SignalHost);
    expect(boxes().map((b) => b.checked)).toEqual([false, false, false, true]);
    expect(el.querySelector('legend')!.textContent).toContain('Days');
  });

  it('keeps the order of the options when checking', async () => {
    const { fixture, host, boxes } = await render(SignalHost);
    boxes()[0].click();
    fixture.detectChanges();
    expect(host.picked()).toEqual(['mon', 'thu']);
    boxes()[3].click();
    fixture.detectChanges();
    expect(host.picked()).toEqual(['mon']);
  });

  it('does not toggle a disabled box', async () => {
    const { host, boxes } = await render(SignalHost);
    expect(boxes()[2].disabled).toBe(true);
    expect(host.picked()).toEqual(['thu']);
  });

  it('works with [formField] and minLength(1)', async () => {
    const { fixture, host, boxes } = await render(FormHost);
    expect(host.f.days().valid()).toBe(false);
    boxes()[1].click();
    fixture.detectChanges();
    expect(host.model().days).toEqual(['tue']);
    expect(host.f.days().valid()).toBe(true);
  });
});
