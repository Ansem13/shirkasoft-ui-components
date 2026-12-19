/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, describe, expect, it } from 'vitest';

import { DrawerComponent } from './drawer.component';

@Component({
  imports: [DrawerComponent],
  template: `
    <button id="opener" type="button" (click)="open.set(true)">Edit</button>
    <shk-drawer [(open)]="open" title="Edit customer">
      <input id="name" />
      <div drawer-footer><button id="save" type="button">Save</button></div>
    </shk-drawer>
  `,
})
class Host {
  open = signal(false);
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const escape = (target: Element) =>
  target.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));

describe('Drawer', () => {
  afterEach(() => document.body.querySelectorAll('.shk-drawer-root').forEach((n) => n.remove()));

  it('opens as a named modal dialog with the focus inside, and Escape closes it', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const opener = document.getElementById('opener')!;
    opener.focus();
    opener.click();
    await fixture.whenStable();
    await wait(0);

    const panel = document.querySelector('.shk-drawer-panel')!;
    expect(panel.getAttribute('role')).toBe('dialog');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    const title = document.getElementById(panel.getAttribute('aria-labelledby')!)!;
    expect(title.textContent).toBe('Edit customer');
    expect(document.activeElement?.id).toBe('name');
    expect(document.body.style.overflow).toBe('hidden');

    escape(document.activeElement!);
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(false);
    await wait(250);
    await fixture.whenStable();
    expect(document.querySelector('.shk-drawer-panel')).toBeNull();
    expect(document.body.style.overflow).toBe('');
    fixture.nativeElement.remove();
  });

  it('ignores an Escape already handled inside', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    fixture.componentInstance.open.set(true);
    await fixture.whenStable();
    const input = document.getElementById('name')!;
    input.addEventListener('keydown', (e) => e.preventDefault());
    escape(input);
    await fixture.whenStable();
    expect(fixture.componentInstance.open()).toBe(true);
    fixture.nativeElement.remove();
  });
});
