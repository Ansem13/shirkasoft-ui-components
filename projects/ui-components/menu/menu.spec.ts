/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { MenuComponent, type MenuItem } from './menu.component';

@Component({
  imports: [MenuComponent],
  template: `
    <shk-menu [items]="items" ariaLabel="User menu" (itemClick)="clicked.set($event.label)">
      <span class="avatar">JC</span>
    </shk-menu>
    <button class="outside">outside</button>
  `,
})
class Host {
  ran: string[] = [];
  clicked = signal('');
  items: MenuItem[] = [
    { label: 'Profile', description: 'me@example.com', command: () => this.ran.push('profile') },
    { label: 'Archived', disabled: true },
    { label: 'Log out', danger: true, separator: true, command: () => this.ran.push('logout') },
  ];
}

describe('MenuComponent', () => {
  let fixture: ComponentFixture<Host>;
  let el: HTMLElement;

  const trigger = () => el.querySelector<HTMLButtonElement>('.shk-menu-trigger')!;
  const items = () => Array.from(el.querySelectorAll<HTMLButtonElement>('[role="menuitem"]'));
  const key = (target: HTMLElement, k: string) =>
    target.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  const settle = async () => {
    fixture.detectChanges();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    fixture = TestBed.createComponent(Host);
    el = fixture.nativeElement;
    document.body.appendChild(el);
    await settle();
  });

  it('projects the trigger content and announces the popup', () => {
    expect(trigger().querySelector('.avatar')).not.toBeNull();
    expect(trigger().getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger().getAttribute('aria-expanded')).toBe('false');
    expect(trigger().getAttribute('aria-label')).toBe('User menu');
  });

  it('opens on click and focuses the first item', async () => {
    trigger().click();
    await settle();
    expect(trigger().getAttribute('aria-expanded')).toBe('true');
    expect(items().length).toBe(3);
    expect(document.activeElement).toBe(items()[0]);
    expect(el.querySelector('[role="separator"]')).not.toBeNull();
  });

  it('moves with the arrows skipping disabled items', async () => {
    key(trigger(), 'ArrowDown');
    await settle();
    key(items()[0], 'ArrowDown');
    expect(document.activeElement).toBe(items()[2]);
    key(items()[2], 'ArrowDown');
    expect(document.activeElement).toBe(items()[0]);
  });

  it('runs the command, emits and closes on choose', async () => {
    trigger().click();
    await settle();
    items()[2].click();
    await settle();
    expect(fixture.componentInstance.ran).toEqual(['logout']);
    expect(fixture.componentInstance.clicked()).toBe('Log out');
    expect(items().length).toBe(0);
    expect(document.activeElement).toBe(trigger());
  });

  it('does nothing on a disabled item', async () => {
    trigger().click();
    await settle();
    items()[1].click();
    await settle();
    expect(fixture.componentInstance.ran).toEqual([]);
    expect(items().length).toBe(3);
  });

  it('closes with Escape returning focus, and on a click outside', async () => {
    trigger().click();
    await settle();
    key(items()[0], 'Escape');
    await settle();
    expect(items().length).toBe(0);
    expect(document.activeElement).toBe(trigger());

    trigger().click();
    await settle();
    el.querySelector<HTMLButtonElement>('.outside')!.click();
    await settle();
    expect(items().length).toBe(0);
  });
});
