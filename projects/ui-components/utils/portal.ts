import { Directive, DestroyRef, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Moves a floating element (dropdown panel, popup, overlay) to `document.body`
 * so it always renders above the rest of the page.
 *
 * `position: fixed` + a high `z-index` is not enough on its own: an ancestor
 * with `transform`, `filter`, `backdrop-filter`, `contain`, or its own stacking
 * context (`z-index` + `position`, `sticky`, `opacity < 1`...) traps the element
 * inside it. Rendering it as a direct child of `body` avoids all of that.
 *
 * The element keeps being managed by Angular (bindings and listeners keep
 * working, and Angular removes it with `node.remove()` when it is hidden).
 * If the anchor lives inside a `.dark` container, the class is copied onto the
 * element so the dark theme (CSS variables, Tailwind `dark:` variants and
 * component `.dark .x` rules) still applies once it is outside the host.
 *
 * Returns a function that removes the element from the DOM; call it when the
 * owner component is destroyed so the element does not stay orphaned in `body`.
 */
export function portalToBody(element: HTMLElement, anchor?: HTMLElement | null): () => void {
  const doc = element.ownerDocument;
  if (element.parentNode !== doc.body) {
    doc.body.appendChild(element);
  }
  element.classList.toggle('dark', !!anchor?.closest('.dark'));
  return () => element.remove();
}

/**
 * Renders the host element in `document.body` (see `portalToBody`) once it is
 * rendered, and removes it when the element or its owner is destroyed.
 *
 * ```html
 * @if (isOpen()) {
 *   <div shkPortal class="fixed z-[9999]" [style.top.px]="top">...</div>
 * }
 * ```
 */
@Directive({ selector: '[shkPortal]', standalone: true })
export class PortalDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    let remove: (() => void) | null = null;
    afterNextRender(() => {
      const node = this.el.nativeElement;
      remove = portalToBody(node, node.parentElement);
    });
    inject(DestroyRef).onDestroy(() => remove?.());
  }
}
