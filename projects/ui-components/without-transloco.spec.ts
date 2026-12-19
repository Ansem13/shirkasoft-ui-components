/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, Validators } from '@angular/forms';
import { describe, expect, it } from 'vitest';

import { SelectComponent } from './select/select.component';
import { TableComponent } from './table/table.component';
import { TextFieldComponent } from './text-field/text-field.component';

/**
 * Transloco is an optional peer: with no `provideTransloco()` the components
 * must render and show their built-in English texts.
 */
describe('components without Transloco', () => {
  it('table renders its page report and labels in English', async () => {
    const fixture = TestBed.createComponent(TableComponent);
    fixture.componentRef.setInput('columns', [{ field: 'name', header: 'Name' }]);
    fixture.componentRef.setInput(
      'data',
      Array.from({ length: 12 }, (_, i) => ({ name: `Row ${i + 1}` })),
    );
    fixture.detectChanges();
    await fixture.whenStable();

    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('Showing 1 to 10 of 12 records');
    expect(text).toContain('Rows per page');
  });

  it('text field shows the English required message', async () => {
    @Component({
      imports: [TextFieldComponent],
      template: `<shk-text-field label="Name" [control]="ctrl" />`,
    })
    class Host {
      ctrl = new FormControl('', Validators.required);
    }

    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    fixture.componentInstance.ctrl.markAsTouched();
    fixture.componentInstance.ctrl.updateValueAndValidity();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).textContent).toContain('This field is required');
  });

  it('select renders without a Transloco provider', async () => {
    const fixture = TestBed.createComponent(SelectComponent);
    fixture.componentRef.setInput('options', [{ label: 'A', value: 'a' }]);
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('button, [role="combobox"]')).not.toBeNull();
  });
});
