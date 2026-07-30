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
        <h1 class="text-3xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          <a href="https://shirkasoft.com" target="_blank" class="hover:_shk-text-primary-700 transition-colors">Shirkasoft</a>
          UI Components
        </h1>
        <p class="_shk-text-surface-500 dark:[color:var(--shk-surface-400)] max-w-lg mx-auto">
          Angular UI components library — themeable, standalone, ready for production.
        </p>
      </div>

      <div class="bg-zinc-900 text-white rounded-xl p-4 font-mono text-sm text-center">
        npm install shirkasoft-ui-components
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
    { path: '/text-field', label: 'Text Field', icon: '', desc: 'Text input with validation, password, textarea, and search modes' },
    { path: '/toggle', label: 'Toggle', icon: '', desc: 'Switch and checkbox with smooth animations' },
    { path: '/select', label: 'Select', icon: '', desc: 'Searchable dropdown with pagination and multiple selection' },
    { path: '/table', label: 'Table', icon: '', desc: 'Data table with pagination, sorting, filters, and actions' },
    { path: '/modal', label: 'Modal', icon: '', desc: 'Dynamic modal with embedded components' },
    { path: '/notification', label: 'Notification', icon: '', desc: 'Toast notifications with types and positions' },
    { path: '/confirm-dialog', label: 'Confirm Dialog', icon: '', desc: 'Programmatic confirmation dialog' },
    { path: '/date-picker', label: 'Date Picker', icon: '', desc: 'Date, month, and year picker' },
    { path: '/price-input', label: 'Price Input', icon: '', desc: 'Price input with %/$ toggle' },
    { path: '/file-upload', label: 'File Upload', icon: '', desc: 'File upload with drag & drop support' },
    { path: '/chart', label: 'Chart', icon: '', desc: 'Charts via Chart.js: bar, line, pie, doughnut, polarArea' },
    { path: '/tooltip', label: 'Tooltip', icon: '', desc: 'Tooltips with top, bottom, right positions' },
  ];
}