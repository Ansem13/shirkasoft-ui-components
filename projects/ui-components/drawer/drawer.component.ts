import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { PortalDirective, ShkFocusTrapDirective } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type DrawerPosition = 'right' | 'left' | 'bottom';

const CLOSE_ICON: any = [
  ['path', { d: 'M18 6 6 18' }],
  ['path', { d: 'm6 6 12 12' }],
];

/** Length of the close animation, in ms (kept in sync with the CSS). */
const CLOSE_MS = 200;

let nextDrawerId = 0;

/**
 * Panel that slides in from an edge to show or edit something without
 * leaving the page (a row of a list, filters, settings).
 *
 * ```html
 * <shk-drawer [(open)]="editing" title="Edit customer" size="32rem">
 *   <form>…</form>
 *   <div drawer-footer>
 *     <button type="button" (click)="editing.set(false)">Cancel</button>
 *     <button type="submit">Save</button>
 *   </div>
 * </shk-drawer>
 * ```
 *
 * Modal by default: backdrop, focus kept inside, page scroll locked. With
 * `[modal]="false"` the page stays usable and Tab can leave the panel.
 * Escape and the backdrop close it (both can be turned off). The content is
 * created only while it is open.
 */
@Component({
  selector: 'shk-drawer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:keydown.escape)': 'onEscape($event)' },
  imports: [ShkIconDirective, PortalDirective, ShkFocusTrapDirective],
  template: `
    @if (rendered()) {
      <div shkPortal [class]="rootClass()">
        @if (modal()) {
          <div class="shk-drawer-backdrop" aria-hidden="true" (click)="onBackdrop()"></div>
        }
        <div
          #panel
          class="shk-drawer-panel"
          [shkFocusTrap]="modal()"
          role="dialog"
          [attr.aria-modal]="modal() || null"
          [attr.aria-labelledby]="title() ? titleId : null"
          [attr.aria-label]="!title() ? ariaLabel() || null : null"
          [style.--shk-drawer-size]="size()"
        >
          @if (title() || showClose()) {
            <div class="shk-drawer-header">
              <div class="shk-drawer-heading">
                @if (title()) {
                  <h2 class="shk-drawer-title" [id]="titleId">{{ title() }}</h2>
                }
                @if (subtitle()) {
                  <p class="shk-drawer-subtitle">{{ subtitle() }}</p>
                }
              </div>
              <ng-content select="[drawer-header]" />
              @if (showClose()) {
                <button type="button" class="shk-drawer-close" [attr.aria-label]="closeLabel()" (click)="close()">
                  <svg [shkIcon]="closeIcon" aria-hidden="true"></svg>
                </button>
              }
            </div>
          }
          <div class="shk-drawer-body" data-shk-dialog-content><ng-content /></div>
          <div class="shk-drawer-footer"><ng-content select="[drawer-footer]" /></div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .shk-drawer-root {
        position: fixed;
        inset: 0;
        z-index: 39;
        pointer-events: none;
      }
      .shk-drawer-backdrop {
        position: absolute;
        inset: 0;
        background-color: rgb(0 0 0 / 0.4);
        pointer-events: auto;
        animation: shk-drawer-fade 0.2s ease both;
      }
      .shk-drawer-panel {
        --shk-drawer-size: 28rem;
        position: absolute;
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        background-color: #ffffff;
        color: var(--shk-surface-800);
        box-shadow: 0 0 48px -12px rgba(0, 0, 0, 0.3);
        pointer-events: auto;
        animation: shk-drawer-in-right 0.22s cubic-bezier(0.21, 1.02, 0.73, 1) both;
      }
      .shk-drawer-panel:focus {
        outline: none;
      }
      /* Portaled to <body>: :host-context() does not reach it, so .dark too. */
      :host-context(.dark) .shk-drawer-panel,
      .dark .shk-drawer-panel {
        background-color: var(--shk-surface-100);
        box-shadow: 0 0 48px -8px rgba(0, 0, 0, 0.8);
      }
      .shk-drawer-right .shk-drawer-panel,
      .shk-drawer-left .shk-drawer-panel {
        top: 0;
        bottom: 0;
        width: min(var(--shk-drawer-size), 100vw);
      }
      .shk-drawer-right .shk-drawer-panel {
        right: 0;
        border-left: 1px solid var(--shk-surface-200);
      }
      .shk-drawer-left .shk-drawer-panel {
        left: 0;
        border-right: 1px solid var(--shk-surface-200);
        animation-name: shk-drawer-in-left;
      }
      .shk-drawer-bottom .shk-drawer-panel {
        left: 0;
        right: 0;
        bottom: 0;
        max-height: min(var(--shk-drawer-size), 90vh);
        border-top: 1px solid var(--shk-surface-200);
        border-radius: 0.75rem 0.75rem 0 0;
        animation-name: shk-drawer-in-bottom;
      }
      .shk-drawer-closing .shk-drawer-backdrop {
        animation: shk-drawer-fade 0.2s ease reverse both;
      }
      .shk-drawer-closing .shk-drawer-panel {
        animation-direction: reverse;
        animation-timing-function: ease-in;
      }
      .shk-drawer-header {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid var(--shk-surface-200);
      }
      .shk-drawer-heading {
        flex: 1;
        min-width: 0;
      }
      .shk-drawer-title {
        margin: 0;
        font-size: 1.0625rem;
        font-weight: 600;
        line-height: 1.4;
        color: var(--shk-surface-900);
      }
      .shk-drawer-subtitle {
        margin: 0.125rem 0 0;
        font-size: 0.8125rem;
        color: var(--shk-surface-500);
      }
      .shk-drawer-close {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 2rem;
        height: 2rem;
        margin: -0.25rem -0.5rem -0.25rem 0;
        padding: 0;
        border: 0;
        border-radius: 0.5rem;
        background: transparent;
        color: var(--shk-surface-500);
        cursor: pointer;
      }
      .shk-drawer-close:hover {
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-800);
      }
      /* Portaled to <body>: :host-context() does not reach it, so .dark too. */
      :host-context(.dark) .shk-drawer-close:hover,
      .dark .shk-drawer-close:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-drawer-close:focus-visible {
        outline: 2px solid var(--shk-primary-500);
        outline-offset: 1px;
      }
      .shk-drawer-close svg {
        width: 1.125rem;
        height: 1.125rem;
      }
      .shk-drawer-body {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: 1.25rem;
        overscroll-behavior: contain;
      }
      .shk-drawer-footer {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 0.5rem;
        padding: 0.875rem 1.25rem;
        border-top: 1px solid var(--shk-surface-200);
      }
      .shk-drawer-footer:empty {
        display: none;
      }
      @keyframes shk-drawer-fade {
        from {
          opacity: 0;
        }
      }
      @keyframes shk-drawer-in-right {
        from {
          transform: translateX(100%);
        }
      }
      @keyframes shk-drawer-in-left {
        from {
          transform: translateX(-100%);
        }
      }
      @keyframes shk-drawer-in-bottom {
        from {
          transform: translateY(100%);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .shk-drawer-panel,
        .shk-drawer-backdrop {
          animation-duration: 0.01ms !important;
        }
      }
    `,
  ],
})
export class DrawerComponent {
  private readonly labels = inject(ShkLabels);
  private readonly document = inject(DOCUMENT);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Whether the drawer is open. Two-way bindable. */
  open = model<boolean>(false);
  title = input<string>('');
  subtitle = input<string>('');
  /** Accessible name when there is no title. */
  ariaLabel = input<string>('');
  position = input<DrawerPosition>('right');
  /** Width (left/right) or height (bottom), any CSS length. */
  size = input<string>('28rem');
  /** Backdrop, focus kept inside and page scroll locked. */
  modal = input<boolean>(true);
  closeOnEscape = input<boolean>(true);
  closeOnBackdrop = input<boolean>(true);
  showClose = input<boolean>(true);

  /** Emitted after it opens. */
  opened = output<void>();
  /** Emitted after it closes (by the user or by `open` becoming false). */
  closed = output<void>();

  protected readonly closeIcon = CLOSE_ICON;
  protected readonly titleId = `shk-drawer-title-${++nextDrawerId}`;
  protected readonly closeLabel = computed(() => this.labels.t('common.close'));
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');

  /** In the DOM: open, or playing the close animation. */
  protected readonly rendered = signal(false);
  protected readonly closing = signal(false);
  private closeTimer: ReturnType<typeof setTimeout> | null = null;
  private restoreOverflow: (() => void) | null = null;

  protected readonly rootClass = computed(
    () =>
      `shk-drawer-root shk-drawer-${this.position()}${this.closing() ? ' shk-drawer-closing' : ''}${
        this.host.nativeElement.closest('.dark') ? ' dark' : ''
      }`,
  );

  constructor() {
    effect(() => {
      const open = this.open();
      untracked(() => (open ? this.show() : this.hide()));
    });
    effect(() => {
      const lock = this.rendered() && !this.closing() && this.modal();
      untracked(() => this.lockScroll(lock));
    });
    inject(DestroyRef).onDestroy(() => {
      if (this.closeTimer) clearTimeout(this.closeTimer);
      this.lockScroll(false);
    });
  }

  /** Closes it (same as setting `open` to false). */
  close(): void {
    this.open.set(false);
  }

  protected onBackdrop(): void {
    if (this.closeOnBackdrop()) this.close();
  }

  /**
   * Escape pressed inside the panel. Listened on `window`, the last stop, so
   * inner components (select, date picker…) that handle it call
   * `preventDefault()` first and only one layer closes at a time. Ignored
   * when the focus is elsewhere (a modal opened on top, the page behind a
   * non-modal drawer).
   */
  protected onEscape(event: Event): void {
    if (!this.closeOnEscape() || event.defaultPrevented || this.closing()) return;
    const panel = this.panel()?.nativeElement;
    if (!panel || !panel.contains(event.target as Node)) return;
    event.preventDefault();
    this.close();
  }

  private show(): void {
    if (this.closeTimer) {
      clearTimeout(this.closeTimer);
      this.closeTimer = null;
    }
    const wasRendered = this.rendered();
    this.closing.set(false);
    this.rendered.set(true);
    if (!wasRendered) this.opened.emit();
  }

  private hide(): void {
    if (!this.rendered() || this.closing()) return;
    this.closing.set(true);
    this.closeTimer = setTimeout(() => {
      this.closeTimer = null;
      this.closing.set(false);
      this.rendered.set(false);
      this.closed.emit();
    }, CLOSE_MS);
  }

  private lockScroll(lock: boolean): void {
    if (lock && !this.restoreOverflow) {
      const body = this.document.body;
      const previous = body.style.overflow;
      body.style.overflow = 'hidden';
      this.restoreOverflow = () => (body.style.overflow = previous);
    } else if (!lock && this.restoreOverflow) {
      this.restoreOverflow();
      this.restoreOverflow = null;
    }
  }
}
