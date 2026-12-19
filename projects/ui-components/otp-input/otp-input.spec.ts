/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { OtpInputComponent } from './otp-input.component';

@Component({
  imports: [OtpInputComponent],
  template: `<shk-otp-input label="Code" [length]="4" [(value)]="code" (completed)="done.set($event)" />`,
})
class Host {
  code = signal('');
  done = signal('');
}

describe('OTP input', () => {
  it('moves forward when typing, back with Backspace, and fills on paste', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const boxes = () => Array.from(document.querySelectorAll<HTMLInputElement>('.shk-otp-box'));
    expect(boxes().length).toBe(4);
    expect(boxes()[0].getAttribute('autocomplete')).toBe('one-time-code');
    expect(boxes()[1].getAttribute('aria-label')).toBe('Character 2 of 4');

    boxes()[0].value = '7';
    boxes()[0].dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.code()).toBe('7');
    expect(document.activeElement).toBe(boxes()[1]);

    boxes()[1].value = 'x';
    boxes()[1].dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.code()).toBe('7');

    boxes()[1].dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace', bubbles: true, cancelable: true }));
    await fixture.whenStable();
    expect(fixture.componentInstance.code()).toBe('');
    expect(document.activeElement).toBe(boxes()[0]);

    const paste = new Event('paste', { bubbles: true, cancelable: true }) as any;
    paste.clipboardData = { getData: () => '12-34' };
    boxes()[0].dispatchEvent(paste);
    await fixture.whenStable();
    expect(fixture.componentInstance.code()).toBe('1234');
    expect(fixture.componentInstance.done()).toBe('1234');
    fixture.nativeElement.remove();
  });
});
