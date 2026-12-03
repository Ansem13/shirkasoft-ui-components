import { ChangeDetectionStrategy, Component, ElementRef, inject, input, signal, viewChild } from '@angular/core';
import { CURRENT_VERSION_ID, SHOWCASE_VERSIONS } from '../versions';

/**
 * Release-line selector (like PrimeNG's): every option links to the separate
 * documentation site of that line, built from its own branch.
 */
@Component({
  selector: 'showcase-version-switcher',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'relative inline-flex',
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    <button
      #trigger
      type="button"
      class="flex items-center gap-1 px-2.5 py-1.5 rounded-lg border _shk-border text-xs font-semibold _shk-text-surface-700 hover:[background-color:var(--shk-surface-100)] transition-colors"
      aria-haspopup="menu"
      [attr.aria-expanded]="open()"
      [attr.aria-label]="label() + ': ' + current.label + ' (' + current.angular + ')'"
      (click)="open.set(!open())"
    >
      {{ current.label }}
      <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m6 9 6 6 6-6" />
      </svg>
    </button>

    @if (open()) {
      <div
        role="menu"
        class="absolute right-0 top-[calc(100%+0.375rem)] z-[70] min-w-[11rem] p-1 rounded-lg border _shk-border _shk-bg-panel-raised shadow-lg"
      >
        @for (version of versions; track version.id) {
          <a
            role="menuitem"
            [href]="version.path"
            class="flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-md text-sm hover:[background-color:var(--shk-surface-100)]"
            [class._shk-text-primary]="version.id === current.id"
            [class.font-semibold]="version.id === current.id"
            [class._shk-text-surface-700]="version.id !== current.id"
            [attr.aria-current]="version.id === current.id ? 'page' : null"
          >
            <span>{{ version.label }}</span>
            <span class="text-xs _shk-text-surface-400">{{ version.angular }}</span>
          </a>
        }
      </div>
    }
  `,
})
export class VersionSwitcherComponent {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');

  /** Accessible name prefix ("Versión"). */
  readonly label = input('Versión');

  protected readonly versions = SHOWCASE_VERSIONS;
  protected readonly current =
    SHOWCASE_VERSIONS.find((v) => v.id === CURRENT_VERSION_ID) ?? SHOWCASE_VERSIONS[0];
  protected readonly open = signal(false);

  protected onDocumentPointerDown(event: PointerEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) this.open.set(false);
  }

  protected onEscape(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.trigger()?.nativeElement.focus();
  }
}
