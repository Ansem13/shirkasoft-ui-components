/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';

import { NotificationComponent } from './notification.component';
import { NotificationService } from './notification.service';

async function render() {
  const fixture = TestBed.createComponent(NotificationComponent);
  const service = TestBed.inject(NotificationService);
  fixture.detectChanges();
  await fixture.whenStable();
  return { fixture, service, el: fixture.nativeElement as HTMLElement };
}

describe('NotificationComponent progress', () => {
  it('draws a progress bar that follows updateProgress()', async () => {
    const { fixture, service, el } = await render();

    const id = service.addNotification('Uploading', 'info', true);
    fixture.detectChanges();
    await fixture.whenStable();

    const bar = el.querySelector<HTMLElement>('[role="progressbar"]');
    expect(bar).not.toBeNull();
    expect(bar!.getAttribute('aria-valuenow')).toBe('0');

    service.updateProgress(id, 42.4);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(bar!.getAttribute('aria-valuenow')).toBe('42');
    expect(el.querySelector<HTMLElement>('.shk-toast-progress-bar')!.style.width).toBe('42%');
    expect(el.querySelector('.shk-toast-progress-value')!.textContent!.trim()).toBe('42%');
  });

  it('does not draw a bar for a plain notification', async () => {
    const { fixture, service, el } = await render();

    service.addNotification('Saved', 'success', false, 0);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(el.querySelector('.shk-toast')).not.toBeNull();
    expect(el.querySelector('[role="progressbar"]')).toBeNull();
  });
});
