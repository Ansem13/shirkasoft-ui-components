import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

export interface BreadcrumbItem {
  label: string;
  route?: string;
}

@Injectable({
  providedIn: 'root',
})
export class BreadcrumbService {
  private breadcrumbsSubject = new BehaviorSubject<BreadcrumbItem[]>([]);
  breadcrumbs$: Observable<BreadcrumbItem[]> = this.breadcrumbsSubject.asObservable();

  set(items: BreadcrumbItem[]): void {
    this.breadcrumbsSubject.next(items);
  }

  clear(): void {
    this.breadcrumbsSubject.next([]);
  }

  getCurrent(): BreadcrumbItem[] {
    return this.breadcrumbsSubject.getValue();
  }
}
