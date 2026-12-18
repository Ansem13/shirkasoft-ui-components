import { Component, effect, inject, model, input, ChangeDetectionStrategy } from '@angular/core';
import { TabsService } from './tabs.service';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Container for tab panels. Renders its projected shk-tablist/shh-tab content. */
@Component({
  selector: 'shk-tabs',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [TabsService],
  template: `
    <div class="shk-tabs">
      <ng-content></ng-content>
    </div>
  `,
  styles: [
    `
      .shk-tabs {
        display: block;
      }
    `,
  ],
})
export class TabsComponent {
  /** Currently active tab value. Two-way bindable with [(value)]. */
  value = model<any>(undefined);
  /** Allows the tab header to scroll horizontally when it overflows. */
  scrollable = input<boolean>(false);

  /** Shared service used to sync the active tab with the children. */
  protected tabsSvc = inject(TabsService);

  constructor() {
    // Push external value changes into the shared service.
    effect(() => {
      this.tabsSvc.active.set(this.value());
    });
    // Reflect child-side selections back into the two-way value.
    effect(() => {
      const active = this.tabsSvc.active();
      if (active !== this.value()) {
        this.value.set(active);
      }
    });
  }
}
