/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, disabled, form } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';

import { SegmentedComponent, type SegmentedOption } from './segmented.component';

type Mode = 'general' | 'per_gama' | 'none';
const OPTIONS: SegmentedOption<Mode>[] = [
  { label: 'General', value: 'general' },
  { label: 'Per range', value: 'per_gama', disabled: true },
  { label: 'None', value: 'none' },
];

@Component({
  imports: [SegmentedComponent],
  template: `<shk-segmented [options]="options" [(value)]="mode" label="Mode" />`,
})
class SignalHost {
  options = OPTIONS;
  mode = signal<Mode | null>('general');
}

@Component({
  imports: [SegmentedComponent, FormField],
  template: `<shk-segmented [options]="options" [formField]="f.mode" />`,
})
class FormHost {
  options = OPTIONS;
  locked = signal(false);
  model = signal<{ mode: Mode | null }>({ mode: 'none' });
  f = form(this.model, (p) => disabled(p.mode, { when: () => this.locked() }));
}

async function render<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const radios = () => Array.from(el.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
  return { fixture, host: fixture.componentInstance, el, radios };
}

describe('SegmentedComponent', () => {
  it('marks the selected option and gives it the only Tab stop', async () => {
    const { el, radios } = await render(SignalHost);
    expect(radios().map((r) => r.getAttribute('aria-checked'))).toEqual(['true', 'false', 'false']);
    expect(radios().map((r) => r.tabIndex)).toEqual([0, -1, -1]);
    expect(el.querySelector('[role="radiogroup"]')!.getAttribute('aria-labelledby')).toBeTruthy();
  });

  it('selects on click and writes the bound signal', async () => {
    const { fixture, host, radios } = await render(SignalHost);
    radios()[2].click();
    fixture.detectChanges();
    expect(host.mode()).toBe('none');
    expect(radios()[2].getAttribute('aria-checked')).toBe('true');
  });

  it('moves with the arrows skipping disabled options', async () => {
    const { fixture, host, radios } = await render(SignalHost);
    radios()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(host.mode()).toBe('none');
    radios()[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    fixture.detectChanges();
    expect(host.mode()).toBe('general');
  });

  it('ignores clicks on a disabled option', async () => {
    const { fixture, host, radios } = await render(SignalHost);
    radios()[1].click();
    fixture.detectChanges();
    expect(host.mode()).toBe('general');
  });

  it('works with [formField], including disabled rules', async () => {
    const { fixture, host, radios } = await render(FormHost);
    expect(radios()[2].getAttribute('aria-checked')).toBe('true');
    radios()[0].click();
    fixture.detectChanges();
    expect(host.model().mode).toBe('general');

    host.locked.set(true);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(radios().every((r) => r.disabled)).toBe(true);
  });
});
