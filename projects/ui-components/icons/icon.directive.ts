import { Directive, ElementRef, afterNextRender, effect, inject, input } from '@angular/core';

/** A single SVG child of an icon: `[tag, attributes?]`. */
export type IconNode = ReadonlyArray<readonly [string, Readonly<Record<string, string | number>>?]>;

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 *
 * Renders an icon from plain SVG data on any `<svg>` element:
 *
 * ```html
 * <svg [shkIcon]="iconNodes['plus']" class="w-4 h-4"></svg>
 * ```
 *
 * Using data instead of one Angular component per icon keeps the bundle small:
 * the icons ship as a few kilobytes of path definitions and no templates.
 */
@Directive({
  selector: 'svg[shkIcon]',
})
export class ShkIconDirective {
  private readonly svg = inject<ElementRef<SVGSVGElement>>(ElementRef).nativeElement;

  /** Icon data to render. */
  readonly shkIcon = input<IconNode | null>(null);

  /** Rendered width/height in pixels (CSS classes still win). */
  readonly size = input<number | string>(24);

  /** SVG stroke width. */
  readonly strokeWidth = input<number | string>(2);

  /** SVG stroke color. */
  readonly color = input<string>('currentColor');

  constructor() {
    effect(() => {
      const node = this.shkIcon();
      const svg = this.svg;

      svg.setAttribute('xmlns', SVG_NS);
      svg.setAttribute('viewBox', '0 0 24 24');
      svg.setAttribute('width', String(this.size()));
      svg.setAttribute('height', String(this.size()));
      svg.setAttribute('fill', 'none');
      svg.setAttribute('stroke', this.color());
      svg.setAttribute('stroke-width', String(this.strokeWidth()));
      svg.setAttribute('stroke-linecap', 'round');
      svg.setAttribute('stroke-linejoin', 'round');

      this.syncAriaHidden();

      while (svg.firstChild) svg.removeChild(svg.firstChild);
      if (!node) return;

      // Use the element's own document instead of the global one so the
      // directive also works during server-side rendering.
      const doc = svg.ownerDocument;
      for (const [tag, attrs] of node) {
        const child = doc.createElementNS(SVG_NS, tag);
        if (attrs) {
          for (const [name, value] of Object.entries(attrs)) {
            child.setAttribute(name, String(value));
          }
        }
        svg.appendChild(child);
      }
    });

    // Attribute bindings such as `[attr.aria-label]` may land after the first
    // effect run; re-check once the first render has completed.
    afterNextRender(() => this.syncAriaHidden());
  }

  /** True while `aria-hidden` on the host was set by this directive. */
  private ownsAriaHidden = false;

  /**
   * Decorative by default (same as @lucide/angular): hide the icon from
   * assistive tech unless it is labelled or has a role. Never touches an
   * `aria-hidden` the consumer set themselves.
   */
  private syncAriaHidden(): void {
    const svg = this.svg;
    const labelled =
      svg.hasAttribute('aria-label') ||
      svg.hasAttribute('aria-labelledby') ||
      svg.hasAttribute('role');

    if (labelled) {
      if (this.ownsAriaHidden) {
        svg.removeAttribute('aria-hidden');
        this.ownsAriaHidden = false;
      }
    } else if (!svg.hasAttribute('aria-hidden')) {
      svg.setAttribute('aria-hidden', 'true');
      this.ownsAriaHidden = true;
    }
  }
}
