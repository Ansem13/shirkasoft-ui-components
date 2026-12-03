import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ModalComponent } from '@shirkasoft/ui-components/modal';
import { ShkThemeService } from '@shirkasoft/ui-components/theme';
import type { ShkThemeName } from '@shirkasoft/ui-components/theme';

import { NotificationComponent } from '@shirkasoft/ui-components/notification';
import { VisitCounterService } from '../shared/visit-counter.service';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import pkg from '../../../../../package.json';

interface NavItem {
  path: string;
  label: string;
}

@Component({
  selector: 'showcase-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    ModalComponent,
    NotificationComponent,
    TranslocoModule,
  ],
  template: `
    <div class="flex h-dvh overflow-hidden">
      @if (sidebarOpen()) {
        <div
          class="fixed inset-0 bg-black/40 z-[55] lg:hidden"
          (click)="sidebarOpen.set(false)"
        ></div>
      }

      <aside
        class="fixed inset-y-0 left-0 z-[60] w-64 _shk-bg-surface-50 border-r _shk-border transform transition-transform duration-200 lg:relative lg:translate-x-0 flex flex-col"
        [class.-translate-x-full]="!sidebarOpen()"
      >
        <div
          class="flex items-center justify-between px-5 py-4 border-b _shk-border"
        >
          <div class="flex items-center gap-3">
            <img src="logo-sh.png" alt="Shirkasoft" class="w-8 h-8 rounded-lg" />
            <div>
              <div
                class="font-semibold text-sm _shk-text-surface-800"
              >
                Shirkasoft UI
              </div>
              <div class="text-xs _shk-text-surface-400">{{ 'layout.components' | transloco }}</div>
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
          @for (item of navItems; track item.path) {
          <a
            [routerLink]="['/' + item.path]"
            routerLinkActive="active-nav"
            [routerLinkActiveOptions]="{ exact: item.path === '' }"
            #rla="routerLinkActive"
            class="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-all"
            [class._shk-bg-primary]="rla.isActive"
            [class.text-white]="rla.isActive"
            [class.shadow-sm]="rla.isActive"
            [class._shk-text-surface-700]="!rla.isActive"
            [class.hover:[background-color:var(--shk-surface-100)]]="!rla.isActive"
            [class.dark:hover:[background-color:var(--shk-surface-100)]]="!rla.isActive"
            (click)="sidebarOpen.set(false)"
          >
            <span>{{ item.label | transloco }}</span>
          </a>
          }
        </nav>

        <div class="p-4 border-t _shk-border space-y-3">
          <!-- On small screens the header has no room for the theme picker, so it lives here. -->
          <div
            class="sm:hidden flex items-center gap-2 text-xs _shk-text-surface-400"
            role="group"
            [attr.aria-label]="'layout.theme' | transloco"
          >
            <span>{{ 'layout.theme' | transloco }}</span>
            <div class="flex items-center gap-2 ml-auto">
              @for (item of themes; track item.name) {
                <button
                  type="button"
                  (click)="theme.setTheme(item.name)"
                  class="w-6 h-6 rounded-full border-2 transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                  [style.background-color]="item.color"
                  [style.border-color]="
                    theme.theme() === item.name ? 'var(--shk-surface-600)' : 'transparent'
                  "
                  [attr.title]="item.label | transloco"
                  [attr.aria-label]="item.label | transloco"
                  [attr.aria-pressed]="theme.theme() === item.name"
                ></button>
              }
            </div>
          </div>
          <div class="flex items-center gap-2 text-xs _shk-text-surface-400">
            <span>v{{ pkg.version }}</span>
            <span>·</span>
            <a
              href="https://github.com/Ansem13/shirkasoft-ui-components-code"
              target="_blank"
              class="hover:_shk-text-primary-700"
              >GitHub</a
            >
          </div>
          <div class="flex items-center gap-2 text-xs _shk-text-surface-400">
            <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>{{ 'layout.visits' | transloco: { count: visits.count() ?? '—' } }}</span>
          </div>
          <div class="flex items-center gap-2 text-xs _shk-text-surface-400">
            <img src="logoe.jpg" alt="Shirkasoft" class="w-5 h-5 rounded" />
            <span
              >{{ 'layout.createdBy' | transloco }}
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
          class="flex items-center justify-between px-4 h-14 border-b _shk-border _shk-bg-surface-50 shrink-0"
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
              <span>{{ 'layout.root' | transloco }}</span>
              <span class="text-xs">/</span>
              <span class="_shk-text-surface-700 font-medium">{{
                currentPageLabel() | transloco
              }}</span>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <div
              class="hidden sm:flex items-center gap-1.5 pr-3 mr-1 border-r _shk-border"
              role="group"
              [attr.aria-label]="'layout.theme' | transloco"
            >
              @for (item of themes; track item.name) {
                <button
                  (click)="theme.setTheme(item.name)"
                  class="w-5 h-5 rounded-full border-2 transition-transform hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
                  [style.background-color]="item.color"
                  [style.border-color]="
                    theme.theme() === item.name ? 'var(--shk-surface-600)' : 'transparent'
                  "
                  [attr.title]="item.label | transloco"
                  [attr.aria-label]="item.label | transloco"
                  [attr.aria-pressed]="theme.theme() === item.name"
                ></button>
              }
            </div>

            <div
              class="flex items-center rounded-lg overflow-hidden border _shk-border text-xs font-semibold"
            >
              <button
                (click)="setLang('es')"
                class="px-2.5 py-1.5 transition-colors"
                [class._shk-bg-primary]="transloco.getActiveLang() === 'es'"
                [class.text-white]="transloco.getActiveLang() === 'es'"
                [class._shk-text-surface-500]="transloco.getActiveLang() !== 'es'"
                [class.hover:[background-color:var(--shk-surface-100)]]="transloco.getActiveLang() !== 'es'"
              >
                ES
              </button>
              <button
                (click)="setLang('en')"
                class="px-2.5 py-1.5 transition-colors"
                [class._shk-bg-primary]="transloco.getActiveLang() === 'en'"
                [class.text-white]="transloco.getActiveLang() === 'en'"
                [class._shk-text-surface-500]="transloco.getActiveLang() !== 'en'"
                [class.hover:[background-color:var(--shk-surface-100)]]="transloco.getActiveLang() !== 'en'"
              >
                EN
              </button>
            </div>

            <button
              (click)="theme.toggleDark()"
              class="p-2 rounded-lg hover:[background-color:var(--shk-surface-100)] dark:hover:[background-color:var(--shk-surface-200)] _shk-text-surface-500 transition-colors"
              [attr.title]="theme.isDark() ? ('layout.lightMode' | transloco) : ('layout.darkMode' | transloco)"
              [attr.aria-pressed]="theme.isDark()"
            >
              @if (theme.isDark()) {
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
          </div>
        </header>

        <main class="flex-1 overflow-y-auto p-4 sm:p-6 _shk-scrollbar _shk-bg-surface-100">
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
  protected pkg = pkg;
  protected transloco = inject(TranslocoService);
  protected theme = inject(ShkThemeService);
  protected visits = inject(VisitCounterService);

  readonly themes: { name: ShkThemeName; color: string; label: string }[] = [
    { name: 'default', color: '#10b981', label: 'layout.themeDefault' },
    { name: 'ocean', color: '#0ea5e9', label: 'layout.themeOcean' },
    { name: 'violet', color: '#8b5cf6', label: 'layout.themeViolet' },
    { name: 'sunset', color: '#f97316', label: 'layout.themeSunset' },
  ];

  navItems: NavItem[] = [
    { path: '', label: 'layout.nav.home' },
    { path: 'text-field', label: 'layout.nav.textField' },
    { path: 'toggle', label: 'layout.nav.toggle' },
    { path: 'select', label: 'layout.nav.select' },
    { path: 'table', label: 'layout.nav.table' },
    { path: 'modal', label: 'layout.nav.modal' },
    { path: 'notification', label: 'layout.nav.notification' },
    { path: 'confirm-dialog', label: 'layout.nav.confirmDialog' },
    { path: 'date-picker', label: 'layout.nav.datePicker' },
    { path: 'price-input', label: 'layout.nav.priceInput' },
    { path: 'file-upload', label: 'layout.nav.fileUpload' },
    { path: 'chart', label: 'layout.nav.chart' },
    { path: 'tooltip', label: 'layout.nav.tooltip' },
    { path: 'sidebar', label: 'layout.nav.sidebar' },
    { path: 'rail-sidebar', label: 'layout.nav.railSidebar' },
    { path: 'timeline', label: 'layout.nav.timeline' },
    { path: 'fieldset', label: 'layout.nav.fieldset' },
    { path: 'wizard', label: 'layout.nav.wizard' },
    { path: 'button', label: 'layout.nav.button' },
    { path: 'tabs', label: 'layout.nav.tabs' },
    { path: 'skeleton', label: 'layout.nav.skeleton' },
    { path: 'tag', label: 'layout.nav.tag' },
    { path: 'knob', label: 'layout.nav.knob' },
    { path: 'loading', label: 'layout.nav.loading' },
    { path: 'breadcrumb', label: 'layout.nav.breadcrumb' },
  ];

  constructor() {
    const stored = localStorage.getItem('shk-lang');
    if (stored === 'es' || stored === 'en') {
      this.transloco.setActiveLang(stored);
    }
  }

  setLang(lang: string) {
    this.transloco.setActiveLang(lang);
    localStorage.setItem('shk-lang', lang);
  }

  currentPageLabel(): string {
    const path = window.location.pathname.replace('/', '');
    const item = this.navItems.find((n) => n.path === path);
    return item ? item.label : 'layout.nav.home';
  }
}
