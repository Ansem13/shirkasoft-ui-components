import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NotificationService } from '@shirkasoft/ui-components';

interface Card {
  path: string;
  label: string;
  desc: string;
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

      <div class="border _shk-border dark:[border-color:var(--shk-surface-200)] rounded-xl overflow-hidden _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)]">
        <div class="flex items-center justify-between px-5 py-3.5 border-b _shk-border dark:[border-color:var(--shk-surface-200)]">
          <code class="text-sm _shk-text-surface-700 dark:[color:var(--shk-surface-700)]">npm install shirkasoft-ui-components</code>
          <button (click)="copy('npm install shirkasoft-ui-components')"
            class="p-1.5 rounded-lg hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] _shk-text-surface-400 transition-colors"
            title="Copy command">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
        <div class="flex items-center justify-center py-1 text-xs _shk-text-surface-400 font-medium uppercase tracking-wider">or</div>
        <div class="flex items-center justify-between px-5 py-3.5">
          <code class="text-sm _shk-text-surface-700 dark:[color:var(--shk-surface-700)]">pnpm add shirkasoft-ui-components</code>
          <button (click)="copy('pnpm add shirkasoft-ui-components')"
            class="p-1.5 rounded-lg hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] _shk-text-surface-400 transition-colors"
            title="Copy command">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </button>
        </div>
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
  private notificationSrv = inject(NotificationService);

  cards: Card[] = [
    { path: '/text-field', label: 'Text Field', desc: 'Text input with validation, password, textarea, and search modes' },
    { path: '/toggle', label: 'Toggle', desc: 'Switch and checkbox with smooth animations' },
    { path: '/select', label: 'Select', desc: 'Searchable dropdown with pagination and multiple selection' },
    { path: '/table', label: 'Table', desc: 'Data table with pagination, sorting, filters, and actions' },
    { path: '/modal', label: 'Modal', desc: 'Dynamic modal with embedded components' },
    { path: '/notification', label: 'Notification', desc: 'Toast notifications with types and positions' },
    { path: '/confirm-dialog', label: 'Confirm Dialog', desc: 'Programmatic confirmation dialog' },
    { path: '/date-picker', label: 'Date Picker', desc: 'Date, month, and year picker' },
    { path: '/price-input', label: 'Price Input', desc: 'Price input with %/$ toggle' },
    { path: '/file-upload', label: 'File Upload', desc: 'File upload with drag & drop support' },
    { path: '/chart', label: 'Chart', desc: 'Charts via Chart.js: bar, line, pie, doughnut, polarArea' },
    { path: '/tooltip', label: 'Tooltip', desc: 'Tooltips with top, bottom, right positions' },
    { path: '/timeline', label: 'Timeline', desc: 'Vertical timeline with items, sub-items, actions and templates' },
    { path: '/fieldset', label: 'Fieldset', desc: 'Collapsible container with legend, badge, actions and projected content' },
    { path: '/wizard', label: 'Wizard', desc: 'Multi-step wizard with sticky header, stepper, per-step content and sticky footer' },
  ];

  async copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    this.notificationSrv.addNotification('Comando copiado', 'success');
  }
}
