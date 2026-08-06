import { Component, ChangeDetectionStrategy } from '@angular/core';

/** Container that groups the shk-tabpanel content sections. */
@Component({
  selector: 'shk-tabpanels',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="shk-tabpanels">
      <ng-content></ng-content>
    </div>
  `,
})
export class TabpanelsComponent {}
