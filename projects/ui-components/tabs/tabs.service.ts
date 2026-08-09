import { Injectable, signal } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Shared state between shk-abs and its tab/tabpanel children. */
@Injectable()
export class TabsService {
  /** Currently active tab value. */
  readonly active = signal<any>(undefined);

  /** Sets the active tab to the given value. */
  select(value: any): void {
    this.active.set(value);
  }
}
