import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { BreadcrumbItem, BreadcrumbService } from './breadcrumb.service';

export type BreadcrumbSeparator = 'chevron' | 'slash' | 'arrow';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Navigation breadcrumb showing the current page hierarchy. Can be fed with
 * static items or driven by the shared BreadcrumbService.
 */
@Component({
  selector: 'shk-breadcrumb',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav class="shk-breadcrumb" [attr.aria-label]="navLabel()">
      <ol class="shk-breadcrumb-list">
        @for (item of resolvedItems(); track $index; let last = $last) {
          <li class="shk-breadcrumb-item">
            @if (!last && item.route) {
              <a
                [routerLink]="item.route"
                class="shk-breadcrumb-link"
                [attr.aria-current]="null"
              >
                {{ item.label }}
              </a>
            } @else {
              <span
                class="shk-breadcrumb-current"
                [attr.aria-current]="last ? 'page' : null"
              >
                {{ item.label }}
              </span>
            }
            @if (!last) {
              <span class="shk-breadcrumb-separator" aria-hidden="true">
                @switch (separator()) {
                  @case ('slash') {
                    <span class="shk-breadcrumb-separator-text">/</span>
                  }
                  @case ('arrow') {
                    <span class="shk-breadcrumb-separator-text">&gt;</span>
                  }
                  @default {
                    <svg
                      class="shk-breadcrumb-separator-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  }
                }
              </span>
            }
          </li>
        }
      </ol>
    </nav>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-breadcrumb {
        display: block;
      }
      .shk-breadcrumb-list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: 0.375rem;
        list-style: none;
        margin: 0;
        padding: 0;
        font-size: 0.9375rem;
        line-height: 1.25rem;
      }
      .shk-breadcrumb-item {
        display: inline-flex;
        align-items: center;
        gap: 0.375rem;
        min-width: 0;
      }
      .shk-breadcrumb-link {
        color: var(--shk-surface-500);
        text-decoration: none;
        transition: color 0.15s ease;
        cursor: pointer;
      }
      .shk-breadcrumb-link:hover {
        color: var(--shk-primary-700);
      }
      .shk-breadcrumb-current {
        color: var(--shk-primary-700);
        font-weight: 600;
      }
      .shk-breadcrumb-separator {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        color: var(--shk-surface-300);
        user-select: none;
        margin: 0 0.25rem;
      }
      .shk-breadcrumb-separator-text {
        font-size: 0.875rem;
      }
      .shk-breadcrumb-separator-icon {
        width: 0.875rem;
        height: 0.875rem;
      }

      /* Dark: light primary text (the 700 used in light mode is too dark here). */
      :host-context(.dark) .shk-breadcrumb-link:hover,
      .dark .shk-breadcrumb-link:hover {
        color: var(--shk-primary-400);
      }
    `,
  ],
})
export class BreadcrumbComponent implements OnInit, OnDestroy {
  private readonly breadcrumbService = inject(BreadcrumbService);

  /** Static list of breadcrumb items. Takes precedence over the service items. */
  items = input<BreadcrumbItem[]>([]);
  /** Visual separator between items: 'chevron', 'slash' or 'arrow'. */
  separator = input<BreadcrumbSeparator>('chevron');
  /** When true, subscribes to the BreadcrumbService to resolve items. */
  useService = input<boolean>(true);
  /** Accessible name of the `<nav>` (`breadcrumb.label`, English "Breadcrumb"); set it when a page has more than one. */
  ariaLabel = input<string>('');
  private readonly labels = inject(ShkLabels);
  protected readonly navLabel = computed(() => this.ariaLabel() || this.labels.t('breadcrumb.label'));

  /** Items received from the BreadcrumbService. */
  protected serviceItems = signal<BreadcrumbItem[]>([]);

  /** Final items: static `items` if provided, otherwise the service items. */
  protected resolvedItems = computed<BreadcrumbItem[]>(() => {
    const staticItems = this.items();
    if (staticItems.length > 0) return staticItems;
    if (this.useService()) return this.serviceItems();
    return [];
  });

  /** Active subscription to the breadcrumb stream. */
  private serviceSub: { unsubscribe(): void } | null = null;

  constructor() {
    effect(() => {
      this.resolvedItems();
    });
  }

  /** Subscribes to the BreadcrumbService when `useService` is enabled. */
  ngOnInit(): void {
    if (this.useService()) {
      this.serviceSub = this.breadcrumbService.breadcrumbs$.subscribe((items) => {
        this.serviceItems.set(items);
      });
    }
  }

  /** Unsubscribes from the breadcrumb stream to avoid leaks. */
  ngOnDestroy(): void {
    this.serviceSub?.unsubscribe();
  }
}
