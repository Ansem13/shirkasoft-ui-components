/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { AvatarComponent, AvatarGroupComponent, avatarInitials } from './avatar.component';
import { BadgeComponent } from '../badge/badge.component';

@Component({
  imports: [AvatarComponent, AvatarGroupComponent, BadgeComponent],
  template: `
    <shk-avatar id="a" name="Ana María López" />
    <shk-avatar-group id="g" [items]="team" [max]="2" />
    <shk-badge id="b" [value]="count()" ariaLabel="New messages"><button type="button">Inbox</button></shk-badge>
  `,
})
class Host {
  team = [{ name: 'Ana' }, { name: 'Luis' }, { name: 'Eva' }, { name: 'Raúl' }];
  count = signal<number | null>(150);
}

describe('Avatar and badge', () => {
  it('takes the initials of the first and last words', () => {
    expect(avatarInitials('ana maría lópez')).toBe('AL');
    expect(avatarInitials('  Óscar ')).toBe('Ó');
    expect(avatarInitials('')).toBe('');
  });

  it('names the avatar and counts the hidden people of a group', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const avatar = el.querySelector('#a [role="img"]')!;
    expect(avatar.getAttribute('aria-label')).toBe('Ana María López');
    expect(avatar.textContent!.trim()).toBe('AL');
    const more = el.querySelector('#g [role="img"][aria-label="2 more"]')!;
    expect(more.textContent!.trim()).toBe('+2');
  });

  it('caps the badge number and hides it at zero', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('#b .shk-badge')!.textContent!.trim()).toBe('99+');
    expect(el.querySelector('#b .shk-badge')!.getAttribute('aria-hidden')).toBe('true');
    expect(el.querySelector('#b .shk-badge-sr-only')!.textContent).toBe('New messages');

    fixture.componentInstance.count.set(0);
    await fixture.whenStable();
    expect(el.querySelector('#b .shk-badge')).toBeNull();
  });
});
