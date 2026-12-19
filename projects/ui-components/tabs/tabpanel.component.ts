import {
  Component,
  computed,
  inject,
  input,
  ChangeDetectionStrategy,
  ElementRef,
  afterEveryRender,
} from '@angular/core';

/** Elements that already give the panel a Tab stop. */
const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable]';
import { TabsService } from './tabs.service';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Content section shown only while its value is the active tab. */
@Component({
  selector: 'shk-tabpanel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (active()) {
      <div
        class="shk-tabpanel"
        role="tabpanel"
        [id]="tabsSvc.panelId(value())"
        [attr.aria-labelledby]="tabsSvc.tabId(value())"
      >
        <ng-content></ng-content>
      </div>
    }
  `,
  styles: [
    `
      /* Breathing room between the tab strip and the panel content. */
      .shk-tabpanel {
        padding-top: 0.75rem;
        animation: shk-tabpanel-in 0.15s ease-out;
      }
      @keyframes shk-tabpanel-in {
        from {
          opacity: 0;
        }
      }
    `,
  ],
})
export class TabPanelComponent {
  /** Value that links this panel to its tab. */
  value = input<any>(undefined);

  /** Shared service used to read the active tab value. */
  protected tabsSvc = inject(TabsService);
  /** Whether this panel is the active one. */
  protected active = computed(() => this.tabsSvc.active() === this.value());

  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef);
    // WAI-ARIA tabs: the panel is a Tab stop only when nothing inside is
    // focusable, so keyboard users can still reach its text.
    afterEveryRender({
      write: () => {
        const panel = host.nativeElement.querySelector<HTMLElement>('.shk-tabpanel');
        if (!panel) return;
        const needsStop = !panel.querySelector(FOCUSABLE);
        if (needsStop) panel.setAttribute('tabindex', '0');
        else panel.removeAttribute('tabindex');
      },
    });
  }
}
