import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { LucideDynamicIcon } from '@lucide/angular';
import {
  ButtonComponent,
  NotificationService,
  TagComponent,
} from '@shirkasoft/ui-components';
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
  LucideStar,
  LucidePalette,
  LucideShieldCheck,
  LucideCpu,
  LucideCopy,
  LucideRocket,
  LucideSparkles,
} from '@lucide/angular';
import pkg from '../../../../../../package.json';

interface Card {
  path: string;
  label: string;
  desc: string;
  icon: any;
}

interface Stat {
  value: string;
  label: string;
}

interface Feature {
  icon: any;
  title: string;
  desc: string;
}

@Component({
  selector: 'showcase-home',
  standalone: true,
  imports: [LucideDynamicIcon, ButtonComponent, TagComponent],
  template: `
    <div class="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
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

        <div class="relative flex justify-center mb-6">
          <shk-tag
            severity="success"
            [rounded]="true"
            [icon]="LucideSparkles"
            styleClass="px-3 py-1 text-xs"
          >
            Angular {{ ngVersion }} · Standalone · Tree-shakable
          </shk-tag>
        </div>

        <h1 class="relative text-4xl sm:text-6xl font-bold tracking-tight _shk-text-surface-900 dark:[color:var(--shk-surface-800)]">
          Shirkasoft
          <span class="gradient-text">UI Components</span>
        </h1>

        <p class="relative mt-5 max-w-2xl mx-auto text-base sm:text-lg _shk-text-surface-500 dark:[color:var(--shk-surface-400)]">
          Una librería de componentes Angular moderna, tematizable y lista para producción.
          Construida con standalone components, señales y diseño consistente con dark mode.
        </p>

        <div class="relative flex flex-wrap items-center justify-center gap-3 mt-8">
          <shk-button
            [icon]="LucideRocket"
            size="large"
            [raised]="true"
            (onClick)="go('/button')"
          >
            Explorar componentes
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

      <!-- Stats -->
      <section class="relative grid grid-cols-2 sm:grid-cols-4 gap-3 my-10">
        @for (stat of stats; track stat.label) {
          <div class="rounded-2xl border _shk-border dark:[border-color:var(--shk-surface-200)] _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] px-5 py-4 text-center">
            <div class="text-2xl font-bold _shk-text-primary gradient-text">{{ stat.value }}</div>
            <div class="text-xs mt-1 _shk-text-surface-500 dark:[color:var(--shk-surface-400)]">{{ stat.label }}</div>
          </div>
        }
      </section>

      <!-- Install -->
      <section class="relative my-10">
        <div class="flex items-center gap-3 justify-center mb-4">
          <h2 class="text-lg font-semibold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Empieza en segundos</h2>
        </div>
        <div class="max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-2 gap-3">
          @for (command of installCommands; track command) {
            <div
              class="flex items-center justify-between gap-2 px-4 py-3 rounded-xl border _shk-border dark:[border-color:var(--shk-surface-200)] _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)]"
            >
              <code class="text-xs sm:text-sm truncate _shk-text-surface-700 dark:[color:var(--shk-surface-700)] font-mono">
                {{ command }}
              </code>
              <shk-button
                severity="secondary"
                [icon]="LucideCopy"
                ariaLabel="Copiar comando"
                (onClick)="copy(command)"
              />
            </div>
          }
        </div>
      </section>

      <!-- Features -->
      <section class="relative grid grid-cols-1 sm:grid-cols-3 gap-4 my-12">
        @for (feature of features; track feature.title) {
          <div class="p-5 rounded-2xl border _shk-border dark:[border-color:var(--shk-surface-200)] hover:shadow-lg hover:-translate-y-0.5 transition-all">
            <div class="w-10 h-10 rounded-xl _shk-bg-primary-soft flex items-center justify-center mb-3 _shk-text-primary">
              <svg [lucideIcon]="feature.icon" class="w-5 h-5"></svg>
            </div>
            <h3 class="font-semibold text-sm _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">{{ feature.title }}</h3>
            <p class="text-xs mt-1.5 leading-relaxed _shk-text-surface-500 dark:[color:var(--shk-surface-400)]">{{ feature.desc }}</p>
          </div>
        }
      </section>

      <!-- Component cards -->
      <section class="relative">
        <div class="flex items-center justify-between mb-5">
          <h2 class="text-lg font-semibold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
            Componentes
          </h2>
          <span class="text-xs _shk-text-surface-400">{{ cards.length }} disponibles</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          @for (card of cards; track card.path) {
            <a
              [attr.href]="card.path"
              (click)="goEvent($event, card.path)"
              class="group flex items-start gap-4 p-5 rounded-2xl _shk-bg-surface-50 dark:[background-color:var(--shk-surface-100)] border _shk-border dark:[border-color:var(--shk-surface-200)] hover:shadow-lg hover:border-[color:var(--shk-primary-400)] dark:hover:border-[color:var(--shk-primary-500)] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <div class="w-10 h-10 shrink-0 rounded-xl _shk-bg-primary-soft group-hover:_shk-bg-primary-border flex items-center justify-center _shk-text-primary transition-colors">
                <svg [lucideIcon]="card.icon" class="w-5 h-5"></svg>
              </div>
              <div class="min-w-0">
                <div class="flex items-center gap-1.5">
                  <h3 class="font-semibold text-sm _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
                    {{ card.label }}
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
                <p class="text-xs mt-1 leading-relaxed _shk-text-surface-500 dark:[color:var(--shk-surface-400)]">
                  {{ card.desc }}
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
        background-image: linear-gradient(92deg, var(--shk-primary-500), var(--shk-info-500));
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

  protected pkg = pkg;
  protected ngVersion = '21';
  protected LucideSparkles = LucideSparkles;
  protected LucideRocket = LucideRocket;
  protected LucideCopy = LucideCopy;

  cards: Card[] = [
    { path: '/text-field', label: 'Text Field', desc: 'Input con validación, password, textarea y modo búsqueda', icon: LucideType },
    { path: '/toggle', label: 'Toggle', desc: 'Switch y checkbox con animaciones suaves', icon: LucideSliders },
    { path: '/select', label: 'Select', desc: 'Dropdown con búsqueda, paginación y selección múltiple', icon: LucideListFilter },
    { path: '/table', label: 'Table', desc: 'Tabla con paginación, orden, filtros y acciones', icon: LucideTable },
    { path: '/modal', label: 'Modal', desc: 'Modal dinámico con componentes embebidos', icon: LucidePanelsTopLeft },
    { path: '/notification', label: 'Notification', desc: 'Notificaciones toast con tipos y posiciones', icon: LucideBell },
    { path: '/confirm-dialog', label: 'Confirm Dialog', desc: 'Diálogo de confirmación programático', icon: LucideCheckCircle2 },
    { path: '/date-picker', label: 'Date Picker', desc: 'Selector de fecha, mes y año', icon: LucideCalendar },
    { path: '/price-input', label: 'Price Input', desc: 'Input de precio con toggle %/$', icon: LucideDollarSign },
    { path: '/file-upload', label: 'File Upload', desc: 'Subida de archivos con drag & drop', icon: LucideUpload },
    { path: '/chart', label: 'Chart', desc: 'Gráficos con Chart.js: bar, line, pie, doughnut', icon: LucideChartColumn },
    { path: '/tooltip', label: 'Tooltip', desc: 'Tooltips con posiciones superior, inferior y derecha', icon: LucideMessageSquare },
    { path: '/sidebar', label: 'Sidebar', desc: 'Panel lateral con contenido proyectado', icon: LucideLayoutDashboard },
    { path: '/rail-sidebar', label: 'Rail Sidebar', desc: 'Barra lateral compacta y colapsable', icon: LucidePanelLeft },
    { path: '/timeline', label: 'Timeline', desc: 'Línea de tiempo vertical con items y plantillas', icon: LucideClock },
    { path: '/fieldset', label: 'Fieldset', desc: 'Contenedor colapsable con leyenda y acciones', icon: LucideSquareStack },
    { path: '/wizard', label: 'Wizard', desc: 'Asistente multi-paso con stepper y footer fijo', icon: LucideGitBranch },
    { path: '/button', label: 'Button', desc: 'Botón con iconos, severidades y estados de carga', icon: LucideMousePointerClick },
    { path: '/tabs', label: 'Tabs', desc: 'Pestañas con activación por ruta o valor', icon: LucideLayers },
    { path: '/skeleton', label: 'Skeleton', desc: 'Placeholders con shimmer para estados de carga', icon: LucideBox },
    { path: '/tag', label: 'Tag', desc: 'Etiquetas con severidades y iconos', icon: LucideTag },
    { path: '/knob', label: 'Knob', desc: 'Dial circular con soporte de formularios', icon: LucideGauge },
    { path: '/loading', label: 'Loading', desc: 'Spinner, barra, overlay y puntos animados', icon: LucideLoader2 },
  ];

  stats: Stat[] = [
    { value: `${this.cards.length}+`, label: 'Componentes' },
    { value: '100%', label: 'Standalone' },
    { value: 'A+', label: 'Accesibilidad' },
    { value: `v${pkg.version}`, label: 'Versión actual' },
  ];

  features: Feature[] = [
    {
      icon: LucidePalette,
      title: 'Tematizable',
      desc: 'CSS custom properties con una paleta consistente. Ajusta colores, radios y tamaños desde un solo lugar.',
    },
    {
      icon: LucideCpu,
      title: 'Standalone y ligero',
      desc: 'Componentes standalone con Angular signals. Solo importas lo que usas, el resto queda fuera del bundle.',
    },
    {
      icon: LucideShieldCheck,
      title: 'Accesible',
      desc: 'ARIA, foco visible, navegación por teclado y soporte de dark mode en cada componente.',
    },
  ];

  installCommands = ['npm install shirkasoft-ui-components', 'pnpm add shirkasoft-ui-components'];

  openGithub() {
    window.open('https://github.com/Ansem13/shirkasoft-ui-components', '_blank');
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
    this.notificationSrv.addNotification('Comando copiado', 'success');
  }
}
