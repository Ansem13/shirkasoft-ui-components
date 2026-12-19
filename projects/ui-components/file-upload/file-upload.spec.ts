/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { describe, expect, it } from 'vitest';

import { FileUploadComponent } from './file-upload.component';

@Component({
  imports: [FileUploadComponent],
  template: `
    <shk-file-upload
      label="Files"
      accept="*"
      [multiple]="true"
      [display]="display()"
      [dragAndDrop]="dragAndDrop()"
    >
      <button type="button">Pick</button>
    </shk-file-upload>
  `,
})
class Host {
  display = signal<'box' | 'trigger'>('box');
  dragAndDrop = signal(true);
}

function dragEvent(
  type: 'dragover' | 'dragleave' | 'drop',
  files: File[] = [],
  types: string[] = ['Files'],
): Event {
  const event = new Event(type, { bubbles: true, cancelable: true });
  Object.defineProperty(event, 'dataTransfer', { value: { files, types } });
  return event;
}

async function render(display: 'box' | 'trigger' = 'box', dragAndDrop = true) {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.display.set(display);
  fixture.componentInstance.dragAndDrop.set(dragAndDrop);
  fixture.detectChanges();
  await fixture.whenStable();
  const uploader = fixture.debugElement.query(By.directive(FileUploadComponent))
    .componentInstance as FileUploadComponent;
  const el = fixture.nativeElement as HTMLElement;
  return { fixture, uploader, el };
}

describe('FileUploadComponent drag and drop', () => {
  it('accepts a dropped file in box mode and toggles the drag highlight', async () => {
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    const { fixture, uploader, el } = await render();
    const zone = el.querySelector<HTMLElement>('.shk-file-upload-dropzone')!;

    const over = dragEvent('dragover', [file]);
    zone.dispatchEvent(over);
    fixture.detectChanges();
    expect(over.defaultPrevented).toBe(true);
    expect(zone.classList.contains('drag-over')).toBe(true);

    zone.dispatchEvent(dragEvent('drop', [file]));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(uploader.value()).toEqual([file]);
    expect(zone.classList.contains('drag-over')).toBe(false);
  });

  it('clears the highlight when the drag leaves', async () => {
    const { fixture, el } = await render();
    const zone = el.querySelector<HTMLElement>('.shk-file-upload-dropzone')!;

    zone.dispatchEvent(dragEvent('dragover'));
    fixture.detectChanges();
    expect(zone.classList.contains('drag-over')).toBe(true);

    zone.dispatchEvent(dragEvent('dragleave'));
    fixture.detectChanges();
    expect(zone.classList.contains('drag-over')).toBe(false);
  });

  it('ignores drags that do not carry files', async () => {
    const { fixture, el } = await render();
    const zone = el.querySelector<HTMLElement>('.shk-file-upload-dropzone')!;

    const over = dragEvent('dragover', [], ['text/plain']);
    zone.dispatchEvent(over);
    fixture.detectChanges();
    expect(over.defaultPrevented).toBe(false);
    expect(zone.classList.contains('drag-over')).toBe(false);
  });

  it('does not process drops when dragAndDrop is false', async () => {
    const file = new File(['hello'], 'hello.txt', { type: 'text/plain' });
    const { fixture, uploader, el } = await render('box', false);
    const zone = el.querySelector<HTMLElement>('.shk-file-upload-dropzone')!;

    const over = dragEvent('dragover', [file]);
    zone.dispatchEvent(over);
    const drop = dragEvent('drop', [file]);
    zone.dispatchEvent(drop);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(over.defaultPrevented).toBe(false);
    expect(drop.defaultPrevented).toBe(false);
    expect(uploader.value()).toEqual([]);
  });

  it('accepts drops on the projected trigger in trigger mode', async () => {
    const file = new File(['hello'], 'trigger.txt', { type: 'text/plain' });
    const { fixture, uploader, el } = await render('trigger');
    const trigger = el.querySelector<HTMLElement>('.shk-file-upload-trigger')!;

    expect(trigger).toBeTruthy();
    expect(el.querySelector('.shk-file-upload-dropzone')).toBeNull();

    trigger.dispatchEvent(dragEvent('dragover', [file]));
    fixture.detectChanges();
    expect(trigger.classList.contains('drag-over')).toBe(true);

    trigger.dispatchEvent(dragEvent('drop', [file]));
    fixture.detectChanges();
    await fixture.whenStable();
    expect(uploader.value()).toEqual([file]);
    expect(trigger.classList.contains('drag-over')).toBe(false);
  });
});
