/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { PopoverComponent } from './popover.component';

@Component({
  imports: [PopoverComponent],
  template: `
    <shk-popover title="Share" [(open)]="open">
      <button id="trigger" type="button">Share</button>
      <div popover-content><input id="email" /></div>
    </shk-popover>
    <button id="outside" type="button">Outside</button>
  `,
})
class Host {
  open = signal(false);
}

describe('Popover', () => {
  it('toggles from the trigger, links it, and closes with Escape', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const trigger = document.getElementById('trigger')!;
    expect(trigger.getAttribute('aria-expanded')).toBe('false');

    trigger.focus();
    trigger.click();
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r, 0));
    const panel = document.querySelector('.shk-popover-panel')!;
    expect(panel.getAttribute('role')).toBe('dialog');
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    expect(trigger.getAttribute('aria-controls')).toBe(panel.id);
    expect(document.activeElement?.id).toBe('email');

    document.activeElement!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    );
    await fixture.whenStable();
    await Promise.resolve();
    expect(fixture.componentInstance.open()).toBe(false);
    expect(document.activeElement).toBe(trigger);
    fixture.nativeElement.remove();
  });

  it('closes on a click outside', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    fixture.componentInstance.open.set(true);
    await fixture.whenStable();
    document.getElementById('outside')!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
    fixture.nativeElement.remove();
  });
});
