/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, disabled, form } from '@angular/forms/signals';
import { describe, expect, it } from 'vitest';

import { RadioCardsComponent, type RadioCardOption } from './radio-cards.component';

const OPTIONS: RadioCardOption<number>[] = [
  { label: 'Contract A', description: 'Hotel 1 · 2026', value: 1 },
  { label: 'Contract B', value: 2, disabled: true },
  { label: 'Contract C', value: 3 },
];

@Component({
  imports: [RadioCardsComponent],
  template: `<shk-radio-cards [options]="options" [(value)]="picked" label="Contract" maxHeight="10rem" />`,
})
class SignalHost {
  options = OPTIONS;
  picked = signal<number | null>(null);
}

@Component({
  imports: [RadioCardsComponent],
  template: `
    <shk-radio-cards [options]="options" [(value)]="picked" ariaLabel="Contract">
      <ng-template let-option let-selected="selected">
        <b class="custom">{{ option.label }}{{ selected ? ' ✓' : '' }}</b>
      </ng-template>
    </shk-radio-cards>
  `,
})
class TemplateHost {
  options = OPTIONS;
  picked = signal<number | null>(3);
}

@Component({
  imports: [RadioCardsComponent, FormField],
  template: `<shk-radio-cards [options]="options" [formField]="f.contract" />`,
})
class FormHost {
  options = OPTIONS;
  locked = signal(false);
  model = signal<{ contract: number | null }>({ contract: 1 });
  f = form(this.model, (p) => disabled(p.contract, { when: () => this.locked() }));
}

async function render<T>(type: new () => T) {
  const fixture = TestBed.createComponent(type);
  fixture.detectChanges();
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const cards = () => Array.from(el.querySelectorAll<HTMLButtonElement>('[role="radio"]'));
  return { fixture, host: fixture.componentInstance, el, cards };
}

describe('RadioCardsComponent', () => {
  it('renders label, description and the scroll limit; the first enabled card takes the Tab stop', async () => {
    const { el, cards } = await render(SignalHost);
    expect(cards().length).toBe(3);
    expect(cards()[0].textContent).toContain('Hotel 1 · 2026');
    expect(cards().map((c) => c.tabIndex)).toEqual([0, -1, -1]);
    const group = el.querySelector<HTMLElement>('[role="radiogroup"]')!;
    expect(group.style.maxHeight).toBe('10rem');
    expect(group.getAttribute('aria-labelledby')).toBeTruthy();
  });

  it('selects on click and ignores disabled cards', async () => {
    const { fixture, host, cards } = await render(SignalHost);
    cards()[1].click();
    fixture.detectChanges();
    expect(host.picked()).toBeNull();
    cards()[2].click();
    fixture.detectChanges();
    expect(host.picked()).toBe(3);
    expect(cards()[2].getAttribute('aria-checked')).toBe('true');
  });

  it('arrows move and select, skipping disabled cards', async () => {
    const { fixture, host, cards } = await render(SignalHost);
    cards()[0].click();
    fixture.detectChanges();
    cards()[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();
    expect(host.picked()).toBe(3);
    cards()[2].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    fixture.detectChanges();
    expect(host.picked()).toBe(1);
  });

  it('uses the projected card template', async () => {
    const { el } = await render(TemplateHost);
    const custom = Array.from(el.querySelectorAll('.custom')).map((n) => n.textContent);
    expect(custom).toEqual(['Contract A', 'Contract B', 'Contract C ✓']);
  });

  it('works with [formField], including disabled rules', async () => {
    const { fixture, host, cards } = await render(FormHost);
    expect(cards()[0].getAttribute('aria-checked')).toBe('true');
    cards()[2].click();
    fixture.detectChanges();
    expect(host.model().contract).toBe(3);
    host.locked.set(true);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(cards().every((c) => c.disabled)).toBe(true);
  });
});
