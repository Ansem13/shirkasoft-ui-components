import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CATALOG, componentsByCategory } from '../../core/catalog';
import { PlaygroundService } from '../../core/playground.service';
import { PgIconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'pg-sidebar',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, RouterLinkActive, PgIconComponent],
  template: `
    <aside
      class="h-full flex flex-col bg-white dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 transition-[width] duration-200"
      [class.w-72]="!pg.sidebarCollapsed()"
      [class.w-16]="pg.sidebarCollapsed()"
    >
      <div class="h-14 flex items-center px-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
        @if (!pg.sidebarCollapsed()) {
          <a routerLink="/" class="flex items-center gap-2.5 min-w-0">
            <img src="logo-sh.png" alt="Shirkasoft" class="w-7 h-7 rounded-lg shrink-0" />
            <div class="min-w-0">
              <div class="text-sm font-semibold truncate">Shirkasoft UI</div>
              <div class="text-[10px] text-zinc-500">Playground · v1.1</div>
            </div>
          </a>
        } @else {
          <img src="logo-sh.png" alt="Shirkasoft" class="w-8 h-8 rounded-lg mx-auto" />
        }
      </div>

      <nav class="flex-1 overflow-y-auto py-3 px-2 space-y-4">
        <div>
          <a
            routerLink="/"
            routerLinkActive="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
            [routerLinkActiveOptions]="{ exact: true }"
            class="sidebar-item group"
          >
            <pg-icon name="home"></pg-icon>
            @if (!pg.sidebarCollapsed()) {
              <span class="text-sm font-medium">Inicio</span>
            }
          </a>
          <a routerLink="/themes" class="sidebar-item group">
            <pg-icon name="palette"></pg-icon>
            @if (!pg.sidebarCollapsed()) {
              <span class="text-sm font-medium">Theme Editor</span>
            }
          </a>
          <a routerLink="/icons" class="sidebar-item group">
            <pg-icon name="smile"></pg-icon>
            @if (!pg.sidebarCollapsed()) {
              <span class="text-sm font-medium">Icons</span>
            }
          </a>
          <a routerLink="/templates" class="sidebar-item group">
            <pg-icon name="layout-template"></pg-icon>
            @if (!pg.sidebarCollapsed()) {
              <span class="text-sm font-medium">Templates</span>
            }
          </a>
          <a routerLink="/changelog" class="sidebar-item group">
            <pg-icon name="history"></pg-icon>
            @if (!pg.sidebarCollapsed()) {
              <span class="text-sm font-medium">Changelog</span>
            }
          </a>
        </div>

        @for (group of groups(); track group.meta.id) {
          @if (!pg.sidebarCollapsed()) {
            <div>
              <div class="px-3 py-1 text-[10px] uppercase tracking-wider text-zinc-400 font-semibold">
                {{ group.meta.label }}
              </div>
              <div class="space-y-0.5">
                @for (item of group.items; track item.id) {
                  <a
                    [routerLink]="item.route"
                    routerLinkActive="bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300"
                    class="sidebar-item group"
                  >
                    <pg-icon [name]="item.icon"></pg-icon>
                    <span class="text-sm font-medium truncate">{{ item.name }}</span>
                    @if (pg.favorites().includes(item.id)) {
                      <pg-icon name="star"></pg-icon>
                    }
                  </a>
                }
              </div>
            </div>
          } @else {
            <div class="space-y-1">
              @for (item of group.items; track item.id) {
                <a
                  [routerLink]="item.route"
                  [attr.title]="item.name"
                  class="sidebar-item group justify-center"
                >
                  <pg-icon [name]="item.icon"></pg-icon>
                </a>
              }
            </div>
          }
        }
      </nav>

      <div class="border-t border-zinc-200 dark:border-zinc-800 p-3 shrink-0">
        @if (!pg.sidebarCollapsed()) {
          <div class="text-[10px] text-zinc-500 flex items-center gap-2">
            <pg-icon name="github"></pg-icon>
            <a
              href="https://github.com/Ansem13/shirkasoft-ui-components"
              target="_blank"
              class="hover:text-emerald-600"
            >shirkasoft-ui</a>
          </div>
          <div class="text-[10px] text-zinc-500 mt-1">By Shirkasoft © {{ year }}</div>
        }
        <button
          class="mt-2 w-full flex items-center justify-center gap-1 text-[10px] text-zinc-500 hover:text-emerald-600 transition-colors"
          (click)="pg.sidebarCollapsed.update((v) => !v)"
        >
          <pg-icon [name]="pg.sidebarCollapsed() ? 'chevrons-right' : 'chevrons-left'"></pg-icon>
          @if (!pg.sidebarCollapsed()) { <span>Colapsar</span> }
        </button>
      </div>
    </aside>
  `,
  styles: [
    `
      .sidebar-item {
        @apply flex items-center gap-2.5 px-2.5 h-8 rounded-md text-zinc-600 dark:text-zinc-400;
        transition: background-color 0.15s ease, color 0.15s ease;
      }
      .sidebar-item:hover {
        @apply bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100;
      }
    `,
  ],
})
export class SidebarComponent {
  protected pg = inject(PlaygroundService);
  protected readonly year = new Date().getFullYear();
  readonly groups = computed(() => componentsByCategory());
}