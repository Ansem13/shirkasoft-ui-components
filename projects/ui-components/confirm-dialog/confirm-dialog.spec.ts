/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { Translation, TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { ConfirmDialogService } from './confirm-dialog.service';

class FakeLoader implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}

const dialogs = () => document.querySelectorAll('shk-confirm-dialog').length;

describe('ConfirmDialogService', () => {
  let service: ConfirmDialogService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([{ path: 'other', children: [] }]),
        provideTransloco({
          config: { availableLangs: ['en'], defaultLang: 'en', fallbackLang: 'en' },
          loader: FakeLoader,
        }),
      ],
    });
    service = TestBed.inject(ConfirmDialogService);
  });

  it('cancels the open dialog on navigation', async () => {
    const result = service.confirm({ message: 'Delete?' });
    expect(dialogs()).toBe(1);

    await TestBed.inject(Router).navigateByUrl('/other');

    expect(await result).toBe(false);
    expect(dialogs()).toBe(0);
  });

  it('close() cancels the open dialog and is a no-op without one', async () => {
    service.close();
    const result = service.confirm({ message: 'Delete?' });
    service.close();
    expect(await result).toBe(false);
    expect(dialogs()).toBe(0);
  });

  it('keeps the second dialog open when it replaces the first', async () => {
    const first = service.confirm({ message: 'First' });
    const second = service.confirm({ message: 'Second' });
    expect(await first).toBe(false);
    expect(dialogs()).toBe(1);
    service.close();
    expect(await second).toBe(false);
  });
});
