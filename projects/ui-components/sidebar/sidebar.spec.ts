/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, expect, it } from 'vitest';

import { SidebarComponent, type SidebarGroup } from './sidebar.component';

@Component({ template: '' })
class Blank {}

@Component({
  imports: [SidebarComponent],
  template: `
    <shk-sidebar
      [groups]="groups"
      [routerLinks]="links()"
      [activeItemId]="active()"
      [responsive]="false"
      userRole="user"
      ariaLabel="Docs"
    />
  `,
})
class Host {
  links = signal(true);
  active = signal('b');
  groups: SidebarGroup[] = [
    {
      label: 'Forms',
      items: [
        { id: 'a', label: 'Input', route: '/a' },
        { id: 'b', label: 'Select', route: '/b' },
      ],
    },
    { label: 'Admin', items: [{ id: 'x', label: 'Users', route: '/x', roles: ['admin'] }] },
    { label: 'Other', items: [{ id: 'c', label: 'Card', route: '/c', disabled: true }] },
  ];
}

async function setup() {
  TestBed.configureTestingModule({ providers: [provideRouter([{ path: '**', component: Blank }])] });
  const fixture = TestBed.createComponent(Host);
  await fixture.whenStable();
  return { fixture, el: fixture.nativeElement as HTMLElement };
}

describe('Sidebar', () => {
  it('renders a titled list per group and drops groups the role cannot see', async () => {
    const { el } = await setup();
    expect(el.querySelector('nav')!.getAttribute('aria-label')).toBe('Docs');
    const labels = [...el.querySelectorAll('.shk-sidebar-group-label')].map((p) => p.textContent!.trim());
    expect(labels).toEqual(['Forms', 'Other']);
    const lists = el.querySelectorAll('ul.shk-sidebar-list');
    expect(lists.length).toBe(2);
    const first = el.querySelector('.shk-sidebar-group-label')!;
    expect(lists[0].getAttribute('aria-labelledby')).toBe(first.id);
  });

  it('renders routes as links with aria-current, buttons when disabled or off', async () => {
    const { fixture, el } = await setup();
    const links = [...el.querySelectorAll<HTMLAnchorElement>('a.shk-sidebar-item')];
    expect(links.map((a) => a.getAttribute('href'))).toEqual(['/a', '/b']);
    expect(links[1].getAttribute('aria-current')).toBe('page');
    expect(links[0].hasAttribute('aria-current')).toBe(false);
    // Disabled item stays a button.
    expect(el.querySelector('button.shk-sidebar-item')!.textContent).toContain('Card');

    fixture.componentInstance.links.set(false);
    await fixture.whenStable();
    expect(el.querySelectorAll('a.shk-sidebar-item').length).toBe(0);
    expect(el.querySelectorAll('button.shk-sidebar-item').length).toBe(3);
  });

  it('singleExpand keeps one group open at a time', async () => {
    @Component({
      imports: [SidebarComponent],
      template: `<shk-sidebar [items]="items" [singleExpand]="true" [responsive]="false" />`,
    })
    class Accordion {
      items = [
        { id: 'g1', label: 'One', children: [{ id: 'a', label: 'A' }] },
        { id: 'g2', label: 'Two', children: [{ id: 'b', label: 'B' }] },
      ];
    }
    const fixture = TestBed.createComponent(Accordion);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const groups = () => [...el.querySelectorAll<HTMLButtonElement>('button[aria-expanded]')];
    groups()[0].click();
    await fixture.whenStable();
    groups()[1].click();
    await fixture.whenStable();
    expect(groups().map((b) => b.getAttribute('aria-expanded'))).toEqual(['false', 'true']);
    expect(el.querySelectorAll('.shk-sidebar-item--open').length).toBe(1);
  });
});
