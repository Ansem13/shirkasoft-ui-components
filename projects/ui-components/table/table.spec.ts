/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Translation, TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { TableComponent } from './table.component';

class FakeLoader implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}

const COLUMNS = [{ field: 'name', header: 'Name' }];

function rows(count: number): { id: number; name: string }[] {
  return Array.from({ length: count }, (_, index) => ({ id: index, name: `Row ${index}` }));
}

async function setup(count = 30): Promise<ComponentFixture<TableComponent>> {
  TestBed.configureTestingModule({
    imports: [TableComponent],
    providers: [
      provideTransloco({
        config: { availableLangs: ['en'], defaultLang: 'en', fallbackLang: 'en' },
        loader: FakeLoader,
      }),
    ],
  });

  const fixture = TestBed.createComponent(TableComponent);
  fixture.componentRef.setInput('columns', COLUMNS);
  fixture.componentRef.setInput('data', rows(count));
  fixture.detectChanges();
  await fixture.whenStable();
  return fixture;
}

describe('TableComponent rows per page', () => {
  beforeEach(() => localStorage.clear());

  it('shows the first page with the requested number of rows', async () => {
    const fixture = await setup(30);
    const table = fixture.componentInstance;

    fixture.componentRef.setInput('rowsPerPage', 10);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(table.displayedData().length).toBe(10);
    expect(table.first()).toBe(0);
  });

  it('re-slices the page when rowsPerPage changes (regression)', async () => {
    const fixture = await setup(30);
    const table = fixture.componentInstance;

    fixture.componentRef.setInput('rowsPerPage', 10);
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.componentRef.setInput('rowsPerPage', 25);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(table.displayedData().length).toBe(25);
    expect(table.totalPages()).toBe(2);
  });

  it('clamps the current page when the new size leaves it out of range', async () => {
    const fixture = await setup(100);
    const table = fixture.componentInstance;

    fixture.componentRef.setInput('rowsPerPage', 10);
    fixture.detectChanges();
    await fixture.whenStable();

    table.goToPage(9);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(table.first()).toBe(90);

    fixture.componentRef.setInput('rowsPerPage', 25);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(table.totalPages()).toBe(4);
    expect(table.first()).toBe(75);
    expect(table.displayedData().length).toBe(25);
  });

  it('does not skip rows after changing the page size', async () => {
    const fixture = await setup(30);
    const table = fixture.componentInstance;

    fixture.componentRef.setInput('rowsPerPage', 10);
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.componentRef.setInput('rowsPerPage', 20);
    fixture.detectChanges();
    await fixture.whenStable();

    // 30 rows, 20 per page: the first page has the first 20 rows, in order.
    expect(table.displayedData().map((row) => row.id)).toEqual(
      Array.from({ length: 20 }, (_, index) => index),
    );
  });
});

describe('TableComponent without paginator', () => {
  beforeEach(() => localStorage.clear());

  it('shows every row and hides the paginator', async () => {
    const fixture = await setup(30);
    fixture.componentRef.setInput('paginator', false);
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(fixture.componentInstance.displayedData().length).toBe(30);
    expect(el.querySelector('.table-pagination')).toBeNull();
  });

  it('slices again when the paginator is switched back on', async () => {
    const fixture = await setup(30);
    fixture.componentRef.setInput('paginator', false);
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.componentRef.setInput('paginator', true);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance.displayedData().length).toBe(10);
    expect(fixture.nativeElement.querySelector('.shk-table-pagination')).not.toBeNull();
  });
});

describe('TableComponent column alignment', () => {
  beforeEach(() => localStorage.clear());

  it('right-aligns the header and the cells of a right column', async () => {
    const fixture = await setup(1);
    fixture.componentRef.setInput('columns', [
      { field: 'name', header: 'Name' },
      { field: 'id', header: 'Price', align: 'right' },
    ]);
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    const headers = el.querySelectorAll('thead th');
    const cells = el.querySelectorAll('tbody td');
    expect(headers[0].getAttribute('class')).not.toContain('shk-table-text-right');
    expect(headers[1].getAttribute('class')).toContain('shk-table-text-right');
    expect(cells[0].getAttribute('class')).not.toContain('shk-table-td-right');
    expect(cells[1].getAttribute('class')).toContain('shk-table-td-right');
  });
});

describe('TableComponent toolbar', () => {
  beforeEach(() => localStorage.clear());

  it('does not reserve the left toolbar slot when only header actions are shown', async () => {
    const fixture = await setup(3);
    fixture.componentRef.setInput('showSearch', false);
    fixture.componentRef.setInput('headerActions', [{ label: 'New', onClick: () => {} }]);
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.shk-table-toolbar')).not.toBeNull();
    expect(el.querySelector('.shk-table-toolbar-left')).toBeNull();
    expect(el.querySelector('.shk-table-header-actions')).not.toBeNull();
  });

  it('keeps the left toolbar slot when the search is shown', async () => {
    const fixture = await setup(3);
    fixture.componentRef.setInput('headerActions', [{ label: 'New', onClick: () => {} }]);
    fixture.detectChanges();
    await fixture.whenStable();

    const el: HTMLElement = fixture.nativeElement;
    expect(el.querySelector('.shk-table-toolbar-left')).not.toBeNull();
    expect(el.querySelector('.shk-table-header-actions')).not.toBeNull();
  });
});

describe('TableComponent clickable rows', () => {
  beforeEach(() => localStorage.clear());

  async function clickable(): Promise<{ fixture: ComponentFixture<TableComponent>; clicked: unknown[] }> {
    const fixture = await setup(3);
    const clicked: unknown[] = [];
    fixture.componentInstance.rowClick.subscribe((row) => clicked.push(row));
    fixture.componentRef.setInput('rowClickable', true);
    fixture.detectChanges();
    await fixture.whenStable();
    return { fixture, clicked };
  }

  it('emits the row on click and makes rows focusable', async () => {
    const { fixture, clicked } = await clickable();
    const row: HTMLElement = fixture.nativeElement.querySelectorAll('tbody tr.shk-data-row')[1];
    expect(row.getAttribute('tabindex')).toBe('0');
    row.querySelector('td')!.click();
    expect(clicked).toEqual([{ id: 1, name: 'Row 1' }]);
  });

  it('emits on Enter and Space only from the row itself', async () => {
    const { fixture, clicked } = await clickable();
    const row: HTMLElement = fixture.nativeElement.querySelector('tbody tr.shk-data-row');
    row.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    row.dispatchEvent(new KeyboardEvent('keydown', { key: ' ', bubbles: true }));
    row.dispatchEvent(new KeyboardEvent('keydown', { key: 'a', bubbles: true }));
    row.querySelector('td')!.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
    expect(clicked.length).toBe(2);
  });

  it('does not emit nor focus rows when off', async () => {
    const fixture = await setup(3);
    const clicked: unknown[] = [];
    fixture.componentInstance.rowClick.subscribe((row) => clicked.push(row));
    const row: HTMLElement = fixture.nativeElement.querySelector('tbody tr.shk-data-row');
    row.querySelector('td')!.click();
    expect(clicked).toEqual([]);
    expect(row.hasAttribute('tabindex')).toBe(false);
  });

  it('highlights the active row by dataKey', async () => {
    const { fixture } = await clickable();
    fixture.componentRef.setInput('activeRow', { id: 2, name: 'stale copy' });
    fixture.detectChanges();
    await fixture.whenStable();
    const rows: HTMLElement[] = Array.from(fixture.nativeElement.querySelectorAll('tbody tr.shk-data-row'));
    expect(rows.map((r) => r.classList.contains('shk-row-active'))).toEqual([false, false, true]);
    expect(rows[2].getAttribute('aria-current')).toBe('true');
  });
});

describe('TableComponent markup and row actions', () => {
  beforeEach(() => localStorage.clear());

  it('shows the empty message without stray characters', async () => {
    const fixture = await setup(0);
    fixture.componentRef.setInput('emptyMessage', 'Nothing here');
    fixture.detectChanges();
    const title: HTMLElement = fixture.nativeElement.querySelector('.shk-table-empty-title');
    expect(title.textContent!.trim()).toBe('Nothing here');
  });

  it('only applies the default color class to actions without their own class', async () => {
    const fixture = await setup(1);
    fixture.componentRef.setInput('rowActions', [
      { label: 'Edit', icon: 'pencil', onClick: () => {}, class: 'text-emerald-600' },
      { label: 'View', icon: 'eye', onClick: () => {} },
    ]);
    fixture.detectChanges();
    await fixture.whenStable();
    const [edit, view]: HTMLElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('.shk-table-row-action-btn'),
    );
    expect(edit.classList.contains('text-emerald-600')).toBe(true);
    expect(edit.classList.contains('shk-table-row-action--default')).toBe(false);
    expect(view.classList.contains('shk-table-row-action--default')).toBe(true);
  });

  it('positions the overflow menu and renders only its actions', async () => {
    const fixture = await setup(1);
    fixture.componentRef.setInput(
      'rowActions',
      ['A', 'B', 'C', 'D', 'E', 'F'].map((label) => ({ label, icon: 'eye', onClick: () => {} })),
    );
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.nativeElement.querySelector('.shk-table-dropdown-wrap button').click();
    fixture.detectChanges();
    await fixture.whenStable();
    const menu = document.querySelector<HTMLElement>('.shk-table-dropdown')!;
    expect(menu.style.top).toMatch(/px$/);
    expect(menu.style.left).toMatch(/px$/);
    expect(menu.textContent).not.toContain('style.top');
  });
});
