/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { ButtonComponent } from './button.component';

function setup(inputs: Record<string, unknown>): HTMLButtonElement {
  TestBed.configureTestingModule({ imports: [ButtonComponent] });
  const fixture = TestBed.createComponent(ButtonComponent);
  for (const [name, value] of Object.entries(inputs)) {
    fixture.componentRef.setInput(name, value);
  }
  fixture.detectChanges();
  return fixture.nativeElement.querySelector('button');
}

describe('ButtonComponent ARIA attributes', () => {
  it('forwards the ARIA inputs to the inner button', () => {
    const button = setup({
      ariaExpanded: true,
      ariaHaspopup: 'menu',
      ariaControls: 'user-menu',
      ariaKeyshortcuts: 'F1',
    });
    expect(button.getAttribute('aria-expanded')).toBe('true');
    expect(button.getAttribute('aria-haspopup')).toBe('menu');
    expect(button.getAttribute('aria-controls')).toBe('user-menu');
    expect(button.getAttribute('aria-keyshortcuts')).toBe('F1');
  });

  it('renders aria-expanded="false" when collapsed', () => {
    expect(setup({ ariaExpanded: false }).getAttribute('aria-expanded')).toBe('false');
  });

  it('leaves the attributes out when not set', () => {
    const button = setup({});
    for (const attr of ['aria-expanded', 'aria-pressed', 'aria-haspopup', 'aria-controls', 'aria-keyshortcuts']) {
      expect(button.hasAttribute(attr)).toBe(false);
    }
  });
});
