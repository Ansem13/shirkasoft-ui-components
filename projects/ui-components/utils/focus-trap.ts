/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import {
  DOCUMENT,
  Directive,
  ElementRef,
  Injector,
  OnDestroy,
  OnInit,
  afterNextRender,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';

/** Elements that can take the focus with Tab. */
const FOCUSABLE = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'audio[controls]',
  'video[controls]',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Keeps the keyboard focus inside a dialog while it exists.
 *
 * Put it on the element that is created when the dialog opens and destroyed
 * when it closes (e.g. inside an `@if`). On creation it remembers the focused
 * element and moves the focus into the dialog: to the first element marked
 * `autofocus`/`data-autofocus`, else the first field or button inside the
 * element marked `data-shk-dialog-content`, else the first focusable element,
 * else the dialog itself. Tab and Shift+Tab wrap around inside it. On
 * destruction the focus goes back to the element that had it before.
 *
 * `[shkFocusTrap]="false"` keeps the initial focus and its return but lets
 * Tab leave the element (non-modal panels).
 */
@Directive({
  selector: '[shkFocusTrap]',
  host: {
    tabindex: '-1',
    '(keydown)': 'onKeydown($event)',
  },
})
export class ShkFocusTrapDirective implements OnInit, OnDestroy {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly document = inject(DOCUMENT);
  private readonly injector = inject(Injector);
  /** Element focused before the dialog opened, to give the focus back. */
  private previous: HTMLElement | null = null;
  /** Waits for content rendered later (e.g. a dynamic component). */
  private observer: MutationObserver | null = null;
  /** Whether Tab wraps inside the element (`false` for non-modal panels). */
  readonly trapTab = input(true, { alias: 'shkFocusTrap', transform: booleanAttribute });

  ngOnInit(): void {
    const active = this.document.activeElement;
    this.previous = active instanceof HTMLElement ? active : null;
    // The dialog content (a dynamic component) renders after the panel.
    afterNextRender(() => this.focusInitial(), { injector: this.injector });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.observer = null;
    const previous = this.previous;
    this.previous = null;
    if (!previous) return;
    // After the current change detection: a parent modal stops being `inert`
    // in the same pass that destroys its child, and an inert element can't
    // take the focus.
    queueMicrotask(() => {
      // Only when the focus was lost with the element (it is on <body> now):
      // a click on another field outside keeps that field focused.
      const active = this.document.activeElement;
      const lost = !active || active === this.document.body;
      if (previous.isConnected && lost) previous.focus({ preventScroll: true });
    });
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Tab' || !this.trapTab()) return;
    const items = this.focusables();
    const panel = this.host.nativeElement;
    if (items.length === 0) {
      event.preventDefault();
      panel.focus();
      return;
    }
    const first = items[0];
    const last = items[items.length - 1];
    const active = this.document.activeElement;
    if (event.shiftKey && (active === first || active === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  private focusInitial(): void {
    const panel = this.host.nativeElement;
    if (!panel.isConnected) return;
    // The user already moved the focus to something inside: leave it there.
    const active = this.document.activeElement;
    if (active !== panel && panel.contains(active)) return;

    const content = panel.querySelector<HTMLElement>('[data-shk-dialog-content]');
    if (content && content.childElementCount === 0 && typeof MutationObserver !== 'undefined') {
      // Content not rendered yet: hold the focus on the dialog and retry once
      // it arrives.
      panel.focus({ preventScroll: true });
      if (!this.observer) {
        this.observer = new MutationObserver(() => {
          if (content.childElementCount === 0) return;
          this.observer?.disconnect();
          this.observer = null;
          this.focusInitial();
        });
        this.observer.observe(content, { childList: true, subtree: true });
      }
      return;
    }

    const preferred = panel.querySelector<HTMLElement>('[autofocus], [data-autofocus]');
    const items = this.focusables();
    // The content goes before the header buttons.
    const inContent = content ? items.find((el) => content.contains(el)) : undefined;
    const target = preferred ?? inContent ?? items[0] ?? panel;
    target.focus({ preventScroll: true });
  }

  private focusables(): HTMLElement[] {
    return Array.from(this.host.nativeElement.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
      // checkVisibility() skips elements hidden with CSS (display: none…), so
      // the first/last used to wrap Tab are really focusable. Not in jsdom.
      (el) => !el.closest('[inert], [hidden]') && (el.checkVisibility?.() ?? true),
    );
  }
}
