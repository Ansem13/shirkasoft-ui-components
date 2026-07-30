import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Card {
  path: string;
  label: string;
  desc: string;
  icon: string;
}

@Component({
  selector: 'showcase-home',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="max-w-4xl mx-auto space-y-8">
      <div class="text-center space-y-4 pt-8">
        <img src="logo-sh.png" alt="Shirkasoft" class="w-16 h-16 rounded-2xl mx-auto" />
        <h1 class="text-3xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Shirkasoft UI Components</h1>
        <p class="_shk-text-surface-500 dark:[color:var(--shk-surface-400)] max-w-lg mx-auto">
          Biblioteca de componentes Angular modernos, themeables y listos para produccion.
        </p>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        @for (card of cards; track card.path) {
          <a
            [routerLink]="[card.path]"
            class="block p-5 rounded-xl _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] border _shk-border dark:[border-color:var(--shk-surface-200)] hover:shadow-md hover:[border-color:var(--shk-primary-400)] dark:hover:[border-color:var(--shk-primary-500)] transition-all"
          >
            <h3 class="font-semibold text-sm _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">{{ card.label }}</h3>
            <p class="text-xs _shk-text-surface-400 mt-1">{{ card.desc }}</p>
          </a>
        }
      </div>
    </div>
  `,
})
export class HomePage {
  cards: Card[] = [
    { path: '/text-field', label: 'Text Field', icon: '', desc: 'Input de texto con validacion, modos password, textarea y busqueda' },
    { path: '/toggle', label: 'Toggle', icon: '', desc: 'Switch y checkbox con animaciones suaves' },
    { path: '/select', label: 'Select', icon: '', desc: 'Dropdown searchable con paginacion y seleccion multiple' },
    { path: '/table', label: 'Table', icon: '', desc: 'Tabla con paginacion, sorting, filtros y acciones' },
    { path: '/modal', label: 'Modal', icon: '', desc: 'Modal dinamico con componentes embebidos' },
    { path: '/notification', label: 'Notification', icon: '', desc: 'Notificaciones toast con tipos y posiciones' },
    { path: '/confirm-dialog', label: 'Confirm Dialog', icon: '', desc: 'Dialogo de confirmacion programatico' },
    { path: '/date-picker', label: 'Date Picker', icon: '', desc: 'Selector de fecha, mes y ano' },
    { path: '/price-input', label: 'Price Input', icon: '', desc: 'Input de precio con toggle %/$' },
    { path: '/file-upload', label: 'File Upload', icon: '', desc: 'Subida de archivos con drag & drop' },
    { path: '/chart', label: 'Chart', icon: '', desc: 'Graficas con Chart.js: bar, line, pie' },
    { path: '/tooltip', label: 'Tooltip', icon: '', desc: 'Tooltips en posiciones top, bottom, right' },
  ];
}