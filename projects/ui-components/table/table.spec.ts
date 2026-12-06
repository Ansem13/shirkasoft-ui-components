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
