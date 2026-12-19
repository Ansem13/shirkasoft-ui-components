/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { AccordionComponent, AccordionItemComponent } from './accordion.component';

@Component({
  imports: [AccordionComponent, AccordionItemComponent],
  template: `
    <shk-accordion [(value)]="open" [multiple]="multiple()">
      <shk-accordion-item value="a" header="A">Body A</shk-accordion-item>
      <shk-accordion-item value="b" header="B">Body B</shk-accordion-item>
      <shk-accordion-item value="c" header="C" [disabled]="true">Body C</shk-accordion-item>
    </shk-accordion>
  `,
})
class Host {
  open = signal<readonly string[]>(['a']);
  multiple = signal(false);
}

describe('Accordion', () => {
  it('keeps one item open, links header and region, and moves with arrows', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const triggers = Array.from(el.querySelectorAll<HTMLButtonElement>('.shk-accordion-trigger'));
    const regions = el.querySelectorAll('[role="region"]');
    expect(triggers[0].getAttribute('aria-expanded')).toBe('true');
    expect(triggers[0].getAttribute('aria-controls')).toBe(regions[0].id);
    expect(regions[0].getAttribute('aria-labelledby')).toBe(triggers[0].id);
    expect(regions[1].hasAttribute('inert')).toBe(true);

    triggers[1].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toEqual(['b']);

    fixture.componentInstance.multiple.set(true);
    await fixture.whenStable();
    triggers[0].click();
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toEqual(['b', 'a']);

    triggers[0].focus();
    triggers[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    expect(document.activeElement).toBe(triggers[1]);
    triggers[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true, cancelable: true }));
    expect(document.activeElement).toBe(triggers[0]);
    fixture.nativeElement.remove();
  });
});
