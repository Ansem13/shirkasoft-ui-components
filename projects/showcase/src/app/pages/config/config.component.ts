import { Component, computed, inject, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import {
  ShkConfigService,
  ShkOptionEntry,
  formatCurrency,
  formatDate,
  resolveDateFormat,
} from '@shirkasoft/ui-components/config';
import { DatePickerComponent } from '@shirkasoft/ui-components/date-picker';
import { PriceInputComponent } from '@shirkasoft/ui-components/price-input';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { TagComponent } from '@shirkasoft/ui-components/tag';
import { ThemePickerComponent } from '@shirkasoft/ui-components/theme-picker';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

/** Field styling shared by the native editors of the registry. */
const FIELD =
  'shk-control block w-full px-3 py-2 text-sm rounded-lg border _shk-border _shk-bg-surface-50 _shk-text-surface-700';

@Component({
  selector: 'showcase-config',
  imports: [
    TranslocoModule,
    ShowcaseExample,
    DatePickerComponent,
    PriceInputComponent,
    ButtonComponent,
    TagComponent,
    ThemePickerComponent,
  ],
  template: `
    <div class="w-full space-y-6">
      <div class="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 class="text-xl font-bold _shk-text-surface-800">{{ 'config.title' | transloco }}</h2>
          <p class="text-sm _shk-text-surface-400 mt-1">{{ 'config.desc' | transloco }}</p>
        </div>
        <shk-button
          [label]="'config.resetAll' | transloco"
          icon="refresh"
          severity="secondary"
          [outlined]="true"
          (onClick)="resetAll()"
        />
      </div>

      <showcase-example [title]="'config.preview' | transloco" [snippets]="previewSnippets">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
          <shk-date-picker [label]="'config.previewDate' | transloco" [(value)]="date" />
          <shk-price-input [label]="'config.previewAmount' | transloco" [(value)]="amount" inputId="cfg-amount" />
          <div class="space-y-2 text-sm">
            <div class="flex justify-between gap-3">
              <span class="_shk-text-surface-500">{{ 'config.formattedDate' | transloco }}</span>
              <code class="_shk-text-surface-800">{{ formattedDate() }}</code>
            </div>
            <div class="flex justify-between gap-3">
              <span class="_shk-text-surface-500">{{ 'config.formattedAmount' | transloco }}</span>
              <code class="_shk-text-surface-800">{{ formattedAmount() }}</code>
            </div>
            <div class="flex flex-wrap gap-2 pt-1">
              <shk-button [label]="'config.primaryButton' | transloco" icon="check" />
              <shk-tag [value]="'config.primaryTag' | transloco" severity="success" />
            </div>
          </div>
        </div>
      </showcase-example>

      <showcase-example [title]="'config.themeInline' | transloco" [snippets]="themeSnippets">
        <p class="text-sm _shk-text-surface-400 mb-4">{{ 'config.themeInlineDesc' | transloco }}</p>
        <div class="max-w-sm">
          <shk-theme-picker [inline]="true" />
        </div>
      </showcase-example>

      @for (module of config.modules(); track module) {
        <showcase-example
          [title]="moduleTitles[module] ? (moduleTitles[module] | transloco) : module"
          [snippets]="snippetsFor(module)"
        >
          <div class="divide-y divide-[color:var(--shk-surface-200)]">
            @for (option of optionsOf(module); track option.key) {
              <div class="grid grid-cols-1 md:grid-cols-[1fr_minmax(0,18rem)] gap-3 py-3 first:pt-0 last:pb-0">
                <div class="min-w-0">
                  <div class="flex flex-wrap items-center gap-2">
                    <label class="text-sm font-medium _shk-text-surface-800" [attr.for]="'opt-' + option.key">
                      {{ option.label || option.key }}
                    </label>
                    <code class="text-xs px-1.5 py-0.5 rounded _shk-bg-surface-100 _shk-text-surface-500">{{ option.key }}</code>
                    @if (!option.isDefault) {
                      <button
                        type="button"
                        class="text-xs _shk-text-primary hover:underline"
                        (click)="config.reset(option.key)"
                      >
                        {{ 'config.reset' | transloco }}
                      </button>
                    }
                  </div>
                  @if (option.description) {
                    <p class="text-xs _shk-text-surface-400 mt-0.5">{{ option.description }}</p>
                  }
                </div>

                <div>
                  @switch (option.type) {
                    @case ('select') {
                      <select
                        [id]="'opt-' + option.key"
                        [class]="field"
                        (change)="setChoice(option, $any($event.target).value)"
                      >
                        @for (choice of option.choices; track $index) {
                          <option [value]="$index" [selected]="isSelected(option, choice.value)">{{ choice.label }}</option>
                        }
                        @if (isCustomValue(option)) {
                          <option value="custom" selected>{{ option.value }}</option>
                        }
                      </select>
                      @if (option.allowCustom) {
                        <input
                          type="text"
                          [class]="field + ' mt-2'"
                          [placeholder]="('config.customValue' | transloco) + (customExamples[option.key] ? ' (' + customExamples[option.key] + ')' : '') + '…'"
                          [attr.aria-label]="('config.customValue' | transloco) + ': ' + (option.label || option.key)"
                          (change)="setCustom(option, $any($event.target))"
                        />
                      }
                    }
                    @case ('number') {
                      <input
                        type="number"
                        [id]="'opt-' + option.key"
                        [class]="field"
                        [value]="option.value"
                        [attr.min]="option.min ?? null"
                        [attr.max]="option.max ?? null"
                        (change)="setNumber(option, $any($event.target))"
                      />
                    }
                    @case ('color') {
                      <div class="flex items-center gap-2">
                        <input
                          type="color"
                          [id]="'opt-' + option.key"
                          class="h-9 w-14 rounded border _shk-border cursor-pointer bg-transparent"
                          [value]="option.value || '#059669'"
                          (input)="trySet(option, $any($event.target).value)"
                        />
                        <code class="text-xs _shk-text-surface-500">{{ option.value || ('config.themeColor' | transloco) }}</code>
                        @if (option.value) {
                          <button type="button" class="text-xs _shk-text-primary hover:underline" (click)="trySet(option, '')">
                            {{ 'config.clear' | transloco }}
                          </button>
                        }
                      </div>
                    }
                    @case ('boolean') {
                      <input
                        type="checkbox"
                        [id]="'opt-' + option.key"
                        [checked]="option.value"
                        (change)="trySet(option, $any($event.target).checked)"
                      />
                    }
                    @default {
                      <input
                        type="text"
                        [id]="'opt-' + option.key"
                        [class]="field"
                        [value]="option.value"
                        (change)="trySet(option, $any($event.target).value)"
                      />
                    }
                  }
                  @if (errors()[option.key]) {
                    <p class="text-xs mt-1 [color:var(--shk-error-600)]">{{ errors()[option.key] }}</p>
                  }
                </div>
              </div>
            }
          </div>
        </showcase-example>
      }
    </div>
  `,
})
export class ConfigPage {
  protected readonly config = inject(ShkConfigService);
  protected readonly field = FIELD;

  protected readonly date = signal<string | null>(this.todayIso());
  protected readonly amount = signal<number | null>(1234.5);
  /** Last validation error per option key. */
  protected readonly errors = signal<Record<string, string>>({});

  /** Today's date with the configured pattern and locale. */
  protected readonly formattedDate = computed(() => {
    const locale = this.config.get('dates.locale')();
    const pattern = resolveDateFormat(this.config.get('dates.format')(), locale);
    return formatDate(this.date() ?? new Date(), pattern, locale);
  });

  /** The preview amount as money with the configured currency and separators. */
  protected readonly formattedAmount = computed(() =>
    formatCurrency(
      this.amount() ?? 0,
      this.config.get('numbers.currency')(),
      this.config.get('numbers.locale')(),
      this.config.get('numbers.decimals')(),
    ),
  );

  /** Example of a custom value per option, shown in the "other value" field. */
  protected readonly customExamples: Record<string, string> = {
    'dates.locale': 'it-IT',
    'dates.format': 'EEE d/MM/yyyy',
    'numbers.locale': 'de-DE',
    'numbers.currency': 'COP',
  };

  /** i18n keys of the library modules; app modules show their own name. */
  protected readonly moduleTitles: Record<string, string> = {
    dates: 'config.modules.dates',
    numbers: 'config.modules.numbers',
    theme: 'config.modules.theme',
  };

  protected optionsOf(module: string): ShkOptionEntry[] {
    return this.config.options().filter((option) => option.module === module);
  }

  protected isSelected(option: ShkOptionEntry, value: unknown): boolean {
    return option.value === value;
  }

  /** A value set outside the choices (allowed with `allowCustom`). */
  protected isCustomValue(option: ShkOptionEntry): boolean {
    return !option.choices?.some((choice) => choice.value === option.value);
  }

  protected setChoice(option: ShkOptionEntry, index: string): void {
    if (index === 'custom') return;
    const choice = option.choices?.[Number(index)];
    if (choice) this.trySet(option, choice.value);
  }

  protected setCustom(option: ShkOptionEntry, input: HTMLInputElement): void {
    const value = input.value.trim();
    if (!value) return;
    if (this.trySet(option, value)) input.value = '';
  }

  /** Sets an option, showing the registry's validation error instead of throwing. */
  protected trySet(option: ShkOptionEntry, value: unknown): boolean {
    try {
      this.config.set(option.key, value);
      this.errors.update(({ [option.key]: _cleared, ...rest }) => rest);
      return true;
    } catch (error) {
      const message = error instanceof Error ? error.message.replace('[shk-config] ', '') : String(error);
      this.errors.update((current) => ({ ...current, [option.key]: message }));
      return false;
    }
  }

  /** Number editor: a rejected value is replaced by the option's current value. */
  protected setNumber(option: ShkOptionEntry, input: HTMLInputElement): void {
    if (!this.trySet(option, input.value)) input.value = String(option.value ?? '');
  }

  protected resetAll(): void {
    this.config.reset();
    this.errors.set({});
  }

  private todayIso(): string {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  protected snippetsFor(module: string): ShowcaseSnippet[] {
    return MODULE_SNIPPETS[module] ?? [];
  }

  protected readonly previewSnippets: ShowcaseSnippet[] = [
    {
      file: 'app.config.ts',
      code: `import { provideShk, withDates, withNumbers, withTheme } from 'shirkasoft-ui-components/config';

export const appConfig: ApplicationConfig = {
  providers: [
    provideShk(
      withDates({ locale: 'es', format: 'dd/MM/yyyy' }),
      withNumbers({ locale: 'es-ES', currency: 'EUR' }),
      withTheme({ defaultTheme: 'indigo', themes: { indigo: { primary: '#4f46e5', label: 'Índigo' } } }),
      // las opciones se guardan en localStorage (\`shk-config\`) por defecto
    ),
  ],
};`,
    },
    {
      file: 'settings.component.ts',
      code: `const config = inject(ShkConfigService);

config.options();                       // registro: definición + valor actual
config.get('dates.format')();           // signal → 'dd/MM/yyyy'
config.set('numbers.currency', 'CUP');  // todos los componentes se actualizan
config.reset('numbers.currency');       // vuelve al valor por defecto`,
    },
  ];

  /** Picker inline y capas de configuración (2.1). */
  protected readonly themeSnippets: ShowcaseSnippet[] = [
    {
      file: 'settings.component.html',
      code: `<!-- Sin botón ni popover: se incrusta en la pantalla -->
<shk-theme-picker [inline]="true" />`,
    },
    {
      file: 'app.config.ts',
      code: `provideShk(
  withTheme({
    defaultTheme: 'indigo',
    // El tema del sistema se guarda en la capa compartida (backend)
    scope: 'shared',
    themes: {
      indigo: {
        primary: '#4f46e5',                 // escala 50–950 clara y oscura
        label: 'Índigo',
        surface: 'slate',
        darkVars: { '--shk-surface-900': '#0b1120' },
      },
    },
  }),
  withSharedConfig({ provide: SHK_CONFIG_STORE, useClass: ApiConfigStore }),
)`,
    },
    {
      file: 'admin-config.component.ts',
      code: `const sync = inject(ShkConfigSync);

await sync.load();   // valores del sistema desde el backend
sync.preview();      // a partir de aquí, set() escribe en el borrador
// …el picker inline y los editores cambian el borrador en vivo…
await sync.save();   // borrador → backend (revisión + conflicto)
sync.discard();      // o se descarta sin tocar lo guardado`,
    },
  ];
}

const MODULE_SNIPPETS: Record<string, ShowcaseSnippet[]> = {
  dates: [
    {
      file: 'app.config.ts',
      code: `provideShk(
  withDates({
    locale: 'es',           // dates.locale
    format: 'dd/MM/yyyy',   // dates.format ('' = automático por idioma)
    displayStyle: 'long',   // dates.displayStyle: long | medium | short | format
    hourFormat: '24',       // dates.hourFormat
    weekStart: 1,           // dates.weekStart (null = según el idioma)
  }),
)`,
    },
    {
      file: 'component.html',
      code: `<!-- Los inputs del componente siguen mandando sobre la configuración -->
<shk-date-picker label="Entrega" dateFormat="yyyy-MM-dd" locale="en-US" />`,
    },
  ],
  numbers: [
    {
      file: 'app.config.ts',
      code: `provideShk(
  withNumbers({
    locale: 'es-ES',        // numbers.locale → 1.234,56
    currency: 'EUR',        // numbers.currency (ISO 4217)
    currencySymbol: '',     // numbers.currencySymbol ('' = el de la moneda)
    decimals: null,         // numbers.decimals (null = los de la moneda: USD 2, JPY 0)
  }),
)`,
    },
  ],
  theme: [
    {
      file: 'app.config.ts',
      code: `provideShk(
  withTheme({
    defaultTheme: 'indigo',
    defaultScheme: 'system',
    primary: '',            // theme.primary: color sobre cualquier tema ('' = el del tema)
    surface: '',            // theme.surface: slate | gray | zinc | neutral | stone
    scope: 'device',        // capa de escritura del picker (device = preferencia del usuario)
    themes: {
      indigo: { primary: '#4f46e5', label: 'Índigo' }, // escala 50–950 clara y oscura
      marca: '#0f766e',
    },
  }),
)`,
    },
    {
      file: 'app.config.ts',
      code: `// Los packs son datos: el CSS se genera en runtime, sin importar themes/*.css
withTheme({
  themes: {
    marca: {
      primary: '#0f766e',
      surface: 'stone',
      darkVars: { '--shk-surface-900': '#0b1120' },
    },
  },
})`,
    },
  ],
};
