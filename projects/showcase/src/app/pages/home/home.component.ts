import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { ShkIconDirective } from '@shirkasoft/ui-components/icons';
import { ButtonComponent } from '@shirkasoft/ui-components/button';

import { NotificationService } from '@shirkasoft/ui-components/notification';



import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import {
  LucideBell,
  LucideBox,
  LucideCalendar,
  LucideChartColumn,
  LucideCheckCircle2,
  LucideClock,
  LucideDollarSign,
  LucideGauge,
  LucideGitBranch,
  LucideLayers,
  LucideLayoutDashboard,
  LucideListFilter,
  LucideLoader2,
  LucideMessageSquare,
  LucideMousePointerClick,
  LucidePanelLeft,
  LucidePanelsTopLeft,
  LucideSliders,
  LucideSquareStack,
  LucideTable,
  LucideTag,
  LucideType,
  LucideUpload,
  LucidePalette,
  LucideShieldCheck,
  LucideCpu,
  LucideCopy,
  LucideRocket,
  LucideSparkles,
  LucideSearch,
  LucideClipboardCheck,
  LucideCircleCheck,
  LucideEllipsisVertical,
  LucideCalendarDays,
  LucideUsers,
  LucideTriangleAlert,
  LucidePanelRight,
} from '@shirkasoft/ui-components/icons';
import pkg from '../../../../../../package.json';
import { CURRENT_VERSION } from '../../shared/versions';

interface Card {
  path: string;
  label: string;
  desc: string;
  icon: any;
}

interface Feature {
  icon: any;
  title: string;
  desc: string;
}

@Component({
  selector: 'showcase-home',
  standalone: true,
  imports: [ShkIconDirective, ButtonComponent, TranslocoModule],
  template: `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
      @if (showAnnouncements) {
        <!-- 2.0 announcement strip -->
        <div
          class="-mx-4 sm:-mx-6 -mt-4 sm:-mt-6 mb-2 px-4 py-2.5 _shk-bg-primary text-white flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-center text-sm sm:text-base font-semibold"
        >
          <span class="font-semibold">{{ 'home.launchBadge' | transloco }}</span>
          <span class="opacity-60 hidden sm:inline">·</span>
          <span class="opacity-90 hidden sm:inline">{{ 'home.launchTitle' | transloco }}</span>
        </div>
      }

      <!-- Hero -->
      <section class="relative text-center pt-12 sm:pt-16 pb-10">
        <div class="hero-glow pointer-events-none absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/3 w-[36rem] h-[24rem] rounded-full"></div>

        <div class="relative flex justify-center mb-7">
          <img
            src="logo-sh.png"
            alt="Shirkasoft"
            class="w-20 h-20 rounded-3xl ring-1 ring-black/5 dark:ring-white/10 shadow-xl shadow-black/5"
          />
        </div>

        <h1 class="relative text-4xl sm:text-6xl font-bold tracking-tight _shk-text-surface-900">
          Shirkasoft
          <span class="gradient-text">UI Components</span>
        </h1>

        <p class="relative mt-5 max-w-2xl mx-auto text-base sm:text-lg _shk-text-surface-500">
          {{ 'home.hero' | transloco }}
        </p>

        <div class="relative flex flex-wrap items-center justify-center gap-3 mt-8">
          <shk-button
            [icon]="LucideRocket"
            size="large"
            [raised]="true"
            (onClick)="go('/button')"
          >
            {{ 'home.explore' | transloco }}
          </shk-button>
          <shk-button
            severity="secondary"
            [outlined]="true"
            size="large"
            (onClick)="openGithub()"
          >
            <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            GitHub
          </shk-button>
        </div>
      </section>

      <!-- 2.0 launch (only on the line being launched) -->
      @if (showAnnouncements) {
      <section
        id="whats-new"
        class="relative my-10 rounded-3xl border _shk-border _shk-bg-surface-50 overflow-hidden"
      >
        <div
          class="hero-glow pointer-events-none absolute -right-24 -top-24 w-[26rem] h-[26rem] rounded-full"
        ></div>

        <div class="relative p-6 sm:p-8">
          <div class="flex flex-wrap items-center gap-3">
            <span
              class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold _shk-bg-primary text-white"
            >
              <svg [shkIcon]="LucideSparkles" class="w-3.5 h-3.5" aria-hidden="true"></svg>
              2.0
            </span>
            <span class="text-xs font-semibold uppercase tracking-widest _shk-text-primary">
              {{ 'home.launchBadge' | transloco }}
            </span>
          </div>

          <h2
            class="mt-4 text-2xl sm:text-3xl font-bold tracking-tight _shk-text-surface-900"
          >
            {{ 'home.launchTitle' | transloco }}
          </h2>

          <p
            class="mt-3 max-w-3xl text-sm leading-relaxed _shk-text-surface-500"
          >
            {{ 'home.launchDesc' | transloco }}
          </p>

          <div class="mt-5 flex flex-wrap items-center gap-3">
            <shk-button
              severity="secondary"
              [outlined]="true"
              [icon]="LucideRocket"
              (onClick)="openReleases()"
            >
              {{ 'home.launchCta' | transloco }}
            </shk-button>
            <span class="text-xs _shk-text-surface-400">{{ 'home.launchNote' | transloco }}</span>
          </div>

          <h3
            class="mt-8 text-sm font-semibold _shk-text-surface-800"
          >
            {{ 'home.whatsNew' | transloco }}
            <span class="font-normal _shk-text-surface-400">— {{ 'home.whatsNewSubtitle' | transloco }}</span>
          </h3>

          <div class="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            @for (item of whatsNew; track item.title) {
              <div
                class="p-4 rounded-2xl border _shk-border _shk-bg-surface-100"
              >
                <div
                  class="w-9 h-9 rounded-xl _shk-bg-primary-soft flex items-center justify-center mb-3 _shk-text-primary"
                >
                  <svg [shkIcon]="item.icon" class="w-4 h-4"></svg>
                </div>
                <h4
                  class="font-semibold text-sm _shk-text-surface-800"
                >
                  {{ item.title | transloco }}
                </h4>
                <p
                  class="text-xs mt-1.5 leading-relaxed _shk-text-surface-500"
                >
                  {{ item.desc | transloco }}
                </p>
              </div>
            }
          </div>
        </div>
      </section>
      }

      <!-- Version -->
      <section class="relative my-8 flex justify-center">
        <div class="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border _shk-border _shk-bg-surface-50 text-xs _shk-text-surface-500">
          <span>{{ 'home.currentVersion' | transloco }}</span>
          <span class="font-semibold _shk-text-primary">{{ pkg.version }}</span>
        </div>
      </section>

      <!-- Install -->
      <section class="relative my-10">
        <div class="flex items-center gap-3 justify-center mb-4">
          <h2 class="text-lg font-semibold _shk-text-surface-800">{{ 'home.startInSeconds' | transloco }}</h2>
        </div>
        <div class="max-w-2xl mx-auto grid grid-cols-1 gap-3">
          @for (command of installCommands; track command) {
            <div
              class="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border _shk-border _shk-bg-surface-50"
            >
              <code class="flex-1 min-w-0 text-xs sm:text-sm whitespace-nowrap overflow-x-auto _shk-text-surface-700 font-mono [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {{ command }}
              </code>
              <shk-button
                severity="secondary"
                [icon]="LucideCopy"
                [ariaLabel]="'home.copyCommand' | transloco"
                (onClick)="copy(command)"
              />
            </div>
          }
        </div>
      </section>

      <!-- Features -->
      <section class="relative grid grid-cols-1 sm:grid-cols-3 gap-4 my-12">
        @for (feature of features; track feature.title) {
          <div class="p-5 rounded-2xl border _shk-border hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <div class="w-10 h-10 rounded-xl _shk-bg-primary-soft flex items-center justify-center mb-3 _shk-text-primary">
              <svg [shkIcon]="feature.icon" class="w-5 h-5"></svg>
            </div>
            <h3 class="font-semibold text-sm _shk-text-surface-800">{{ feature.title | transloco }}</h3>
            <p class="text-xs mt-1.5 leading-relaxed _shk-text-surface-500">{{ feature.desc | transloco }}</p>
          </div>
        }
      </section>

      <!-- Component cards -->
      <section class="relative">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-semibold _shk-text-surface-800">
            {{ 'home.componentsTitle' | transloco }}
          </h2>
          <span class="text-xs _shk-text-surface-400">{{ 'home.available' | transloco: { count: cards.length } }}</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (card of cards; track card.path) {
            <a
              [attr.href]="card.path"
              (click)="goEvent($event, card.path)"
              class="group flex items-start gap-4 p-5 rounded-2xl _shk-bg-surface-50 border _shk-border hover:shadow-lg hover:border-[color:var(--shk-primary-400)] dark:hover:border-[color:var(--shk-primary-500)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div class="w-10 h-10 shrink-0 rounded-xl _shk-bg-primary-soft group-hover:_shk-bg-primary-border flex items-center justify-center _shk-text-primary transition-colors">
                <svg [shkIcon]="card.icon" class="w-5 h-5"></svg>
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <h3 class="font-semibold text-sm _shk-text-surface-800">
                    {{ card.label | transloco }}
                  </h3>
                  <svg
                    class="w-3.5 h-3.5 _shk-text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
                <p class="text-xs mt-1 leading-relaxed _shk-text-surface-500">
                  {{ card.desc | transloco }}
                </p>
              </div>
            </a>
          }
        </div>
      </section>
    </div>
  `,
  styles: [
    `
      .gradient-text {
        background-image: linear-gradient(92deg, var(--shk-primary-500), var(--shk-info-600));
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .dark .gradient-text {
        background-image: linear-gradient(92deg, var(--shk-primary-400), var(--shk-info-400));
        -webkit-background-clip: text;
        background-clip: text;
        color: transparent;
      }

      .hero-glow {
        background: radial-gradient(closest-side, color-mix(in srgb, var(--shk-primary-300) 45%, transparent), transparent);
        opacity: 0.7;
      }
      .dark .hero-glow {
        background: radial-gradient(closest-side, color-mix(in srgb, var(--shk-primary-600) 25%, transparent), transparent);
      }
    `,
  ],
})
export class HomePage {
  private notificationSrv = inject(NotificationService);
  private router = inject(Router);
  private transloco = inject(TranslocoService);

  protected pkg = pkg;
  /** Launch announcement and "what's new" are shown only on the line being launched. */
  protected readonly showAnnouncements = CURRENT_VERSION.announcements;
  protected LucideSparkles = LucideSparkles;
  protected LucideRocket = LucideRocket;
  protected LucideCopy = LucideCopy;

  cards: Card[] = [
    { path: '/text-field', label: 'layout.nav.textField', desc: 'home.cards.textField', icon: LucideType },
    { path: '/toggle', label: 'layout.nav.toggle', desc: 'home.cards.toggle', icon: LucideSliders },
    { path: '/select', label: 'layout.nav.select', desc: 'home.cards.select', icon: LucideListFilter },
    { path: '/table', label: 'layout.nav.table', desc: 'home.cards.table', icon: LucideTable },
    { path: '/modal', label: 'layout.nav.modal', desc: 'home.cards.modal', icon: LucidePanelsTopLeft },
    { path: '/notification', label: 'layout.nav.notification', desc: 'home.cards.notification', icon: LucideBell },
    { path: '/confirm-dialog', label: 'layout.nav.confirmDialog', desc: 'home.cards.confirmDialog', icon: LucideCheckCircle2 },
    { path: '/date-picker', label: 'layout.nav.datePicker', desc: 'home.cards.datePicker', icon: LucideCalendar },
    { path: '/price-input', label: 'layout.nav.priceInput', desc: 'home.cards.priceInput', icon: LucideDollarSign },
    { path: '/file-upload', label: 'layout.nav.fileUpload', desc: 'home.cards.fileUpload', icon: LucideUpload },
    { path: '/chart', label: 'layout.nav.chart', desc: 'home.cards.chart', icon: LucideChartColumn },
    { path: '/tooltip', label: 'layout.nav.tooltip', desc: 'home.cards.tooltip', icon: LucideMessageSquare },
    { path: '/sidebar', label: 'layout.nav.sidebar', desc: 'home.cards.sidebar', icon: LucideLayoutDashboard },
    { path: '/rail-sidebar', label: 'layout.nav.railSidebar', desc: 'home.cards.railSidebar', icon: LucidePanelLeft },
    { path: '/timeline', label: 'layout.nav.timeline', desc: 'home.cards.timeline', icon: LucideClock },
    { path: '/fieldset', label: 'layout.nav.fieldset', desc: 'home.cards.fieldset', icon: LucideSquareStack },
    { path: '/wizard', label: 'layout.nav.wizard', desc: 'home.cards.wizard', icon: LucideGitBranch },
    { path: '/button', label: 'layout.nav.button', desc: 'home.cards.button', icon: LucideMousePointerClick },
    { path: '/tabs', label: 'layout.nav.tabs', desc: 'home.cards.tabs', icon: LucideLayers },
    { path: '/skeleton', label: 'layout.nav.skeleton', desc: 'home.cards.skeleton', icon: LucideBox },
    { path: '/tag', label: 'layout.nav.tag', desc: 'home.cards.tag', icon: LucideTag },
    { path: '/knob', label: 'layout.nav.knob', desc: 'home.cards.knob', icon: LucideGauge },
    { path: '/loading', label: 'layout.nav.loading', desc: 'home.cards.loading', icon: LucideLoader2 },
    { path: '/breadcrumb', label: 'layout.nav.breadcrumb', desc: 'home.cards.breadcrumb', icon: LucideGitBranch },
    { path: '/autocomplete', label: 'layout.nav.autocomplete', desc: 'home.cards.autocomplete', icon: LucideSearch },
    { path: '/segmented', label: 'layout.nav.segmented', desc: 'home.cards.segmented', icon: LucideSliders },
    { path: '/checkbox-group', label: 'layout.nav.checkboxGroup', desc: 'home.cards.checkboxGroup', icon: LucideClipboardCheck },
    { path: '/radio-cards', label: 'layout.nav.radioCards', desc: 'home.cards.radioCards', icon: LucideCircleCheck },
    { path: '/menu', label: 'layout.nav.menu', desc: 'home.cards.menu', icon: LucideEllipsisVertical },
    { path: '/date-range-picker', label: 'layout.nav.dateRangePicker', desc: 'home.cards.dateRangePicker', icon: LucideCalendarDays },
    { path: '/avatar', label: 'layout.nav.avatar', desc: 'home.cards.avatar', icon: LucideUsers },
    { path: '/badge', label: 'layout.nav.badge', desc: 'home.cards.badge', icon: LucideBell },
    { path: '/card', label: 'layout.nav.card', desc: 'home.cards.card', icon: LucideSquareStack },
    { path: '/alert', label: 'layout.nav.alert', desc: 'home.cards.alert', icon: LucideTriangleAlert },
    { path: '/stat-card', label: 'layout.nav.statCard', desc: 'home.cards.statCard', icon: LucideChartColumn },
    { path: '/drawer', label: 'layout.nav.drawer', desc: 'home.cards.drawer', icon: LucidePanelRight },
    { path: '/popover', label: 'layout.nav.popover', desc: 'home.cards.popover', icon: LucideMessageSquare },
    { path: '/accordion', label: 'layout.nav.accordion', desc: 'home.cards.accordion', icon: LucideLayers },
    { path: '/tree', label: 'layout.nav.tree', desc: 'home.cards.tree', icon: LucideGitBranch },
    { path: '/phone-input', label: 'layout.nav.phoneInput', desc: 'home.cards.phoneInput', icon: LucideType },
    { path: '/otp-input', label: 'layout.nav.otpInput', desc: 'home.cards.otpInput', icon: LucideClipboardCheck },
    { path: '/tags-input', label: 'layout.nav.tagsInput', desc: 'home.cards.tagsInput', icon: LucideTag },
    { path: '/command-palette', label: 'layout.nav.commandPalette', desc: 'home.cards.commandPalette', icon: LucideSearch },
  ];

  features: Feature[] = [
    {
      icon: LucidePalette,
      title: 'home.features.themable.title',
      desc: 'home.features.themable.desc',
    },
    {
      icon: LucideCpu,
      title: 'home.features.lightweight.title',
      desc: 'home.features.lightweight.desc',
    },
    {
      icon: LucideShieldCheck,
      title: 'home.features.accessible.title',
      desc: 'home.features.accessible.desc',
    },
  ];

  whatsNew: Feature[] = [
    {
      icon: LucideRocket,
      title: 'home.whatsNewItems.angular22.title',
      desc: 'home.whatsNewItems.angular22.desc',
    },
    {
      icon: LucidePalette,
      title: 'home.whatsNewItems.themes.title',
      desc: 'home.whatsNewItems.themes.desc',
    },
    {
      icon: LucideCpu,
      title: 'home.whatsNewItems.css.title',
      desc: 'home.whatsNewItems.css.desc',
    },
    {
      icon: LucideSparkles,
      title: 'home.whatsNewItems.api.title',
      desc: 'home.whatsNewItems.api.desc',
    },
    {
      icon: LucideLayers,
      title: 'home.whatsNewItems.signalForms.title',
      desc: 'home.whatsNewItems.signalForms.desc',
    },
    {
      icon: LucideCpu,
      title: 'home.whatsNewItems.zoneless.title',
      desc: 'home.whatsNewItems.zoneless.desc',
    },
  ];

  /** Install commands for this site's line (`@ng21` on 1.x, plain/latest on 2.x). */
  private readonly packageSpec =
    'shirkasoft-ui-components' + (CURRENT_VERSION.npmTag ? '@' + CURRENT_VERSION.npmTag : '');
  installCommands = [`npm install ${this.packageSpec}`, `pnpm add ${this.packageSpec}`];

  openGithub() {
    window.open('https://github.com/Ansem13/shirkasoft-ui-components', '_blank');
  }

  openReleases() {
    window.open('https://github.com/Ansem13/shirkasoft-ui-components/releases', '_blank');
  }

  go(path: string) {
    this.router.navigate([path]);
  }

  goEvent(event: MouseEvent, path: string) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    this.router.navigate([path]);
  }

  async copy(text: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    this.notificationSrv.addNotification(this.transloco.translate('home.commandCopied'), 'success');
  }
}
