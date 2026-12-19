import { Component, DestroyRef, Injector, afterNextRender, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { CommandPaletteComponent, ShkCommandPaletteService, type ShkCommand } from '@shirkasoft/ui-components/command-palette';
import { ModalComponent } from '@shirkasoft/ui-components/modal';
import { PopoverComponent } from '@shirkasoft/ui-components/popover';
import { SidebarComponent, type SidebarGroup, type SidebarItem } from '@shirkasoft/ui-components/sidebar';
import {
  LucideBell,
  LucideChartColumn,
  LucideHouse,
  LucideLayers,
  LucideMousePointerClick,
  LucidePalette,
  LucidePanelsTopLeft,
  LucidePencil,
  type IconNode,
} from '@shirkasoft/ui-components/icons';
import { ShkConfigService } from '@shirkasoft/ui-components/config';
import { ShkThemeService } from '@shirkasoft/ui-components/theme';
import { ThemePickerComponent } from '@shirkasoft/ui-components/theme-picker';
import { VersionSwitcherComponent } from '../shared/version-switcher/version-switcher.component';

import { NotificationComponent } from '@shirkasoft/ui-components/notification';
import { VisitCounterService } from '../shared/visit-counter.service';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import pkg from '../../../../../package.json';

interface NavItem {
  path: string;
  label: string;
}

interface NavGroup {
  label: string;
  /** Lucide icon for the expandable category (none: items shown loose). */
  icon?: IconNode;
  items: NavItem[];
}

@Component({
  selector: 'showcase-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    ModalComponent,
    NotificationComponent,
    ThemePickerComponent,
    VersionSwitcherComponent,
    CommandPaletteComponent,
    SidebarComponent,
    PopoverComponent,
    TranslocoModule,
  ],
  template: `
    <div class="flex h-dvh overflow-hidden">
      <shk-sidebar
        class="showcase-sidebar"
        [class.showcase-sidebar-closed]="!sidebarOpen()"
        [groups]="sidebarGroups()"
        [activeItemId]="activeNavId()"
        [routerLinks]="true"
        [singleExpand]="true"
        [collapsible]="false"
        [hasShadow]="false"
        [(mobileOpen)]="sidebarOpen"
        logo="logo-sh.png"
        title="Shirkasoft UI"
        [subtitle]="'layout.components' | transloco"
        [ariaLabel]="'layout.components' | transloco"
      >
        <div sidebarContent class="px-3 pt-3">
          <button
            type="button"
            class="showcase-nav-search w-full flex items-center gap-2 px-3 py-2 rounded-lg border _shk-border text-sm _shk-text-surface-400"
            (click)="palette.open()"
          >
            <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="8" /><path stroke-linecap="round" d="m21 21-4.3-4.3" />
            </svg>
            <span class="flex-1 text-left">{{ 'layout.search' | transloco }}</span>
            <kbd class="showcase-nav-kbd" aria-hidden="true">Ctrl K</kbd>
          </button>
        </div>

        <div sidebarFooter class="px-2 py-2 border-t _shk-border space-y-3">
          <div class="flex items-center gap-2 text-xs _shk-text-surface-400">
            <span>v{{ pkg.version }}</span>
            <span>·</span>
            <a
              href="https://github.com/Ansem13/shirkasoft-ui-components"
              target="_blank"
              class="hover:_shk-text-primary-700"
              >GitHub</a
            >
            <span>·</span>
            <shk-popover position="top-start" width="17rem" [title]="'layout.donate.title' | transloco">
              <button type="button" class="showcase-donate-link">{{ 'layout.donate.link' | transloco }}</button>
              <div popover-content class="showcase-donate">
                <p class="showcase-donate-text">{{ 'layout.donate.text' | transloco }}</p>
                <img src="demo/donate-usdt-qr.svg" [alt]="'layout.donate.qr' | transloco" class="showcase-donate-qr" width="160" height="160" />
                <div class="showcase-donate-network">USDT · Ethereum (ERC-20)</div>
                <code class="showcase-donate-address">{{ donateAddress }}</code>
                <button type="button" class="showcase-donate-copy" (click)="copyDonateAddress()">
                  {{ (donateCopied() ? 'layout.donate.copied' : 'layout.donate.copy') | transloco }}
                </button>
                <p class="showcase-donate-warning">{{ 'layout.donate.warning' | transloco }}</p>
                <span class="showcase-sr-only" aria-live="polite">{{ donateCopied() ? ('layout.donate.copied' | transloco) : '' }}</span>
              </div>
            </shk-popover>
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
      </shk-sidebar>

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
              <span class="hidden sm:inline">{{ 'layout.root' | transloco }}</span>
              <span class="hidden sm:inline text-xs">/</span>
              <span class="_shk-text-surface-700 font-medium">{{
                currentPageLabel() | transloco
              }}</span>
            </div>
          </div>

          <div class="flex items-center gap-2">
            <showcase-version-switcher [label]="'layout.version' | transloco" />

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
              (click)="toggleDark()"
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

            <shk-theme-picker
              [triggerLabel]="'layout.themePicker.open' | transloco"
              [primaryLabel]="'layout.themePicker.primary' | transloco"
              [surfaceLabel]="'layout.themePicker.surface' | transloco"
              [presetsLabel]="'layout.themePicker.presets' | transloco"
            />
          </div>
        </header>

        <main class="flex-1 overflow-y-auto p-4 sm:p-6 _shk-scrollbar _shk-bg-surface-100">
          <router-outlet />
          <shk-command-palette [commands]="commands()" />
        </main>
      </div>
    </div>

    <shk-modal />
    <shk-notification position="center-top" />
  `,
  styles: [
    `
      /* The library sidebar, full height; off-canvas over the page below lg. */
      .showcase-sidebar {
        --shk-sidebar-brand-height: 3.5rem;
        display: block;
        height: 100dvh;
        flex-shrink: 0;
      }
      @media (max-width: 1023.98px) {
        .showcase-sidebar {
          position: fixed;
          inset: 0 auto 0 0;
          z-index: 35;
        }
        .showcase-sidebar-closed {
          pointer-events: none;
        }
      }
      .showcase-nav-search {
        background-color: transparent;
        cursor: pointer;
        transition: border-color 0.15s ease, color 0.15s ease;
      }
      .showcase-nav-search:hover {
        border-color: var(--shk-primary-400);
        color: var(--shk-surface-600);
      }
      .showcase-nav-kbd {
        padding: 0 0.3125rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.25rem;
        font-family: inherit;
        font-size: 0.6875rem;
      }
    `,
  ],
})
export class LayoutComponent {
  sidebarOpen = signal(false);
  protected pkg = pkg;
  protected transloco = inject(TranslocoService);
  protected palette = inject(ShkCommandPaletteService);
  /** Donations: USDT on Ethereum (ERC-20). EIP-55 checksum verified. */
  protected readonly donateAddress = '0xdF58C1020323b629bCFf1E71f177FC35AfD8ca7f';
  protected donateCopied = signal(false);
  protected async copyDonateAddress(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.donateAddress);
      this.donateCopied.set(true);
      setTimeout(() => this.donateCopied.set(false), 2000);
    } catch {
      // Clipboard blocked: the address stays visible and selectable.
    }
  }
  /** Re-reads the labels when the language (or its file) changes. */
  private translation = toSignal(this.transloco.selectTranslation());

  /** Ctrl+K: every page of the showcase, plus a couple of settings. */
  protected commands = computed<ShkCommand[]>(() => {
    this.translation();
    const t = (key: string) => this.transloco.translate(key);
    const settings = t('layout.settings');
    return [
      ...this.navGroups.flatMap((g) => g.items.map((item) => ({ item, group: t(g.label) }))).map(({ item, group }) => ({
        id: 'nav-' + (item.path || 'home'),
        label: t(item.label),
        group,
        description: '/' + item.path,
        route: '/' + item.path,
      })),
      { id: 'dark', label: t('layout.darkMode') + ' / ' + t('layout.lightMode'), group: settings, action: () => this.toggleDark() },
      { id: 'lang-es', label: 'Español', group: settings, keywords: ['idioma', 'language'], action: () => this.setLang('es') },
      { id: 'lang-en', label: 'English', group: settings, keywords: ['idioma', 'language'], action: () => this.setLang('en') },
    ];
  });
  protected theme = inject(ShkThemeService);
  private readonly config = inject(ShkConfigService);
  protected visits = inject(VisitCounterService);

  /**
   * The theme service only *applies* values; the stored value belongs to
   * `ShkConfigService`. Writing `theme.scheme` there is what makes the choice
   * survive the next preset change (and a reload).
   */
  protected toggleDark(): void {
    this.config.set('theme.scheme', this.theme.isDark() ? 'light' : 'dark');
  }

  /** Sidebar sections, like other libraries: by purpose, alphabetical inside. */
  navGroups: NavGroup[] = [
    {
      label: 'layout.groups.gettingStarted',
      items: [
        { path: '', label: 'layout.nav.home' },
        { path: 'config', label: 'layout.nav.config' },
      ],
    },
    {
      label: 'layout.groups.forms',
      icon: LucidePencil,
      items: [
        { path: 'autocomplete', label: 'layout.nav.autocomplete' },
        { path: 'checkbox-group', label: 'layout.nav.checkboxGroup' },
        { path: 'date-picker', label: 'layout.nav.datePicker' },
        { path: 'date-range-picker', label: 'layout.nav.dateRangePicker' },
        { path: 'file-upload', label: 'layout.nav.fileUpload' },
        { path: 'knob', label: 'layout.nav.knob' },
        { path: 'otp-input', label: 'layout.nav.otpInput' },
        { path: 'phone-input', label: 'layout.nav.phoneInput' },
        { path: 'price-input', label: 'layout.nav.priceInput' },
        { path: 'radio-cards', label: 'layout.nav.radioCards' },
        { path: 'segmented', label: 'layout.nav.segmented' },
        { path: 'select', label: 'layout.nav.select' },
        { path: 'tags-input', label: 'layout.nav.tagsInput' },
        { path: 'text-field', label: 'layout.nav.textField' },
        { path: 'toggle', label: 'layout.nav.toggle' },
      ],
    },
    {
      label: 'layout.groups.buttons',
      icon: LucideMousePointerClick,
      items: [
        { path: 'button', label: 'layout.nav.button' },
        { path: 'command-palette', label: 'layout.nav.commandPalette' },
        { path: 'menu', label: 'layout.nav.menu' },
      ],
    },
    {
      label: 'layout.groups.data',
      icon: LucideChartColumn,
      items: [
        { path: 'avatar', label: 'layout.nav.avatar' },
        { path: 'badge', label: 'layout.nav.badge' },
        { path: 'chart', label: 'layout.nav.chart' },
        { path: 'stat-card', label: 'layout.nav.statCard' },
        { path: 'table', label: 'layout.nav.table' },
        { path: 'tag', label: 'layout.nav.tag' },
        { path: 'timeline', label: 'layout.nav.timeline' },
        { path: 'tree', label: 'layout.nav.tree' },
      ],
    },
    {
      label: 'layout.groups.layout',
      icon: LucidePanelsTopLeft,
      items: [
        { path: 'accordion', label: 'layout.nav.accordion' },
        { path: 'breadcrumb', label: 'layout.nav.breadcrumb' },
        { path: 'card', label: 'layout.nav.card' },
        { path: 'fieldset', label: 'layout.nav.fieldset' },
        { path: 'rail-sidebar', label: 'layout.nav.railSidebar' },
        { path: 'sidebar', label: 'layout.nav.sidebar' },
        { path: 'tabs', label: 'layout.nav.tabs' },
        { path: 'wizard', label: 'layout.nav.wizard' },
      ],
    },
    {
      label: 'layout.groups.overlays',
      icon: LucideLayers,
      items: [
        { path: 'confirm-dialog', label: 'layout.nav.confirmDialog' },
        { path: 'drawer', label: 'layout.nav.drawer' },
        { path: 'modal', label: 'layout.nav.modal' },
        { path: 'popover', label: 'layout.nav.popover' },
        { path: 'tooltip', label: 'layout.nav.tooltip' },
      ],
    },
    {
      label: 'layout.groups.feedback',
      icon: LucideBell,
      items: [
        { path: 'alert', label: 'layout.nav.alert' },
        { path: 'loading', label: 'layout.nav.loading' },
        { path: 'notification', label: 'layout.nav.notification' },
        { path: 'skeleton', label: 'layout.nav.skeleton' },
      ],
    },
  ];

  /** Every page, in sidebar order. */
  navItems: NavItem[] = this.navGroups.flatMap((g) => g.items);

  /** Sidebar data for `shk-sidebar`, translated (recomputed when the language changes). */
  protected sidebarGroups = computed<SidebarGroup[]>(() => {
    this.translation();
    const t = (key: string) => this.transloco.translate(key);
    const looseIcons: Record<string, IconNode> = { '': LucideHouse, config: LucidePalette };
    const toItem = (item: NavItem): SidebarItem => ({
      id: item.path || 'home',
      label: t(item.label),
      route: '/' + item.path,
      icon: looseIcons[item.path],
    });
    // Loose pages first, then one expandable entry per category.
    const items = this.navGroups.flatMap((g, i): SidebarItem[] =>
      g.icon
        ? [{ id: g.label, label: t(g.label), icon: g.icon, children: g.items.map(toItem), separator: i === 1 }]
        : g.items.map(toItem),
    );
    return [{ items }];
  });

  /** Path of the current page, as the sidebar item id. */
  private currentPath = signal('');
  protected activeNavId = computed(() => this.currentPath() || 'home');

  constructor() {
    // Keep the active page visible in the sidebar (e.g. opened from a link).
    const injector = inject(Injector);
    const sub = inject(Router).events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      // By href: the sidebar marks the item from activeItemId after this render.
      const path = event.urlAfterRedirects.split(/[?#]/)[0];
      this.currentPath.set(path.replace(/^\//, ''));
      afterNextRender(
        () => document.querySelector(`aside nav a[href="${path}"]`)?.scrollIntoView({ block: 'nearest' }),
        { injector },
      );
    });
    inject(DestroyRef).onDestroy(() => sub.unsubscribe());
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
