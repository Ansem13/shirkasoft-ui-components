import { Component, signal, effect } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ModalComponent, NotificationComponent } from '@shirkasoft/ui-components';
import pkg from '../../../../../package.json';

interface NavItem {
  path: string;
  label: string;
}

@Component({
  selector: 'showcase-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ModalComponent,
    NotificationComponent,
  ],
  template: `
    <div class="flex h-dvh overflow-hidden" [class.dark]="darkMode()">
      @if (sidebarOpen()) {
        <div
          class="fixed inset-0 bg-black/40 z-20 lg:hidden"
          (click)="sidebarOpen.set(false)"
        ></div>
      }

      <aside
        class="fixed inset-y-0 left-0 z-30 w-64 _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] border-r _shk-border dark:[border-color:var(--shk-surface-200)] transform transition-transform duration-200 lg:relative lg:translate-x-0 flex flex-col"
        [class.-translate-x-full]="!sidebarOpen()"
      >
        <div
          class="flex items-center justify-between px-5 py-4 border-b _shk-border dark:[border-color:var(--shk-surface-200)]"
        >
          <div class="flex items-center gap-3">
            <img src="logo-sh.png" alt="Shirkasoft" class="w-8 h-8 rounded-lg" />
            <div>
              <div
                class="font-semibold text-sm _shk-text-surface-800 dark:[color:var(--shk-surface-800)]"
              >
                Shirkasoft UI
              </div>
              <div class="text-xs _shk-text-surface-400">Components</div>
            </div>
          </div>
          <button
            (click)="sidebarOpen.set(false)"
            class="lg:hidden p-1.5 rounded-lg hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] _shk-text-surface-400"
          >
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        <nav class="flex-1 overflow-y-auto p-3 space-y-1 _shk-scrollbar">
          <a
            *ngFor="let item of navItems"
            [routerLink]="['/' + item.path]"
            routerLinkActive="active-nav"
            [routerLinkActiveOptions]="{ exact: item.path === '' }"
            #rla="routerLinkActive"
            class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
            [class._shk-bg-primary]="rla.isActive"
            [class.text-white]="rla.isActive"
            [class.shadow-sm]="rla.isActive"
            [class.dark:[background-color:var(--shk-primary-900)]]="rla.isActive"
            [class.dark:[color:var(--shk-primary-300)]]="rla.isActive"
            [class._shk-text-surface-700]="!rla.isActive"
            [class.dark:[color:var(--shk-surface-600)]]="!rla.isActive"
            [class.hover:[background-color:var(--shk-surface-100)]]="!rla.isActive"
            [class.dark:hover:[background-color:var(--shk-surface-100)]]="!rla.isActive"
            (click)="sidebarOpen.set(false)"
          >
            <span>{{ item.label }}</span>
          </a>
        </nav>

        <div class="p-4 border-t _shk-border dark:[border-color:var(--shk-surface-200)] space-y-3">
          <div class="flex items-center gap-2 text-xs _shk-text-surface-400">
            <span>v{{ pkg.version }}</span>
            <span>·</span>
            <a
              href="https://github.com/Ansem13/shirkasoft-ui-components"
              target="_blank"
              class="hover:_shk-text-primary-700"
              >GitHub</a
            >
          </div>
          <div class="flex items-center gap-2 text-xs _shk-text-surface-400">
            <img src="logoe.jpg" alt="Shirkasoft" class="w-5 h-5 rounded" />
            <span
              >Created by
              <a
                href="https://shirkasoft.com"
                target="_blank"
                class="hover:_shk-text-primary-700 font-medium"
                >Shirkasoft</a
              ></span
            >
          </div>
        </div>
      </aside>

      <div class="flex-1 flex flex-col min-w-0">
        <header
          class="flex items-center justify-between px-4 h-14 border-b _shk-border dark:[border-color:var(--shk-surface-200)] _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] shrink-0"
        >
          <div class="flex items-center gap-3">
            <button
              (click)="sidebarOpen.set(!sidebarOpen())"
              class="lg:hidden p-2 rounded-lg hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] _shk-text-surface-600"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <div class="flex items-center gap-2 text-sm _shk-text-surface-400">
              <span>Shirkasoft UI Components</span>
              <span class="text-xs">/</span>
              <span class="_shk-text-surface-700 dark:[color:var(--shk-surface-700)] font-medium">{{
                currentPageLabel()
              }}</span>
            </div>
          </div>

          <button
            (click)="toggleDarkMode()"
            class="p-2 rounded-lg hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] _shk-text-surface-500 transition-colors"
            [attr.title]="darkMode() ? 'Light mode' : 'Dark mode'"
          >
            @if (darkMode()) {
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            } @else {
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            }
          </button>
        </header>

        <main class="flex-1 overflow-y-auto p-6 _shk-scrollbar">
          <router-outlet />
        </main>
      </div>
    </div>

    <shk-modal />
    <shk-notification position="center-top" />
  `,
  styles: [
    `
      .active-nav {
        font-weight: 600;
      }
    `,
  ],
})
export class LayoutComponent {
  sidebarOpen = signal(false);
  darkMode = signal(false);
  protected pkg = pkg;

  navItems: NavItem[] = [
    { path: '', label: 'Inicio' },
    { path: 'text-field', label: 'Text Field' },
    { path: 'toggle', label: 'Toggle' },
    { path: 'select', label: 'Select' },
    { path: 'table', label: 'Table' },
    { path: 'modal', label: 'Modal' },
    { path: 'notification', label: 'Notification' },
    { path: 'confirm-dialog', label: 'Confirm Dialog' },
    { path: 'date-picker', label: 'Date Picker' },
    { path: 'price-input', label: 'Price Input' },
    { path: 'file-upload', label: 'File Upload' },
    { path: 'chart', label: 'Chart' },
    { path: 'tooltip', label: 'Tooltip' },
    { path: 'sidebar', label: 'Sidebar' },
    { path: 'rail-sidebar', label: 'Rail Sidebar' },
    { path: 'timeline', label: 'Timeline' },
    { path: 'fieldset', label: 'Fieldset' },
    { path: 'wizard', label: 'Wizard' },
    { path: 'button', label: 'Button' },
    { path: 'tabs', label: 'Tabs' },
    { path: 'skeleton', label: 'Skeleton' },
    { path: 'tag', label: 'Tag' },
    { path: 'knob', label: 'Knob' },
    { path: 'loading', label: 'Loading' },
    { path: 'breadcrumb', label: 'Breadcrumb' },
  ];

  constructor() {
    effect(() => {
      document.documentElement.classList.toggle('dark', this.darkMode());
    });
  }

  toggleDarkMode() {
    this.darkMode.update((v) => !v);
  }

  currentPageLabel(): string {
    const path = window.location.pathname.replace('/', '');
    const item = this.navItems.find((n) => n.path === path);
    return item ? item.label : 'Inicio';
  }
}
