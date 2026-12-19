/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { TabComponent } from './tab.component';
import { TabPanelComponent } from './tabpanel.component';
import { TabpanelsComponent } from './tabpanels.component';
import { TablistComponent } from './tablist.component';
import { TabsComponent } from './tabs.component';

@Component({
  imports: [TabsComponent, TablistComponent, TabComponent, TabpanelsComponent, TabPanelComponent],
  template: `
    <shk-tabs [(value)]="tab">
      <shk-tablist>
        <shk-tab value="a">A</shk-tab>
        <shk-tab value="b" [disabled]="true">B</shk-tab>
        <shk-tab value="c">C</shk-tab>
      </shk-tablist>
      <shk-tabpanels>
        <shk-tabpanel value="a">Panel A</shk-tabpanel>
        <shk-tabpanel value="b"><button type="button">Inside B</button></shk-tabpanel>
        <shk-tabpanel value="c">Panel C</shk-tabpanel>
      </shk-tabpanels>
    </shk-tabs>
  `,
})
class Host {
  tab = signal<string>('a');
}

async function render() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();
  const el = fixture.nativeElement as HTMLElement;
  const tabs = () => Array.from(el.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const press = async (key: string) => {
    (document.activeElement as HTMLElement).dispatchEvent(
      new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();
    await fixture.whenStable();
  };
  return { fixture, el, tabs, press };
}

describe('Tabs keyboard', () => {
  it('only the active tab is in the Tab order', async () => {
    const { tabs } = await render();
    expect(tabs().map((t) => t.tabIndex)).toEqual([0, -1, -1]);
  });

  it('arrows move and activate, skipping disabled tabs and wrapping around', async () => {
    const { fixture, el, tabs, press } = await render();
    tabs()[0].focus();

    await press('ArrowRight');
    expect(document.activeElement).toBe(tabs()[2]);
    expect(fixture.componentInstance.tab()).toBe('c');
    expect(el.querySelector('[role="tabpanel"]')!.textContent).toContain('Panel C');

    await press('ArrowRight');
    expect(fixture.componentInstance.tab()).toBe('a');

    await press('End');
    expect(fixture.componentInstance.tab()).toBe('c');
    await press('Home');
    expect(fixture.componentInstance.tab()).toBe('a');
  });

  it('links the tab and its panel', async () => {
    const { el, tabs } = await render();
    const panel = el.querySelector<HTMLElement>('[role="tabpanel"]')!;
    expect(tabs()[0].getAttribute('aria-controls')).toBe(panel.id);
    expect(panel.getAttribute('aria-labelledby')).toBe(tabs()[0].id);
  });

  it('the panel is a Tab stop only when nothing inside is focusable', async () => {
    const { fixture, el } = await render();
    expect(el.querySelector('[role="tabpanel"]')!.getAttribute('tabindex')).toBe('0');

    fixture.componentInstance.tab.set('b');
    fixture.detectChanges();
    await fixture.whenStable();
    const panel = el.querySelector('[role="tabpanel"]')!;
    expect(panel.textContent).toContain('Inside B');
    expect(panel.hasAttribute('tabindex')).toBe(false);
  });

  it('gives different ids to values that look alike', async () => {
    const { TabsService } = await import('./tabs.service');
    const svc = new TabsService();
    expect(svc.tabId('a b')).not.toBe(svc.tabId('a_b'));
    expect(svc.tabId('a b')).toBe(svc.tabId('a b'));
  });
});
