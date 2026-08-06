import { Component, computed, inject, input, ChangeDetectionStrategy } from '@angular/core';
import { TabsService } from './tabs.service';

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

  protected tabsSvc = inject(TabsService);
  protected active = computed(() => this.tabsSvc.active() === this.value());
}
