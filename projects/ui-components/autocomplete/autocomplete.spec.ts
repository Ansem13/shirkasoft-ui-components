/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormField, form, required } from '@angular/forms/signals';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { AutocompleteComponent, type AutocompleteSuggestion } from './autocomplete.component';

interface Customer {
  id: number;
  name: string;
}

const ALL: Customer[] = [
  { id: 1, name: 'Ana Pérez' },
  { id: 2, name: 'Andrés Gil' },
  { id: 3, name: 'Luis Mora' },
];

@Component({
  imports: [AutocompleteComponent, FormField],
  template: `
    <shk-autocomplete
      [formField]="f.name"
      label="Customer"
      [suggestions]="suggestions()"
      [debounce]="200"
      (search)="onSearch($event)"
      (pick)="picked.set($event)"
    />
  `,
})
class Host {
  model = signal({ name: '' });
  f = form(this.model, (p) => required(p.name));
  searches: string[] = [];
  picked = signal<Customer | null>(null);
  suggestions = signal<AutocompleteSuggestion<Customer>[]>([]);
  onSearch(term: string) {
    this.searches.push(term);
    this.suggestions.set(
      ALL.filter((c) => c.name.toLowerCase().includes(term.toLowerCase())).map((c) => ({
        label: c.name,
        value: c,
      })),
    );
  }
}

async function render() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const el: HTMLElement = fixture.nativeElement;
  const input = el.querySelector<HTMLInputElement>('input[role="combobox"]')!;
  const type = (text: string) => {
    input.value = text;
    input.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  };
  const key = (k: string) => {
    input.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
    fixture.detectChanges();
  };
  const options = () => Array.from(document.querySelectorAll<HTMLElement>('[role="option"]'));
  return { fixture, host: fixture.componentInstance, input, type, key, options };
}

describe('AutocompleteComponent', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => {
    vi.useRealTimers();
    document.querySelectorAll('[role="listbox"]').forEach((n) => n.remove());
  });

  it('writes the typed text and emits search once, after the debounce and minChars', async () => {
    const { fixture, host, input, type } = await render();
    type('a');
    vi.advanceTimersByTime(300);
    expect(host.searches).toEqual([]);
    type('an');
    type('and');
    vi.advanceTimersByTime(199);
    expect(host.searches).toEqual([]);
    vi.advanceTimersByTime(1);
    fixture.detectChanges();
    expect(host.searches).toEqual(['and']);
    expect(host.model().name).toBe('and');
    expect(input.getAttribute('aria-expanded')).toBe('true');
  });

  it('arrows set aria-activedescendant and Enter picks the suggestion', async () => {
    const { fixture, host, input, type, key, options } = await render();
    type('an');
    vi.advanceTimersByTime(200);
    fixture.detectChanges();
    expect(options().map((o) => o.textContent?.trim())).toEqual(['Ana Pérez', 'Andrés Gil']);
    key('ArrowDown');
    key('ArrowDown');
    expect(input.getAttribute('aria-activedescendant')).toBe(options()[1].id);
    key('Enter');
    expect(host.picked()?.id).toBe(2);
    expect(host.model().name).toBe('Andrés Gil');
    expect(input.getAttribute('aria-expanded')).toBe('false');
  });

  it('Escape closes the list and keeps the text', async () => {
    const { fixture, host, input, type, key } = await render();
    type('luis');
    vi.advanceTimersByTime(200);
    fixture.detectChanges();
    expect(input.getAttribute('aria-expanded')).toBe('true');
    key('Escape');
    expect(input.getAttribute('aria-expanded')).toBe('false');
    expect(host.model().name).toBe('luis');
    expect(host.picked()).toBeNull();
  });

  it('picks with the mouse', async () => {
    const { fixture, host, type, options } = await render();
    type('mora');
    vi.advanceTimersByTime(200);
    fixture.detectChanges();
    options()[0].click();
    fixture.detectChanges();
    expect(host.picked()?.id).toBe(3);
    expect(host.model().name).toBe('Luis Mora');
  });
});
