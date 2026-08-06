import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Template {
  id: string;
  title: string;
  description: string;
  category: string;
  preview: string;
  route: string;
  tags: string[];
}

const TEMPLATES: Template[] = [
  {
    id: 'dashboard',
    title: 'Dashboard',
    description: 'Vista principal con KPIs, tabla y cards.',
    category: 'Apps',
    preview: '📊',
    route: '/dashboard',
    tags: ['analytics', 'layout', 'kpi'],
  },
  {
    id: 'form',
    title: 'Multi-step Form',
    description: 'Wizard reactivo con validación.',
    category: 'Forms',
    preview: '📝',
    route: '/wizard',
    tags: ['form', 'wizard'],
  },
  {
    id: 'settings',
    title: 'Settings',
    description: 'Página de configuración con secciones.',
    category: 'Apps',
    preview: '⚙️',
    route: '/fieldset',
    tags: ['settings', 'layout'],
  },
  {
    id: 'auth',
    title: 'Auth screens',
    description: 'Login, registro y recuperación.',
    category: 'Auth',
    preview: '🔐',
    route: '/text-field',
    tags: ['auth', 'forms'],
  },
  {
    id: 'data',
    title: 'Data table',
    description: 'Tabla con paginación, filtros y acciones.',
    category: 'Data',
    preview: '📋',
    route: '/table',
    tags: ['data', 'table'],
  },
  {
    id: 'charts',
    title: 'Analytics charts',
    description: 'Visualizaciones con Chart.js.',
    category: 'Data',
    preview: '📈',
    route: '/chart',
    tags: ['charts'],
  },
];

@Component({
  selector: 'showcase-templates',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="h-full overflow-y-auto">
      <header class="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
        <h1 class="text-xl font-semibold">Plantillas</h1>
        <p class="text-sm text-zinc-500 mt-1">Patrones listos para producción.</p>
      </header>

      <div class="p-6 max-w-6xl mx-auto">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (tpl of templates; track tpl.id) {
            <a
              [routerLink]="tpl.route"
              class="group rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden hover:border-emerald-500 hover:shadow-md transition-all"
            >
              <div class="aspect-[4/3] bg-gradient-to-br from-emerald-50 to-zinc-50 dark:from-zinc-900 dark:to-zinc-800 flex items-center justify-center text-6xl">
                {{ tpl.preview }}
              </div>
              <div class="p-4">
                <div class="flex items-center justify-between mb-1">
                  <h3 class="font-semibold text-sm">{{ tpl.title }}</h3>
                  <span class="text-[10px] uppercase tracking-wider text-zinc-400">{{ tpl.category }}</span>
                </div>
                <p class="text-xs text-zinc-500">{{ tpl.description }}</p>
                <div class="mt-3 flex flex-wrap gap-1">
                  @for (t of tpl.tags; track t) {
                    <span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-500">#{{ t }}</span>
                  }
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </div>
  `,
})
export class TemplatesPage {
  protected templates = TEMPLATES;
}