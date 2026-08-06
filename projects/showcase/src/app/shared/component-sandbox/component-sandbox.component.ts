import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import {
  ButtonComponent,
  ChartComponent,
  ConfirmDialogComponent,
  DatePickerComponent,
  FieldsetComponent,
  FileUploadComponent,
  KnobComponent,
  LoadingBarComponent,
  LoadingDotsComponent,
  LoadingSpinnerComponent,
  ModalComponent,
  NotificationComponent,
  PriceInputComponent,
  RailSidebarComponent,
  SelectComponent,
  SidebarComponent,
  SkeletonComponent,
  TabComponent,
  TablistComponent,
  TabPanelComponent,
  TabpanelsComponent,
  TabsComponent,
  TagComponent,
  TextFieldComponent,
  TimelineComponent,
  ToggleComponent,
  TooltipComponent,
  WizardComponent,
} from '@shirkasoft/ui-components';
import type { CatalogEntry } from '../../core/catalog';

@Component({
  selector: 'pg-component-sandbox',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ButtonComponent,
    TextFieldComponent,
    ToggleComponent,
    SelectComponent,
    TagComponent,
    SkeletonComponent,
    TooltipComponent,
    NotificationComponent,
    ModalComponent,
    ConfirmDialogComponent,
    DatePickerComponent,
    PriceInputComponent,
    FileUploadComponent,
    ChartComponent,
    SidebarComponent,
    RailSidebarComponent,
    TimelineComponent,
    FieldsetComponent,
    WizardComponent,
    KnobComponent,
    TabsComponent,
    TablistComponent,
    TabComponent,
    TabpanelsComponent,
    TabPanelComponent,
    LoadingSpinnerComponent,
    LoadingBarComponent,
    LoadingDotsComponent,
  ],
  template: `
    @switch (entry().id) {
      @case ('button') {
        <shk-button
          [label]="getStr('label')"
          [severity]="buttonSeverity()"
          [size]="sizeValue()"
          [icon]="getStr('icon')"
          [iconPos]="buttonIconPos()"
          [rounded]="getBool('rounded')"
          [raised]="getBool('raised')"
          [outlined]="getBool('outlined')"
          [text]="getBool('text')"
          [disabled]="getBool('disabled')"
          [loading]="getBool('loading')"
        ></shk-button>
      }
      @case ('text-field') {
        <div class="w-full max-w-sm">
          <shk-text-field
            [label]="getStr('label')"
            [placeholder]="getStr('placeholder')"
            [type]="textFieldType()"
            [disabled]="getBool('disabled')"
            [numbersOnly]="getBool('numbersOnly')"
            [allowDecimals]="getBool('allowDecimals')"
            [formatCard]="getBool('formatCard')"
            [isTextArea]="getBool('isTextArea')"
          />
        </div>
      }
      @case ('toggle') {
        <shk-toggle
          [label]="getStr('label')"
          [mode]="toggleMode()"
          [checked]="getBool('checked')"
        ></shk-toggle>
      }
      @case ('select') {
        <div class="w-72">
          <shk-select
            [placeholder]="getStr('placeholder')"
            [multiple]="getBool('multiple')"
            [disabled]="getBool('disabled')"
            [options]="selectOptions"
          />
        </div>
      }
      @case ('tag') {
        <shk-tag
          [value]="getStr('label')"
          [severity]="tagSeverity()"
          [rounded]="getBool('rounded')"
          [icon]="getStr('icon')"
        ></shk-tag>
      }
      @case ('skeleton') {
        <shk-skeleton
          [shape]="shapeValue()"
          [width]="getStr('width')"
          [height]="getStr('height')"
        />
      }
      @case ('tooltip') {
        <shk-tooltip [text]="getStr('text')" [position]="tooltipPosition()">
          <button class="pg-pill">Pasa el cursor</button>
        </shk-tooltip>
      }
      @case ('notification') {
        <div class="flex flex-col items-center gap-3">
          <shk-notification [position]="notificationPosition()" />
          <p class="text-xs text-zinc-500">Las notificaciones son programáticas vía servicio.</p>
        </div>
      }
      @case ('modal') {
        <shk-modal />
      }
      @case ('confirm-dialog') {
        <shk-confirm-dialog />
      }
      @case ('date-picker') {
        <shk-date-picker [view]="datePickerView()" />
      }
      @case ('price-input') {
        <div class="w-72">
          <shk-price-input
            [label]="getStr('label')"
            [value]="0"
          />
        </div>
      }
      @case ('file-upload') {
        <div class="w-full max-w-sm">
          <shk-file-upload
            [multiple]="getBool('multiple')"
            [accept]="getStr('accept')"
          />
        </div>
      }
      @case ('chart') {
        <div class="w-full max-h-72">
          <shk-chart
            [type]="chartType()"
            [data]="chartData"
            [options]="chartOptions"
          />
        </div>
      }
      @case ('sidebar') {
        <shk-sidebar
          [items]="sidebarItems"
          title="Dashboard"
          subtitle="Admin"
        />
      }
      @case ('rail-sidebar') {
        <shk-rail-sidebar
          [sections]="railSections"
          appName="Shirkasoft"
        />
      }
      @case ('timeline') {
        <div class="w-full max-w-2xl">
          <shk-timeline [items]="timelineEvents" />
        </div>
      }
      @case ('fieldset') {
        <div class="w-full max-w-md">
          <shk-fieldset
            [legend]="getStr('legend')"
          >
            <p class="text-sm text-zinc-600 dark:text-zinc-400">Contenido dentro del fieldset.</p>
          </shk-fieldset>
        </div>
      }
      @case ('wizard') {
        <div class="w-full max-w-lg">
          <shk-wizard [steps]="wizardSteps" />
        </div>
      }
      @case ('knob') {
        <shk-knob
          [min]="getNum('min')"
          [max]="getNum('max')"
          [step]="getNum('step')"
          [value]="getNum('value')"
        />
      }
      @case ('tabs') {
        <div class="w-full max-w-lg">
          <shk-tabs [value]="getStr('value')">
            <shk-tablist>
              <shk-tab value="tab1">Cuenta</shk-tab>
              <shk-tab value="tab2">Preferencias</shk-tab>
              <shk-tab value="tab3">Equipo</shk-tab>
            </shk-tablist>
            <shk-tabpanels>
              <shk-tabpanel value="tab1">Información personal y credenciales.</shk-tabpanel>
              <shk-tabpanel value="tab2">Notificaciones, idioma y apariencia.</shk-tabpanel>
              <shk-tabpanel value="tab3">Gestiona los miembros del workspace.</shk-tabpanel>
            </shk-tabpanels>
          </shk-tabs>
        </div>
      }
      @case ('loading') {
        <div class="flex items-center gap-6">
          <shk-loading-spinner />
          <div class="flex flex-col gap-2 w-40">
            <shk-loading-bar />
            <shk-loading-dots />
          </div>
        </div>
      }
      @case ('table') {
        <div class="w-full max-w-3xl">
          <div class="text-xs text-zinc-500">Tabla disponible vía shk-table. Ver la pestaña API.</div>
        </div>
      }
      @default {
        <div class="text-sm text-zinc-500">Vista previa no disponible</div>
      }
    }
  `,
  styles: [
    `
      .pg-pill {
        @apply px-3 py-1.5 rounded-md text-sm border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 hover:border-emerald-500 transition-colors;
      }
    `,
  ],
})
export class ComponentSandboxComponent {
  entry = input.required<CatalogEntry>();
  values = input.required<Record<string, string | number | boolean>>();

  getStr(name: string): string {
    const v = this.values()[name];
    return typeof v === 'string' ? v : '';
  }

  getNum(name: string): number {
    const v = this.values()[name];
    return typeof v === 'number' ? v : Number(v) || 0;
  }

  getBool(name: string): boolean {
    const v = this.values()[name];
    return v === true || v === 'true';
  }

  sizeValue(): 'small' | 'large' | undefined {
    const s = this.getStr('size');
    if (s === 'small' || s === 'large') return s;
    return undefined;
  }

  buttonSeverity(): 'primary' | 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'help' | 'contrast' {
    const s = this.getStr('severity');
    const allowed = ['primary', 'secondary', 'success', 'info', 'warning', 'danger', 'help', 'contrast'] as const;
    if ((allowed as readonly string[]).includes(s)) return s as ReturnType<typeof this.buttonSeverity>;
    return 'primary';
  }

  buttonIconPos(): 'left' | 'right' | 'top' | 'bottom' {
    const s = this.getStr('iconPos');
    if (s === 'right' || s === 'top' || s === 'bottom') return s;
    return 'left';
  }

  textFieldType(): 'text' | 'email' | 'password' | 'tel' | 'url' | 'search' {
    const s = this.getStr('type');
    if (s === 'email' || s === 'password' || s === 'tel' || s === 'url' || s === 'search') return s;
    return 'text';
  }

  toggleMode(): 'toggle' | 'checkbox' {
    const s = this.getStr('mode');
    if (s === 'checkbox') return 'checkbox';
    return 'toggle';
  }

  shapeValue(): 'rectangle' | 'circle' {
    const s = this.getStr('shape');
    if (s === 'circle') return 'circle';
    return 'rectangle';
  }

  tooltipPosition(): 'top' | 'bottom' | 'right' {
    const s = this.getStr('position');
    if (s === 'bottom' || s === 'right') return s;
    return 'top';
  }

  tagSeverity(): 'secondary' | 'success' | 'info' | 'warning' | 'danger' | 'contrast' {
    const s = this.getStr('severity');
    const allowed = ['secondary', 'success', 'info', 'warning', 'danger', 'contrast'] as const;
    if ((allowed as readonly string[]).includes(s)) return s as ReturnType<typeof this.tagSeverity>;
    return 'secondary';
  }

  notificationPosition(): 'center-top' | 'right-top' | 'left-top' {
    const s = this.getStr('position');
    if (s === 'right-top' || s === 'left-top') return s;
    return 'center-top';
  }

  datePickerView(): 'date' | 'month' | 'year' {
    const s = this.getStr('view');
    if (s === 'month' || s === 'year') return s;
    return 'date';
  }

  chartType(): 'line' | 'bar' | 'pie' | 'doughnut' | 'polarArea' {
    const s = this.getStr('type');
    if (s === 'line' || s === 'pie' || s === 'doughnut' || s === 'polarArea') return s;
    return 'bar';
  }

  readonly selectOptions = [
    { label: 'Angular', value: 'angular' },
    { label: 'React', value: 'react' },
    { label: 'Vue', value: 'vue' },
    { label: 'Svelte', value: 'svelte' },
    { label: 'Solid', value: 'solid' },
  ];

  readonly chartData = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Ventas',
        data: [120, 200, 150, 280, 220, 300],
        backgroundColor: '#10b981',
        borderColor: '#059669',
      },
      {
        label: 'Devoluciones',
        data: [40, 60, 30, 80, 50, 90],
        backgroundColor: '#f87171',
        borderColor: '#dc2626',
      },
    ],
  };

  readonly chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: true } },
  };

  readonly sidebarItems = [
    { id: 'home', label: 'Inicio', icon: 'home', route: '/' },
    { id: 'analytics', label: 'Analytics', icon: 'chart-column', route: '/chart' },
    { id: 'users', label: 'Usuarios', icon: 'users', route: '/table' },
    { id: 'settings', label: 'Ajustes', icon: 'settings', route: '/fieldset' },
  ];

  readonly railSections: any[] = [
    {
      key: 'main',
      label: 'Principal',
      items: [
        { id: 'home', label: 'Inicio', icon: 'home' },
        { id: 'analytics', label: 'Analytics', icon: 'chart-column' },
        { id: 'users', label: 'Usuarios', icon: 'users' },
      ],
    },
  ];

  readonly timelineEvents = [
    {
      id: '1',
      title: 'Cuenta creada',
      meta: { date: '12 Feb 2025', author: 'Sistema' },
      description: 'Tu cuenta fue creada con éxito.',
    },
    {
      id: '2',
      title: 'Verificación de email',
      meta: { date: '12 Feb 2025', author: 'Sistema' },
      description: 'Confirmamos tu dirección de correo.',
    },
    {
      id: '3',
      title: 'Primer proyecto',
      meta: { date: '15 Feb 2025', author: 'Tú' },
      description: 'Creaste el proyecto Shirkasoft UI.',
    },
  ];

  readonly wizardSteps = [
    {
      id: 'account',
      label: 'Cuenta',
      description: 'Datos básicos',
      valid: true,
    },
    {
      id: 'profile',
      label: 'Perfil',
      description: 'Información pública',
      valid: true,
    },
    {
      id: 'finish',
      label: 'Finalizar',
      description: 'Confirmar',
      valid: true,
    },
  ];
}