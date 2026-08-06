import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CATALOG } from '../../core/catalog';
import { PlaygroundService } from '../../core/playground.service';

interface Command {
  id: string;
  title: string;
  subtitle: string;
  group: 'Navegación' | 'Tema' | 'Acción' | 'Vista';
  run: () => void;
}

@Component({
  selector: 'pg-command-palette',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    @if (open()) {
      <div
        class="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-zinc-950/40 backdrop-blur-sm"
        (click)="close()"
      >
        <div
          class="w-full max-w-xl rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden"
          (click)="$event.stopPropagation()"
        >
          <div class="border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-2 px-4 h-12">
            <span class="text-zinc-400 text-sm">⌘</span>
            <input
              class="flex-1 bg-transparent text-sm focus:outline-none placeholder:text-zinc-400"
              placeholder="Buscar componente o acción…"
              [value]="query()"
              (input)="query.set($any($event.target).value)"
              (keydown.escape)="close()"
              autofocus
            />
            <span class="text-[10px] text-zinc-400 font-mono">esc</span>
          </div>
          <div class="max-h-[50vh] overflow-y-auto py-2">
            @for (group of grouped(); track group.group) {
              <div class="px-4 py-1.5 text-[10px] uppercase tracking-wide text-zinc-400 font-semibold">
                {{ group.group }}
              </div>
              @for (cmd of group.items; track cmd.id) {
                <button
                  class="w-full flex items-center justify-between px-4 py-2 text-left text-sm hover:bg-emerald-50 dark:hover:bg-emerald-900/20 transition-colors"
                  (click)="run(cmd)"
                >
                  <div class="min-w-0">
                    <div class="font-medium text-zinc-800 dark:text-zinc-200 truncate">{{ cmd.title }}</div>
                    <div class="text-xs text-zinc-500 truncate">{{ cmd.subtitle }}</div>
                  </div>
                  <span class="text-[10px] text-zinc-400 font-mono">↵</span>
                </button>
              }
            }
            @if (grouped().length === 0) {
              <div class="py-10 text-center text-sm text-zinc-500">Sin resultados</div>
            }
          </div>
          <div class="border-t border-zinc-200 dark:border-zinc-800 px-4 py-2 flex items-center justify-between text-[10px] text-zinc-500">
            <span>↑ ↓ navegar · ↵ ejecutar · esc cerrar</span>
            <span>{{ commands().length }} acciones</span>
          </div>
        </div>
      </div>
    }
  `,
})
export class CommandPaletteComponent {
  private pg = inject(PlaygroundService);
  private router = inject(Router);

  readonly query = signal('');

  readonly open = this.pg.commandPaletteOpen;

  readonly commands = computed<Command[]>(() => {
    const commands: Command[] = CATALOG.map((c) => ({
      id: `goto-${c.id}`,
      title: c.name,
      subtitle: c.description,
      group: 'Navegación' as const,
      run: () => {
        this.router.navigateByUrl(c.route);
        this.pg.setActive(c);
        this.close();
      },
    }));
    commands.push(
      {
        id: 'theme-dark',
        title: 'Tema · Modo oscuro',
        subtitle: 'Cambiar a dark mode',
        group: 'Tema',
        run: () => {
          this.pg.themeMode.set('dark');
          this.close();
        },
      },
      {
        id: 'theme-light',
        title: 'Tema · Modo claro',
        subtitle: 'Cambiar a light mode',
        group: 'Tema',
        run: () => {
          this.pg.themeMode.set('light');
          this.close();
        },
      },
      {
        id: 'theme-hc',
        title: 'Tema · Alto contraste',
        subtitle: 'Cambiar a high contrast',
        group: 'Tema',
        run: () => {
          this.pg.themeMode.set('high-contrast');
          this.close();
        },
      },
      {
        id: 'theme-editor',
        title: 'Editor de tema',
        subtitle: 'Personalizar tokens del design system',
        group: 'Acción',
        run: () => {
          this.pg.toggleThemeEditor(true);
          this.close();
        },
      },
      {
        id: 'reset',
        title: 'Reset playground',
        subtitle: 'Restablecer propiedades al estado inicial',
        group: 'Acción',
        run: () => {
          this.pg.resetProperties();
          this.close();
        },
      },
      {
        id: 'toggle-rtl',
        title: 'Alternar RTL',
        subtitle: 'Cambiar dirección del texto',
        group: 'Vista',
        run: () => {
          this.pg.rtl.update((v) => !v);
          this.close();
        },
      },
    );
    return commands;
  });

  readonly filtered = computed(() => {
    const q = this.query().toLowerCase().trim();
    if (!q) return this.commands();
    return this.commands().filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q),
    );
  });

  readonly grouped = computed(() => {
    const groups: Record<string, Command[]> = {};
    for (const cmd of this.filtered()) {
      groups[cmd.group] = groups[cmd.group] ?? [];
      groups[cmd.group].push(cmd);
    }
    return Object.entries(groups).map(([group, items]) => ({ group, items }));
  });

  close(): void {
    this.pg.toggleCommandPalette(false);
    this.query.set('');
  }

  run(cmd: Command): void {
    cmd.run();
  }
}