import { Injectable, signal } from '@angular/core';

/** Shared state between shk-tabs and its projected tab/tabpanel children. */
@Injectable()
export class TabsService {
  readonly active = signal<any>(undefined);

  select(value: any): void {
    this.active.set(value);
  }
}
