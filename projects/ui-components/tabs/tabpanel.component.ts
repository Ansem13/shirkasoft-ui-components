import { Component, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { TabsService } from './tabs.service';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Content section shown only while its value is the active tab. */
@Component({
  selector: 'shk-tabpanel',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (active()) {
      <div class="shk-tabpanel" role="tabpanel">
        <ng-content></ng-content>
      </div>
    }
  `,
})
export class TabPanelComponent {
  /** Value that links this panel to its tab. */
  value = input<any>(undefined);

  /** Shared service used to read the active tab value. */
  protected tabsSvc = inject(TabsService);
  /** Whether this panel is the active one. */
  protected active = computed(() => this.tabsSvc.active() === this.value());
}
