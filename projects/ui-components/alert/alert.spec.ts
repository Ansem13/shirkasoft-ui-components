/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { AlertComponent } from './alert.component';

@Component({
  imports: [AlertComponent],
  template: `
    <shk-alert id="e" severity="error" title="Failed" [closable]="true" [(visible)]="shown">Retry later</shk-alert>
    <shk-alert id="i" severity="info" message="Heads up" />
  `,
})
class Host {
  shown = signal(true);
}

describe('Alert', () => {
  it('uses alert for errors, status for info, and closes', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('#e .shk-alert')!.getAttribute('role')).toBe('alert');
    expect(el.querySelector('#i .shk-alert')!.getAttribute('role')).toBe('status');
    expect(el.querySelector('#i .shk-alert')!.textContent).toContain('Heads up');

    const close = el.querySelector<HTMLButtonElement>('#e .shk-alert-close')!;
    expect(close.getAttribute('aria-label')).toBe('Close');
    close.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.shown()).toBe(false);
    expect(el.querySelector('#e .shk-alert')).toBeNull();
  });
});
