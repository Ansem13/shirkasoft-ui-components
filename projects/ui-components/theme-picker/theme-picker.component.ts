import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import {
  SHK_THEME_PRESETS,
  SURFACE_PALETTES,
  ShkConfigService,
} from 'shirkasoft-ui-components/config';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** A primary color offered by the picker. */
export interface ShkPickerColor {
  /** Hex color; it becomes `--shk-primary-600` (`theme.primary`). */
  color: string;
  /** Accessible name / tooltip. */
  label: string;
}

/**
 * Default primary colors (Tailwind 600 shades). Red and rose are left out on
 * purpose: red is reserved for danger states.
 */
export const DEFAULT_PRIMARY_COLORS: readonly ShkPickerColor[] = [
  { color: '#334155', label: 'Noir' },
  { color: '#059669', label: 'Emerald' },
  { color: '#16a34a', label: 'Green' },
  { color: '#65a30d', label: 'Lime' },
  { color: '#ea580c', label: 'Orange' },
  { color: '#d97706', label: 'Amber' },
  { color: '#ca8a04', label: 'Yellow' },
  { color: '#0d9488', label: 'Teal' },
  { color: '#0891b2', label: 'Cyan' },
  { color: '#0284c7', label: 'Sky' },
  { color: '#2563eb', label: 'Blue' },
  { color: '#4f46e5', label: 'Indigo' },
  { color: '#7c3aed', label: 'Violet' },
  { color: '#9333ea', label: 'Purple' },
  { color: '#c026d3', label: 'Fuchsia' },
  { color: '#db2777', label: 'Pink' },
];

let pickerCounter = 0;

/**
 * Theme customizer: a palette button that opens a panel to pick the primary
 * color, the surface (neutral) palette and a theme preset at runtime.
 *
 * It edits the `theme.primary`, `theme.surface` and `theme.name` options, so it
 * needs `provideShk(withTheme(...))`; add `withPersistence()` to remember the
 * choice. Without `withTheme()` it renders nothing.
 *
 * ```html
 * <shk-theme-picker />
 * ```
 */
@Component({
  selector: 'shk-theme-picker',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  host: {
    class: 'shk-theme-picker',
    '(document:pointerdown)': 'onDocumentPointerDown($event)',
    '(document:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (available) {
      <button
        #trigger
        type="button"
        class="shk-tp-trigger"
        aria-haspopup="dialog"
        [attr.aria-expanded]="open()"
        [attr.aria-controls]="panelId"
        [attr.aria-label]="triggerLabel()"
        [attr.title]="triggerLabel()"
        (click)="toggle()"
      >
        <svg [shkIcon]="paletteIcon" class="shk-tp-trigger-icon"></svg>
      </button>

      @if (open()) {
        <div class="shk-tp-panel _shk-bg-panel-raised" role="dialog" [id]="panelId" [attr.aria-label]="triggerLabel()">
          <div class="shk-tp-section">
            <span class="shk-tp-title" [id]="panelId + '-primary'">{{ primaryLabel() }}</span>
            <div class="shk-tp-swatches" role="group" [attr.aria-labelledby]="panelId + '-primary'">
              @for (item of primaryColors(); track item.color) {
                <button
                  type="button"
                  class="shk-tp-swatch"
                  [style.background-color]="item.color"
                  [class.is-selected]="item.color.toLowerCase() === activePrimary()"
                  [attr.aria-pressed]="item.color.toLowerCase() === activePrimary()"
                  [attr.aria-label]="item.label"
                  [attr.title]="item.label"
                  (click)="setPrimary(item.color)"
                ></button>
              }
            </div>
          </div>

          @if (showSurface()) {
            <div class="shk-tp-section">
              <span class="shk-tp-title" [id]="panelId + '-surface'">{{ surfaceLabel() }}</span>
              <div class="shk-tp-swatches" role="group" [attr.aria-labelledby]="panelId + '-surface'">
                @for (item of surfaces; track item.name) {
                  <button
                    type="button"
                    class="shk-tp-swatch"
                    [style.background-color]="item.color"
                    [class.is-selected]="item.name === activeSurface()"
                    [attr.aria-pressed]="item.name === activeSurface()"
                    [attr.aria-label]="item.label"
                    [attr.title]="item.label"
                    (click)="setSurface(item.name)"
                  ></button>
                }
              </div>
            </div>
          }

          @if (showPresets() && presets.length > 1) {
            <div class="shk-tp-section">
              <span class="shk-tp-title" [id]="panelId + '-presets'">{{ presetsLabel() }}</span>
              <div class="shk-tp-segmented" role="group" [attr.aria-labelledby]="panelId + '-presets'">
                @for (preset of presets; track preset.name) {
                  <button
                    type="button"
                    class="shk-tp-segment"
                    [class.is-active]="preset.name === themeName() && isPresetPure()"
                    [attr.aria-pressed]="preset.name === themeName() && isPresetPure()"
                    (click)="setPreset(preset.name)"
                  >
                    {{ preset.label }}
                  </button>
                }
              </div>
            </div>
          }
        </div>
      }
    }
  `,
  styles: [
    `
      :host { position: relative; display: inline-flex; }
      .shk-tp-trigger {
        display: grid; place-items: center; width: 2.25rem; height: 2.25rem;
        border: 0; border-radius: 9999px; cursor: pointer; color: #fff;
        background-color: var(--shk-primary-600); transition: filter 0.15s ease;
      }
      .shk-tp-trigger:hover { filter: brightness(1.1); }
      .shk-tp-trigger:focus-visible { outline: 2px solid var(--shk-primary-600); outline-offset: 2px; }
      .shk-tp-trigger-icon { width: 1.15rem; height: 1.15rem; }
      .shk-tp-panel {
        position: absolute; top: calc(100% + 0.5rem); right: 0; z-index: 70;
        width: max-content; max-width: min(19rem, calc(100vw - 1.5rem));
        padding: 0.875rem 1rem 1rem; border-radius: 0.75rem;
        border: 1px solid var(--shk-surface-200);
        box-shadow: 0 10px 30px rgb(0 0 0 / 0.14);
        display: grid; gap: 0.875rem; text-align: left;
      }
      .shk-tp-title { display: block; margin-bottom: 0.5rem; font-size: 0.8125rem; font-weight: 600; color: var(--shk-surface-600); }
      .shk-tp-swatches { display: grid; grid-template-columns: repeat(8, 1.375rem); gap: 0.5rem; }
      .shk-tp-swatch {
        width: 1.375rem; height: 1.375rem; padding: 0; border: 0; border-radius: 9999px; cursor: pointer;
        transition: transform 0.12s ease;
      }
      .shk-tp-swatch:hover { transform: scale(1.12); }
      .shk-tp-swatch:focus-visible, .shk-tp-swatch.is-selected {
        outline: 2px solid var(--shk-surface-800); outline-offset: 2px;
      }
      .shk-tp-segmented {
        display: flex; flex-wrap: wrap; gap: 0.25rem; padding: 0.25rem;
        border-radius: 0.5rem; background-color: var(--shk-surface-100);
      }
      .shk-tp-segment {
        padding: 0.3rem 0.65rem; border: 0; border-radius: 0.375rem; background: transparent;
        font-size: 0.8125rem; color: var(--shk-surface-600); cursor: pointer;
      }
      .shk-tp-segment:hover { color: var(--shk-surface-800); }
      .shk-tp-segment:focus-visible { outline: 2px solid var(--shk-primary-600); outline-offset: 1px; }
      .shk-tp-segment.is-active {
        background-color: var(--shk-surface-50); color: var(--shk-surface-900);
        font-weight: 600; box-shadow: 0 1px 2px rgb(0 0 0 / 0.12);
      }
    `,
  ],
})
export class ThemePickerComponent {
  private readonly config = inject(ShkConfigService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly trigger = viewChild<ElementRef<HTMLButtonElement>>('trigger');

  /** Primary colors offered. */
  readonly primaryColors = input<readonly ShkPickerColor[]>(DEFAULT_PRIMARY_COLORS);
  /** Shows the surface (neutral palette) section. */
  readonly showSurface = input<boolean>(true);
  /** Shows the theme presets section (needs more than one preset). */
  readonly showPresets = input<boolean>(true);
  /** Accessible name and tooltip of the button. */
  readonly triggerLabel = input<string>('Personalizar tema');
  readonly primaryLabel = input<string>('Primario');
  readonly surfaceLabel = input<string>('Superficie');
  readonly presetsLabel = input<string>('Temas');

  /** `theme.*` options exist only when the app uses `withTheme()`. */
  protected readonly available = this.config.has('theme.primary') && this.config.has('theme.surface');
  protected readonly open = signal(false);
  protected readonly panelId = `shk-theme-picker-${++pickerCounter}`;
  protected readonly paletteIcon = getIcon('palette');
  protected readonly presets = inject(SHK_THEME_PRESETS);

  /** Surface palettes, each shown with its 500 shade. */
  protected readonly surfaces = Object.entries(SURFACE_PALETTES).map(([name, palette]) => ({
    name,
    label: palette.label,
    color: palette.scale[5],
  }));

  protected readonly themeName = computed(() =>
    this.available ? this.config.get<string>('theme.name')() : '',
  );
  private readonly currentPreset = computed(() =>
    this.presets.find((preset) => preset.name === this.themeName()),
  );
  private readonly primaryOverride = computed(() =>
    this.available ? this.config.get<string>('theme.primary')() : '',
  );
  private readonly surfaceOverride = computed(() =>
    this.available ? this.config.get<string>('theme.surface')() : '',
  );

  /** Primary color in use: the override, else the preset's own (lowercase hex). */
  protected readonly activePrimary = computed(() =>
    (this.primaryOverride() || this.currentPreset()?.primary || '').toLowerCase(),
  );
  /** Surface palette in use: the override, else the preset's own. */
  protected readonly activeSurface = computed(
    () => this.surfaceOverride() || this.currentPreset()?.surface || '',
  );
  /** True while no primary/surface override is applied on top of the preset. */
  protected readonly isPresetPure = computed(() => !this.primaryOverride() && !this.surfaceOverride());

  protected toggle(): void {
    this.open.update((open) => !open);
  }

  protected setPrimary(color: string): void {
    // Picking the preset's own color clears the override instead of pinning it.
    const own = this.currentPreset()?.primary.toLowerCase();
    this.config.set('theme.primary', color.toLowerCase() === own ? '' : color);
  }

  protected setSurface(name: string): void {
    this.config.set('theme.surface', name === this.currentPreset()?.surface ? '' : name);
  }

  /** Applies a theme pack and clears the primary/surface overrides. */
  protected setPreset(name: string): void {
    this.config.set('theme.name', name);
    this.config.set('theme.primary', '');
    this.config.set('theme.surface', '');
  }

  protected onDocumentPointerDown(event: PointerEvent): void {
    if (this.open() && !this.host.nativeElement.contains(event.target as Node)) {
      this.open.set(false);
    }
  }

  protected onEscape(): void {
    if (!this.open()) return;
    this.open.set(false);
    this.trigger()?.nativeElement.focus();
  }
}
