/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { TreeComponent, type TreeKey, type TreeNode } from './tree.component';
import { TreeSelectComponent } from './tree-select.component';

const NODES: TreeNode[] = [
  {
    key: 'assets',
    label: 'Assets',
    children: [
      { key: 'cash', label: 'Cash' },
      { key: 'bank', label: 'Bank' },
    ],
  },
  { key: 'income', label: 'Income', leaf: false },
];

@Component({
  imports: [TreeComponent],
  template: `<shk-tree [nodes]="nodes" [selectionMode]="mode()" [(value)]="value" [(expandedKeys)]="expanded"
    [filter]="filter()" [loadChildren]="load" ariaLabel="Accounts" />`,
})
class Host {
  nodes = NODES;
  mode = signal<'single' | 'checkbox'>('checkbox');
  value = signal<any>([]);
  expanded = signal<readonly TreeKey[]>(['assets']);
  filter = signal('');
  load = async () => [{ key: 'sales', label: 'Sales' }];
}

async function render() {
  const fixture = TestBed.createComponent(Host);
  document.body.appendChild(fixture.nativeElement);
  await fixture.whenStable();
  const el = fixture.nativeElement as HTMLElement;
  const item = (label: string) =>
    Array.from(el.querySelectorAll<HTMLElement>('[role="treeitem"]')).find(
      (i) => i.querySelector('.shk-tree-label')!.textContent === label,
    )!;
  return { fixture, el, item };
}

describe('Tree', () => {
  it('checks children with the parent and shows partial state', async () => {
    const { fixture, item } = await render();
    expect(item('Assets').getAttribute('aria-level')).toBe('1');
    expect(item('Cash').getAttribute('aria-level')).toBe('2');
    expect(item('Cash').getAttribute('aria-posinset')).toBe('1');

    item('Cash').click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['cash']);
    expect(item('Assets').getAttribute('aria-checked')).toBe('mixed');

    item('Bank').click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual(['assets', 'cash', 'bank']);
    expect(item('Assets').getAttribute('aria-checked')).toBe('true');

    item('Assets').click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toEqual([]);
    fixture.nativeElement.remove();
  });

  it('moves with the keyboard and loads children on expand', async () => {
    const { fixture, el, item } = await render();
    fixture.componentInstance.mode.set('single');
    fixture.componentInstance.value.set(null);
    await fixture.whenStable();
    const key = (k: string) =>
      document.activeElement!.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, cancelable: true }));

    item('Assets').focus();
    key('ArrowDown');
    expect(document.activeElement).toBe(item('Cash'));
    key('ArrowLeft');
    expect(document.activeElement).toBe(item('Assets'));
    key('ArrowLeft');
    await fixture.whenStable();
    expect(fixture.componentInstance.expanded()).toEqual([]);

    key('ArrowDown');
    expect(document.activeElement).toBe(item('Income'));
    key('ArrowRight');
    await new Promise((r) => setTimeout(r, 0));
    await fixture.whenStable();
    expect(item('Sales').getAttribute('aria-level')).toBe('2');

    item('Sales').click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('sales');
    expect(item('Sales').getAttribute('aria-selected')).toBe('true');
    expect(el.querySelectorAll('[tabindex="0"]').length).toBe(1);
    fixture.nativeElement.remove();
  });

  it('filters by label keeping the parents, ignoring accents', async () => {
    const { fixture, el } = await render();
    fixture.componentInstance.expanded.set([]);
    fixture.componentInstance.filter.set('BÁNK');
    await fixture.whenStable();
    const labels = Array.from(el.querySelectorAll('.shk-tree-label')).map((l) => l.textContent);
    expect(labels).toEqual(['Assets', 'Bank']);
    fixture.nativeElement.remove();
  });
});

@Component({
  imports: [TreeSelectComponent],
  template: `<shk-tree-select label="Account" [nodes]="nodes" [(value)]="value" />`,
})
class SelectHost {
  nodes = NODES;
  value = signal<any>(null);
}

describe('Tree select', () => {
  it('opens a tree, picks a node, closes and shows its label', async () => {
    const fixture = TestBed.createComponent(SelectHost);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const trigger = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('[role="combobox"]')!;
    expect(trigger.textContent).toContain('Select...');
    trigger.click();
    await fixture.whenStable();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    const assets = document.querySelector<HTMLElement>('.shk-tree-select-panel [role="treeitem"]')!;
    assets.click();
    await fixture.whenStable();
    expect(fixture.componentInstance.value()).toBe('assets');
    expect(document.querySelector('.shk-tree-select-panel')).toBeNull();
    expect(trigger.textContent).toContain('Assets');
    fixture.nativeElement.remove();
  });
});
