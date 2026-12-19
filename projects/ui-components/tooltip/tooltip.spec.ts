/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { TooltipComponent } from './tooltip.component';

@Component({
  imports: [TooltipComponent],
  template: `
    <shk-tooltip [text]="text()">
      <button type="button" aria-label="Delete">x</button>
    </shk-tooltip>
  `,
})
class Host {
  text = signal('Removes the row for good');
}

describe('TooltipComponent accessibility', () => {
  it('describes its trigger with the tooltip text', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const button = el.querySelector('button')!;
    const id = button.getAttribute('aria-describedby')!;
    expect(id).toBeTruthy();
    expect(document.getElementById(id)?.textContent).toBe('Removes the row for good');

    fixture.componentInstance.text.set('');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(button.hasAttribute('aria-describedby')).toBe(false);
  });

  it('does not repeat a text that is already the accessible name', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.text.set('Delete');
    fixture.detectChanges();
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('button')!.hasAttribute('aria-describedby')).toBe(false);
  });
});
