/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { StatCardComponent, sparklinePath } from './stat-card.component';

@Component({
  imports: [StatCardComponent],
  template: `<shk-stat-card label="Revenue" [value]="1234.5" format="currency" currency="USD"
    [change]="change()" [invertTrend]="invert()" [trend]="[1, 3, 2, 5]" />`,
})
class Host {
  change = signal(12.34);
  invert = signal(false);
}

describe('Stat card', () => {
  it('formats the value and colors the change by direction', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.shk-stat-value')!.textContent!.trim()).toBe('$1,234.50');
    const change = el.querySelector('.shk-stat-change')!;
    expect(change.className).toContain('shk-stat-change-good');
    expect(change.textContent).toContain('+12.3%');
    expect(el.querySelector('.shk-stat-sr-only')!.textContent).toBe('Increase of 12.3%');
    expect(el.querySelector('.shk-stat-spark')!.getAttribute('aria-label')).toBe('Trend from $1.00 to $5.00');

    fixture.componentInstance.invert.set(true);
    await fixture.whenStable();
    expect(el.querySelector('.shk-stat-change')!.className).toContain('shk-stat-change-bad');
  });

  it('draws nothing with fewer than two points', () => {
    expect(sparklinePath([4])).toBeNull();
    expect(sparklinePath([0, 10])!.path).toBe('M0,30 L100,2');
  });
});
