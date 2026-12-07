/**
 * Phase 0 smoke test: proves that the Vitest builder, the zoneless providers
 * file and the library's dependency injection all work on the 1.x line.
 * It is replaced by the real configuration suites during the port.
 */
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ShkConfigService } from './config.service';

@Component({
  selector: 'shk-test-host',
  template: '<p>{{ value() }}</p>',
})
class HostComponent {
  readonly value = signal('ok');
}

describe('unit-test setup', () => {
  it('builds the test bed and injects a library service', () => {
    const config = TestBed.inject(ShkConfigService);

    expect(config).toBeInstanceOf(ShkConfigService);
    expect(typeof config.get).toBe('function');
    expect(typeof config.set).toBe('function');
  });

  it('renders a standalone component with signals', async () => {
    const fixture = TestBed.createComponent(HostComponent);
    await fixture.whenStable();

    expect(fixture.nativeElement.textContent).toContain('ok');
  });
});
