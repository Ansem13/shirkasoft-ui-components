import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { PgIconComponent } from '../../shared/icon/icon.component';
import { ButtonComponent, TagComponent, ToggleComponent, NotificationService } from '@shirkasoft/ui-components';

interface KpiCard {
  label: string;
  value: string;
  trend: string;
  positive: boolean;
  icon: string;
}

@Component({
  selector: 'showcase-dashboard',
  standalone: true,
  imports: [PgIconComponent, ButtonComponent, TagComponent, ToggleComponent],
  template: `
    <div class="h-full overflow-y-auto p-6 space-y-6">
      <header class="flex items-end justify-between flex-wrap gap-3">
        <div>
          <h1 class="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p class="text-sm text-zinc-500 mt-1">Plantilla de ejemplo combinando varios componentes.</p>
        </div>
        <div class="flex items-center gap-2">
          <shk-toggle label="Live" [checked]="live()" (checkedChange)="live.set($event)" mode="toggle" />
          <shk-button icon="download" severity="secondary" [outlined]="true">Exportar</shk-button>
          <shk-button icon="plus">Nuevo</shk-button>
        </div>
      </header>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        @for (kpi of kpis; track kpi.label) {
          <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-4">
            <div class="flex items-center justify-between text-zinc-500">
              <div class="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center text-emerald-600">
                <pg-icon [name]="kpi.icon" class="w-4 h-4"></pg-icon>
              </div>
              <span
                class="text-[11px] font-medium px-1.5 py-0.5 rounded"
                [class.text-emerald-600]="kpi.positive"
                [class.bg-emerald-50]="kpi.positive"
                [class.dark:bg-emerald-900]="kpi.positive"
                [class.text-red-500]="!kpi.positive"
                [class.bg-red-50]="!kpi.positive"
                [class.dark:bg-red-900]="!kpi.positive"
              >{{ kpi.trend }}</span>
            </div>
            <div class="mt-3 text-2xl font-bold tabular-nums">{{ kpi.value }}</div>
            <div class="text-xs text-zinc-500 mt-0.5">{{ kpi.label }}</div>
          </div>
        }
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div class="lg:col-span-2 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h3 class="text-sm font-semibold mb-3">Actividad reciente</h3>
          <ul class="space-y-3">
            @for (item of activity; track item.title) {
              <li class="flex items-start gap-3">
                <span class="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 flex items-center justify-center">
                  <pg-icon [name]="item.icon" class="w-4 h-4"></pg-icon>
                </span>
                <div class="flex-1">
                  <div class="flex items-center justify-between">
                    <span class="text-sm font-medium">{{ item.title }}</span>
                    <span class="text-[11px] text-zinc-500">{{ item.time }}</span>
                  </div>
                  <p class="text-xs text-zinc-500">{{ item.description }}</p>
                </div>
              </li>
            }
          </ul>
        </div>

        <div class="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-5">
          <h3 class="text-sm font-semibold mb-3">Top componentes</h3>
          <ul class="space-y-2">
            @for (item of top; track item.name) {
              <li class="flex items-center justify-between text-sm">
                <span class="text-zinc-700 dark:text-zinc-300">{{ item.name }}</span>
                <shk-tag [value]="item.count + ' usos'" severity="info" [rounded]="true" />
              </li>
            }
          </ul>
        </div>
      </div>
    </div>
  `,
})
export class DashboardPage {
  private notify = inject(NotificationService);

  readonly live = signal(true);

  readonly kpis: KpiCard[] = [
    { label: 'Ingresos', value: '$124.5K', trend: '+12.4%', positive: true, icon: 'trending-up' },
    { label: 'Usuarios activos', value: '8,492', trend: '+5.1%', positive: true, icon: 'users' },
    { label: 'Conversión', value: '3.24%', trend: '+0.4%', positive: true, icon: 'target' },
    { label: 'Errores', value: '12', trend: '-2%', positive: false, icon: 'alert-triangle' },
  ];

  readonly activity = [
    {
      icon: 'plus',
      title: 'Nuevo componente publicado',
      description: 'Fieldset entró en versión estable.',
      time: 'hace 5m',
    },
    {
      icon: 'sparkles',
      title: 'Theme Editor habilitado',
      description: 'Ahora puedes personalizar tokens en vivo.',
      time: 'hace 1h',
    },
    {
      icon: 'git-commit',
      title: 'Release 1.1.2 publicado',
      description: 'Mejoras de accesibilidad y nuevos ejemplos.',
      time: 'hace 3h',
    },
  ];

  readonly top = [
    { name: 'Button', count: 142 },
    { name: 'Text Field', count: 98 },
    { name: 'Modal', count: 76 },
    { name: 'Table', count: 54 },
    { name: 'Toggle', count: 41 },
  ];

  constructor() {
    this.notify.addNotification('Bienvenido al dashboard demo', 'success');
  }
}