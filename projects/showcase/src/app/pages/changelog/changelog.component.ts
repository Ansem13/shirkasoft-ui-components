import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PgIconComponent } from '../../shared/icon/icon.component';

interface Release {
  version: string;
  date: string;
  highlights: string[];
  fixes?: string[];
  breaking?: string[];
}

const RELEASES: Release[] = [
  {
    version: '1.1.2',
    date: '06 Ago 2026',
    highlights: [
      'Playground interactivo con theme editor y command palette',
      'Más de 23 componentes documentados',
      'Soporte oficial para Angular 21',
    ],
    fixes: ['Pequeñas mejoras en Fieldset y Tabs'],
  },
  {
    version: '1.1.0',
    date: '12 Jun 2026',
    highlights: [
      'Nuevo componente Knob',
      'Refactor del Wizard con Angular Signals',
      'Soporte RTL en el theme',
    ],
    breaking: ['Wizard ahora es standalone-only'],
  },
  {
    version: '1.0.0',
    date: '08 Feb 2026',
    highlights: [
      'Release inicial · 22 componentes',
      'Design system base con tokens semánticos',
      'Dark mode y accesibilidad WCAG AA',
    ],
  },
];

@Component({
  selector: 'showcase-changelog',
  standalone: true,
  imports: [PgIconComponent],
  template: `
    <div class="h-full overflow-y-auto">
      <header class="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <h1 class="text-xl font-semibold">Changelog</h1>
        <p class="text-sm text-zinc-500 mt-1">Historial de versiones y novedades.</p>
      </header>

      <div class="p-6 max-w-3xl mx-auto">
        <div class="space-y-6">
          @for (release of releases; track release.version) {
            <article class="relative pl-8 pb-6 border-l border-zinc-200 dark:border-zinc-800">
              <span class="absolute -left-1.5 top-1 w-3 h-3 rounded-full bg-emerald-500"></span>
              <div class="flex items-baseline gap-2">
                <h2 class="text-lg font-semibold">v{{ release.version }}</h2>
                <span class="text-xs text-zinc-500">{{ release.date }}</span>
              </div>
              <ul class="mt-2 space-y-1 text-zinc-600 dark:text-zinc-300">
                @for (h of release.highlights; track h) {
                  <li class="text-sm flex items-start gap-2">
                    <pg-icon name="sparkles" class="w-3.5 h-3.5 mt-0.5 text-emerald-500"></pg-icon>
                    {{ h }}
                  </li>
                }
                @for (f of release.fixes ?? []; track f) {
                  <li class="text-sm flex items-start gap-2">
                    <pg-icon name="wrench" class="w-3.5 h-3.5 mt-0.5 text-zinc-400"></pg-icon>
                    {{ f }}
                  </li>
                }
                @for (b of release.breaking ?? []; track b) {
                  <li class="text-sm flex items-start gap-2 text-amber-600 dark:text-amber-300">
                    <pg-icon name="alert-triangle" class="w-3.5 h-3.5 mt-0.5"></pg-icon>
                    {{ b }}
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </div>
  `,
})
export class ChangelogPage {
  protected releases = RELEASES;
}