import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type CardVariant = 'outlined' | 'elevated' | 'flat';
export type CardPadding = 'none' | 'small' | 'medium' | 'large';

/**
 * Container with optional media, header (title, subtitle, actions), body and
 * footer. Each slot is hidden when it has nothing.
 *
 * ```html
 * <shk-card title="Invoice #204" subtitle="Due in 5 days">
 *   <button card-actions type="button">…</button>
 *   <p>Body</p>
 *   <div card-footer>…</div>
 * </shk-card>
 * ```
 *
 * Slots: `[card-media]` (edge to edge, on top), `[card-header]` (under the
 * title), `[card-actions]` (right of the title), default (body),
 * `[card-footer]`.
 */
@Component({
  selector: 'shk-card',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div [class]="cardClass()">
      <div class="shk-card-media"><ng-content select="[card-media]" /></div>
      <div class="shk-card-header">
        @if (title() || subtitle()) {
          <div class="shk-card-heading">
            @if (title()) {
              <div class="shk-card-title" role="heading" [attr.aria-level]="headingLevel()">{{ title() }}</div>
            }
            @if (subtitle()) {
              <p class="shk-card-subtitle">{{ subtitle() }}</p>
            }
            <ng-content select="[card-header]" />
          </div>
        } @else {
          <ng-content select="[card-header]" />
        }
        <div class="shk-card-actions"><ng-content select="[card-actions]" /></div>
      </div>
      <div class="shk-card-body"><ng-content /></div>
      <div class="shk-card-footer"><ng-content select="[card-footer]" /></div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-card {
        --shk-card-pad: 1.25rem;
        display: flex;
        flex-direction: column;
        height: 100%;
        box-sizing: border-box;
        overflow: hidden;
        border-radius: 0.75rem;
        background-color: #ffffff;
        color: var(--shk-surface-800);
      }
      :host-context(.dark) .shk-card {
        background-color: var(--shk-surface-50);
      }
      .shk-card-outlined {
        border: 1px solid var(--shk-surface-200);
      }
      .shk-card-elevated {
        border: 1px solid var(--shk-surface-100);
        box-shadow:
          0 1px 3px rgba(0, 0, 0, 0.08),
          0 4px 12px -4px rgba(0, 0, 0, 0.08);
      }
      :host-context(.dark) .shk-card-elevated {
        border-color: var(--shk-surface-200);
        box-shadow: 0 4px 16px -4px rgba(0, 0, 0, 0.6);
      }
      .shk-card-flat {
        background-color: var(--shk-surface-50);
      }
      /* A translucent tint: visible on any dark background behind it. */
      :host-context(.dark) .shk-card-flat {
        background-color: color-mix(in srgb, var(--shk-surface-200) 55%, transparent);
      }
      .shk-card-interactive {
        cursor: pointer;
        transition:
          box-shadow 0.15s ease,
          border-color 0.15s ease,
          transform 0.15s ease;
      }
      .shk-card-interactive:hover {
        border-color: var(--shk-primary-300);
        box-shadow: 0 6px 18px -6px rgba(0, 0, 0, 0.15);
      }
      .shk-card-interactive:focus-within {
        border-color: var(--shk-primary-500);
      }
      .shk-card-pad-none {
        --shk-card-pad: 0;
      }
      .shk-card-pad-small {
        --shk-card-pad: 0.75rem;
      }
      .shk-card-pad-large {
        --shk-card-pad: 1.75rem;
      }
      .shk-card-media:empty,
      .shk-card-actions:empty,
      .shk-card-header:not(:has(> :not(.shk-card-actions:empty))),
      .shk-card-footer:empty {
        display: none;
      }
      /* Projected media (img, video…) fills the card width. */
      .shk-card-media ::ng-deep > * {
        display: block;
        width: 100%;
      }
      .shk-card-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 0.75rem;
        padding: var(--shk-card-pad) var(--shk-card-pad) 0;
      }
      .shk-card-heading {
        min-width: 0;
      }
      .shk-card-title {
        margin: 0;
        font-size: 1rem;
        font-weight: 600;
        line-height: 1.4;
        color: var(--shk-surface-900);
      }
      .shk-card-subtitle {
        margin: 0.125rem 0 0;
        font-size: 0.8125rem;
        color: var(--shk-surface-500);
      }
      .shk-card-actions {
        display: flex;
        flex-shrink: 0;
        align-items: center;
        gap: 0.25rem;
      }
      .shk-card-body {
        flex: 1;
        padding: var(--shk-card-pad);
        font-size: 0.875rem;
        line-height: 1.5;
      }
      .shk-card-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 0.75rem var(--shk-card-pad);
        border-top: 1px solid var(--shk-surface-100);
      }
      :host-context(.dark) .shk-card-footer {
        border-top-color: var(--shk-surface-200);
      }
    `,
  ],
})
export class CardComponent {
  title = input<string>('');
  subtitle = input<string>('');
  /** Heading level of the title for screen readers (default 3). */
  headingLevel = input<number>(3);
  variant = input<CardVariant>('outlined');
  padding = input<CardPadding>('medium');
  /** Hover and focus styles, for a card that is clickable as a whole. */
  interactive = input<boolean>(false);

  protected readonly cardClass = computed(() =>
    [
      'shk-card',
      `shk-card-${this.variant()}`,
      `shk-card-pad-${this.padding()}`,
      this.interactive() ? 'shk-card-interactive' : '',
    ]
      .filter(Boolean)
      .join(' '),
  );
}
