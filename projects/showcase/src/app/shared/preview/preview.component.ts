import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import type { ComponentProperty } from '../../core/catalog';

type Values = Record<string, string | number | boolean>;

@Component({
  selector: 'pg-preview',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="relative rounded-lg overflow-hidden"
      [class.bg-checker]="false"
    >
      @if (showGrid()) {
        <div class="preview-grid pointer-events-none absolute inset-0 opacity-60"></div>
      }
      <div
        class="relative flex items-center justify-center min-h-[200px] p-8 transition-[background] duration-200"
        [class.dark]="themeMode() === 'dark'"
        [style.background]="background()"
      >
        <div
          class="w-full transition-all duration-300"
          [innerHTML]="renderedHtml()"
        ></div>
      </div>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .preview-grid {
        background-image:
          linear-gradient(to right, rgba(0, 0, 0, 0.06) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 0, 0, 0.06) 1px, transparent 1px);
        background-size: 24px 24px;
      }
      :host ::ng-deep shk-button,
      :host ::ng-deep shk-tag,
      :host ::ng-deep shk-text-field,
      :host ::ng-deep shk-toggle,
      :host ::ng-deep shk-select,
      :host ::ng-deep shk-notification,
      :host ::ng-deep shk-modal,
      :host ::ng-deep shk-confirm-dialog,
      :host ::ng-deep shk-date-picker,
      :host ::ng-deep shk-price-input,
      :host ::ng-deep shk-file-upload,
      :host ::ng-deep shk-chart,
      :host ::ng-deep shk-tooltip,
      :host ::ng-deep shk-sidebar,
      :host ::ng-deep shk-rail-sidebar,
      :host ::ng-deep shk-timeline,
      :host ::ng-deep shk-fieldset,
      :host ::ng-deep shk-wizard,
      :host ::ng-deep shk-skeleton,
      :host ::ng-deep shk-knob,
      :host ::ng-deep shk-tabs,
      :host ::ng-deep shk-loading-spinner {
        display: inline-block;
      }
    `,
  ],
})
export class PreviewComponent {
  template = input.required<string>();
  values = input.required<Values>();
  properties = input<ComponentProperty[]>([]);
  themeMode = input<'light' | 'dark' | 'high-contrast'>('light');
  showGrid = input<boolean>(false);
  background = input<string>('transparent');

  private sanitizer = inject(DomSanitizer);

  readonly renderedHtml = computed<SafeHtml>(() => {
    const tpl = this.template();
    const vals = this.values();
    const props = this.properties();
    // Replace {{prop}} tokens with property values.
    let html = tpl;
    for (const prop of props) {
      const value = vals[prop.name] ?? prop.defaultValue;
      const token = new RegExp(`{{\\s*${prop.name}\\s*}}`, 'g');
      const safeValue = this.formatValue(prop, value);
      html = html.replace(token, safeValue);
    }
    return this.sanitizer.bypassSecurityTrustHtml(html);
  });

  private formatValue(prop: ComponentProperty, value: unknown): string {
    if (typeof value === 'boolean') {
      return value ? 'true' : 'false';
    }
    if (value === '' || value === null || value === undefined) {
      return '';
    }
    return String(value);
  }
}