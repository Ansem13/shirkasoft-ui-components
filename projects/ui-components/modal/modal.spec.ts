/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, input, output, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { Translation, TranslocoLoader, provideTransloco } from '@jsverse/transloco';
import { Observable, of } from 'rxjs';
import { beforeEach, describe, expect, it } from 'vitest';

import { ModalComponent } from './modal.component';
import { ModalService } from './modal.service';

class FakeLoader implements TranslocoLoader {
  getTranslation(): Observable<Translation> {
    return of({});
  }
}

let created = 0;

/** Dynamic content with its own state, to check it survives a modal on top. */
@Component({
  selector: 'test-modal-content',
  template: `<p class="content">{{ name() }}: {{ typed() }}</p>`,
})
class ContentComponent {
  name = input('');
  typed = signal('');
  submitSuccess = output<unknown>();
  readonly instanceId = ++created;
  onSubmit(): void {
    this.submitSuccess.emit({ name: this.name() });
  }
}

async function flush(fixture: ComponentFixture<unknown>): Promise<void> {
  // The layer creates its content in a setTimeout and closes after 100 ms.
  await new Promise((resolve) => setTimeout(resolve, 150));
  fixture.detectChanges();
  await fixture.whenStable();
}

describe('ModalComponent stack', () => {
  let fixture: ComponentFixture<ModalComponent>;
  let service: ModalService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [ModalComponent],
      providers: [
        provideRouter([]),
        provideTransloco({
          config: { availableLangs: ['en'], defaultLang: 'en', fallbackLang: 'en' },
          loader: FakeLoader,
        }),
      ],
    });
    fixture = TestBed.createComponent(ModalComponent);
    service = TestBed.inject(ModalService);
    fixture.detectChanges();
  });

  const layers = () => Array.from(fixture.nativeElement.querySelectorAll('shk-modal-layer')) as HTMLElement[];
  const contents = () =>
    fixture.debugElement
      .queryAll(By.directive(ContentComponent))
      .map((d) => d.componentInstance as ContentComponent);

  it('keeps the modal below alive when another opens on top', async () => {
    service.open({ title: 'Parent', component: ContentComponent, data: { name: 'parent' } });
    await flush(fixture);
    const parent = contents()[0];
    parent.typed.set('draft');

    service.open({ title: 'Child', component: ContentComponent, data: { name: 'child' } });
    await flush(fixture);

    expect(layers().length).toBe(2);
    expect(contents().map((c) => c.name())).toEqual(['parent', 'child']);
    expect(contents()[0]).toBe(parent);

    service.close();
    await flush(fixture);

    expect(layers().length).toBe(1);
    expect(contents()[0]).toBe(parent);
    expect(parent.typed()).toBe('draft');
  });

  it('makes only the top-most modal interactive', async () => {
    service.open({ title: 'Parent', component: ContentComponent });
    service.open({ title: 'Child', component: ContentComponent });
    await flush(fixture);

    const backdrops = layers().map((l) => l.querySelector('.shk-dialog-backdrop')!);
    expect(backdrops[0].hasAttribute('inert')).toBe(true);
    expect(backdrops[1].hasAttribute('inert')).toBe(false);
    expect(backdrops[1].classList.contains('shk-dialog-backdrop-nested')).toBe(true);
  });

  it('accepting the child closes the child only and hands its payload', async () => {
    const accepted: unknown[] = [];
    service.open({ title: 'Parent', component: ContentComponent, data: { name: 'parent' } });
    service.open({
      title: 'Child',
      component: ContentComponent,
      data: { name: 'child' },
      onAccept: (payload) => accepted.push(payload),
    });
    await flush(fixture);

    const acceptButton = layers()[1].querySelectorAll<HTMLButtonElement>('button');
    acceptButton[acceptButton.length - 1].click();
    await flush(fixture);

    expect(accepted).toEqual([{ name: 'child' }]);
    expect(service.modalStack().map((c) => c.title)).toEqual(['Parent']);
  });

  it('Escape closes the top-most modal only', async () => {
    service.open({ title: 'Parent', component: ContentComponent });
    service.open({ title: 'Child', component: ContentComponent });
    await flush(fixture);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    await flush(fixture);
    expect(service.modalStack().map((c) => c.title)).toEqual(['Parent']);

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }));
    await flush(fixture);
    expect(service.modalStack()).toEqual([]);
  });

  it('closeModal closes a given modal even when it is not on top', async () => {
    service.open({ title: 'A', component: ContentComponent });
    service.open({ title: 'B', component: ContentComponent });
    service.closeModal(service.modalStack()[0]);
    await flush(fixture);
    expect(service.modalStack().map((c) => c.title)).toEqual(['B']);
  });
});
