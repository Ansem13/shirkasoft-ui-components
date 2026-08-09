import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** A single breadcrumb entry with an optional navigation route. */
export interface BreadcrumbItem {
  label: string;
  route?: string;
}

/**
 * Global breadcrumb state. Components and pages write the current trail via
 * `set()` and observatories read it through `breadcrumbs$`.
 */
@Injectable({
  providedIn: 'root',
})
export class BreadcrumbService {
  /** Internal buffer holding the current breadcrumb trail. */
  private breadcrumbsSubject = new BehaviorSubject<BreadcrumbItem[]>([]);
  /** Observable emitted with the latest breadcrumb trail. */
  breadcrumbs$: Observable<BreadcrumbItem[]> = this.breadcrumbsSubject.asObservable();

  /** Replaces the whole breadcrumb trail. */
  set(items: BreadcrumbItem[]): void {
    this.breadcrumbsSubject.next(items);
  }

  /** Empties the breadcrumb trail. */
  clear(): void {
    this.breadcrumbsSubject.next([]);
  }

  /** Returns the breadcrumb trail currently held (snapshot). */
  getCurrent(): BreadcrumbItem[] {
    return this.breadcrumbsSubject.getValue();
  }
}