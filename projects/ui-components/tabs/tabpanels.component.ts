import { Component, ChangeDetectionStrategy } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Container that groups the shk-tabpanel content sections. */
@Component({
  selector: 'shk-tabpanels',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="shk-tabpanels">
      <ng-content></ng-content>
    </div>
  `,
  styles: [
    `
      .shk-tabpanels {
        display: block;
      }
    `,
  ],
})
export class TabpanelsComponent {}
