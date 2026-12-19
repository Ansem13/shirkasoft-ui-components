/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';

import {
  CommandPaletteComponent,
  ShkCommandPaletteService,
  matchesCommand,
  type ShkCommand,
} from './command-palette.component';

const ran = vi.fn();

@Component({
  imports: [CommandPaletteComponent],
  template: `<shk-command-palette [commands]="commands" hotkey="ctrl+k" />`,
})
class Host {
  commands: ShkCommand[] = [
    { id: 'inv', label: 'New invoice', group: 'Invoices', action: () => ran('inv') },
    { id: 'cli', label: 'Customers', group: 'Go to', keywords: ['clientes'], action: () => ran('cli') },
  ];
}

describe('Command palette', () => {
  it('matches every word in label, group and keywords, ignoring accents', () => {
    const c: ShkCommand = { id: 'x', label: 'Facturación', group: 'Ventas', keywords: ['invoices'] };
    expect(matchesCommand(c, 'factura ventas')).toBe(true);
    expect(matchesCommand(c, 'INVOICES')).toBe(true);
    expect(matchesCommand(c, 'compras')).toBe(false);
  });

  it('opens with the shortcut, filters, runs with Enter and registers commands', async () => {
    const fixture = TestBed.createComponent(Host);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const service = TestBed.inject(ShkCommandPaletteService);
    const unregister = service.register([{ id: 'set', label: 'Settings', action: () => ran('set') }]);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', ctrlKey: true, bubbles: true, cancelable: true }));
    await fixture.whenStable();
    await new Promise((r) => setTimeout(r, 0));
    const input = document.querySelector<HTMLInputElement>('.shk-cmd-input')!;
    expect(document.querySelector('.shk-cmd-panel')!.getAttribute('role')).toBe('dialog');
    expect(document.activeElement).toBe(input);
    expect(document.querySelectorAll('[role="option"]').length).toBe(3);

    input.value = 'client';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    const options = document.querySelectorAll('[role="option"]');
    expect(options.length).toBe(1);
    expect(input.getAttribute('aria-activedescendant')).toBe(options[0].id);

    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    await fixture.whenStable();
    expect(ran).toHaveBeenCalledWith('cli');
    expect(service.isOpen()).toBe(false);

    unregister();
    expect(service.commands()).toEqual([]);
    fixture.nativeElement.remove();
  });
});
