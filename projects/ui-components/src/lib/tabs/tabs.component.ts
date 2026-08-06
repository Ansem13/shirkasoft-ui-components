import { Component, effect, inject, model, input, ChangeDetectionStrategy } from '@angular/core';
import { TabsService } from './tabs.service';

/** Container for tab panels. Renders its projected shk-tablist/shh-tab content. */
@Component({
  selector: 'shk-tabs',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [TabsService],
  template: `
    <div class="shk-tabs">
      <ng-content></ng-content>
    </div>
  `,
})
export class TabsComponent {
  /** Currently active tab value. Two-way bindable with [(value)]. */
  value = model<any>(undefined);
  /** Allows the tab header to scroll horizontally when it overflows. */
  scrollable = input<boolean>(false);

  protected tabsSvc = inject(TabsService);

  constructor() {
    effect(() => {
      this.tabsSvc.active.set(this.value());
    });
    effect(() => {
      const active = this.tabsSvc.active();
      if (active !== this.value()) {
        this.value.set(active);
      }
    });
  }
}
