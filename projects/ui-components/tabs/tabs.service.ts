import { Injectable, Signal, computed, signal } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Counter for unique id prefixes across tab sets. */
let nextTabsId = 0;

/** A tab as the shared state knows it: its value and whether it is disabled. */
export interface TabRegistration {
  value: Signal<any>;
  disabled: Signal<boolean>;
}

/** Shared state between shk-tabs and its tab/tabpanel children. */
@Injectable()
export class TabsService {
  /** Currently active tab value. */
  readonly active = signal<any>(undefined);
  /** Prefix for the ids that link each tab to its panel. */
  readonly idPrefix = `shk-tabs-${++nextTabsId}`;
  /** Tabs in creation (document) order. */
  private readonly tabs = signal<TabRegistration[]>([]);

  /**
   * Value of the tab that takes part in the Tab order: the active one, or the
   * first enabled tab when the active value matches none, so the tab list can
   * always be reached with the keyboard.
   */
  readonly focusableValue = computed(() => {
    const tabs = this.tabs();
    const active = this.active();
    if (tabs.some((t) => t.value() === active && !t.disabled())) return active;
    return tabs.find((t) => !t.disabled())?.value();
  });

  /** Sets the active tab to the given value. */
  select(value: any): void {
    this.active.set(value);
  }

  /** Called by each shk-tab when it is created; returns the unregister function. */
  register(tab: TabRegistration): () => void {
    this.tabs.update((list) => [...list, tab]);
    return () => this.tabs.update((list) => list.filter((t) => t !== tab));
  }

  /** id of the tab button and of the panel for a value. */
  tabId(value: any): string {
    return `${this.idPrefix}-tab-${this.keyOf(value)}`;
  }
  panelId(value: any): string {
    return `${this.idPrefix}-panel-${this.keyOf(value)}`;
  }

  /** Number per value (first use wins): unique ids whatever the value is. */
  private readonly keys = new Map<any, number>();
  private keyOf(value: any): number {
    let key = this.keys.get(value);
    if (key === undefined) {
      key = this.keys.size + 1;
      this.keys.set(value, key);
    }
    return key;
  }
}
