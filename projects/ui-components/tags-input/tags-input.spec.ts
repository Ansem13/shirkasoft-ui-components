/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { TagsInputComponent } from './tags-input.component';

@Component({
  imports: [TagsInputComponent],
  template: `<shk-tags-input label="Labels" [(value)]="tags" [suggestions]="known" />`,
})
class Host {
  tags = signal<string[]>(['urgent']);
  known = ['billing', 'bug', 'urgent'];
}

describe('Tags input', () => {
  it('adds with Enter and comma, skips repeats, removes with Backspace', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const input = document.querySelector<HTMLInputElement>('.shk-tags-input')!;
    const key = (k: string) =>
      input.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));
    const type = async (text: string) => {
      input.value = text;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };

    input.focus();
    await type('b');
    const options = document.querySelectorAll('[role="option"]');
    expect(Array.from(options).map((o) => o.textContent!.trim())).toEqual(['billing', 'bug']);
    key('ArrowDown');
    key('Enter');
    await fixture.whenStable();
    expect(fixture.componentInstance.tags()).toEqual(['urgent', 'bug']);
    expect(input.value).toBe('');

    await type('Urgent, new,');
    expect(fixture.componentInstance.tags()).toEqual(['urgent', 'bug', 'new']);

    key('Backspace');
    await fixture.whenStable();
    expect(fixture.componentInstance.tags()).toEqual(['urgent', 'bug']);
    expect(document.querySelector('.shk-tags-remove')!.getAttribute('aria-label')).toBe('Remove urgent');
    fixture.nativeElement.remove();
  });
});
