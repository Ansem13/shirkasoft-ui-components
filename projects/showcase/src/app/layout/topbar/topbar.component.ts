import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router } from '@angular/router';
import { PlaygroundService } from '../../core/playground.service';
import { PgIconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'pg-topbar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [PgIconComponent],
  template: `
    <header
      class="h-14 px-4 flex items-center gap-3 border-b border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md shrink-0"
    >
      <button
        class="text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 p-2 rounded-md hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
        (click)="pg.sidebarCollapsed.update((v) => !v)"
        aria-label="Toggle sidebar"
      >
        <pg-icon name="menu" [size]="16"></pg-icon>
      </button>

      <nav class="hidden md:flex items-center gap-1 text-sm">
        <a routerLink="/" class="text-zinc-500 hover:text-emerald-600 transition-colors">Shirkasoft</a>
        <pg-icon name="chevron-right" [size]="14"></pg-icon>
        @if (activeEntry(); as e) {
          <span class="font-medium text-zinc-800 dark:text-zinc-200">{{ e.name }}</span>
        } @else {
          <span class="font-medium text-zinc-800 dark:text-zinc-200">{{ pageLabel() }}</span>
        }
      </nav>

      <div class="flex-1 max-w-md mx-auto relative">
        <button
          class="w-full h-9 px-3 flex items-center gap-2 text-sm rounded-md border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/60 text-zinc-500 hover:border-emerald-400 hover:text-emerald-600 transition-colors"
          (click)="pg.toggleCommandPalette(true)"
        >
          <pg-icon name="search" [size]="16"></pg-icon>
          <span class="hidden sm:inline">Buscar componentes…</span>
          <span class="ml-auto flex items-center gap-1 text-[10px] font-mono">
            <kbd class="kbd">⌘</kbd><kbd class="kbd">K</kbd>
          </span>
        </button>
      </div>

      <div class="flex items-center gap-1">
        <div class="hidden sm:flex items-center rounded-md border border-zinc-200 dark:border-zinc-800 p-0.5">
          <button
            class="px-2 h-7 text-xs rounded transition-colors"
            [class.bg-emerald-500]="pg.themeMode() === 'light'"
            [class.text-white]="pg.themeMode() === 'light'"
            [class.text-zinc-600]="pg.themeMode() !== 'light'"
            [class.dark:text-zinc-300]="pg.themeMode() !== 'light'"
            (click)="pg.themeMode.set('light')"
            title="Light mode"
          >
            <pg-icon name="sun" [size]="14"></pg-icon>
          </button>
          <button
            class="px-2 h-7 text-xs rounded transition-colors"
            [class.bg-emerald-500]="pg.themeMode() === 'dark'"
            [class.text-white]="pg.themeMode() === 'dark'"
            [class.text-zinc-600]="pg.themeMode() !== 'dark'"
            [class.dark:text-zinc-300]="pg.themeMode() !== 'dark'"
            (click)="pg.themeMode.set('dark')"
            title="Dark mode"
          >
            <pg-icon name="moon" [size]="14"></pg-icon>
          </button>
          <button
            class="px-2 h-7 text-xs rounded transition-colors"
            [class.bg-emerald-500]="pg.themeMode() === 'high-contrast'"
            [class.text-white]="pg.themeMode() === 'high-contrast'"
            [class.text-zinc-600]="pg.themeMode() !== 'high-contrast'"
            [class.dark:text-zinc-300]="pg.themeMode() !== 'high-contrast'"
            (click)="pg.themeMode.set('high-contrast')"
            title="High contrast"
          >
            <pg-icon name="contrast" [size]="14"></pg-icon>
          </button>
        </div>

        <button
          class="p-2 rounded-md text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          (click)="pg.toggleThemeEditor()"
          aria-label="Theme editor"
        >
          <pg-icon name="palette" [size]="16"></pg-icon>
        </button>

        <a
          href="https://github.com/Ansem13/shirkasoft-ui-components"
          target="_blank"
          class="p-2 rounded-md text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
          aria-label="GitHub"
        >
          <pg-icon name="github" [size]="16"></pg-icon>
        </a>
      </div>
    </header>
  `,
  styles: [
    `
      .kbd {
        @apply px-1.5 py-0.5 rounded text-[10px] font-mono;
        background-color: var(--shk-surface-100);
        color: var(--shk-surface-600);
      }
    `,
  ],
})
export class TopbarComponent {
  protected pg = inject(PlaygroundService);
  private router = inject(Router);

  readonly activeEntry = this.pg.activeEntry;

  readonly pageLabel = computed(() => {
    const url = this.router.url;
    if (url.startsWith('/themes')) return 'Theme Editor';
    if (url.startsWith('/icons')) return 'Icons';
    if (url.startsWith('/templates')) return 'Templates';
    if (url.startsWith('/changelog')) return 'Changelog';
    return 'Inicio';
  });
}