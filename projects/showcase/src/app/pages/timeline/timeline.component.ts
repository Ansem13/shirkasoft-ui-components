import { Component, computed, inject, signal } from '@angular/core';
import { NotificationService } from '@shirkasoft/ui-components/notification';

import { TimelineComponent, TimelineItem, TimelineItemAction, TimelineSubItemAction, DEFAULT_SUPPLIER_TYPE_ICONS, DEFAULT_SUPPLIER_ICON_COLORS } from '@shirkasoft/ui-components/timeline';


import {
  LucideCalendar,
  LucideClock,
  LucidePencil,
  LucideTag,
  LucideTrash2,
} from '@shirkasoft/ui-components/icons';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-timeline',
  standalone: true,
  imports: [TimelineComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Timeline</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          {{ 'timeline.desc' | transloco }}
        </p>
      </div>

      <showcase-example [title]="'timeline.itinerary' | transloco" [snippets]="usageItinerary">
        <shk-timeline
          [items]="daysView()"
          alignment="alternate"
          [headerTitle]="'timeline.itineraryTitle' | transloco"
          [showAddItem]="true"
          [addItemLabel]="'timeline.addDay' | transloco"
          [addItemTooltip]="'timeline.addDayTooltip' | transloco"
          [showAddSubItem]="true"
          [addSubItemLabel]="'timeline.addActivity' | transloco"
          [addSubItemTooltip]="'timeline.addActivityTooltip' | transloco"
          [showSubItemCount]="true"
          [subItemCountLabel]="'timeline.activities' | transloco"
          [iconMap]="supplierIcons"
          [iconColors]="supplierColors"
          [itemActions]="itemActions()"
          [subItemActions]="subItemActions()"
          (addItem)="addDay()"
        />
      </showcase-example>

      <showcase-example [title]="'timeline.split' | transloco" [snippets]="usageSplit">
        <shk-timeline
          [items]="daysView()"
          alignment="split"
          [headerTitle]="'timeline.itineraryTitle' | transloco"
          [showAddItem]="true"
          [addItemLabel]="'timeline.addDay' | transloco"
          [addItemTooltip]="'timeline.addDayTooltip' | transloco"
          [showAddSubItem]="true"
          [addSubItemLabel]="'timeline.addActivity' | transloco"
          [addSubItemTooltip]="'timeline.addActivityTooltip' | transloco"
          [showSubItemCount]="true"
          [subItemCountLabel]="'timeline.activities' | transloco"
          [iconMap]="supplierIcons"
          [iconColors]="supplierColors"
          [itemActions]="itemActions()"
          [subItemActions]="subItemActions()"
          (addItem)="addDay()"
        />
      </showcase-example>

      <showcase-example [title]="'timeline.leftAlign' | transloco" [snippets]="usageLeft">
        <shk-timeline
          [items]="leftItemsView()"
          alignment="left"
          markerSize="sm"
          [showLine]="true"
          [showHeader]="false"
          [emptyMessage]="'timeline.emptyMilestones' | transloco"
          [noSubItemsMessage]="'timeline.noSubItems' | transloco"
        />
      </showcase-example>

      <showcase-example [title]="'timeline.emptyState' | transloco" [snippets]="usageEmpty">
        <shk-timeline
          [items]="[]"
          alignment="left"
          [emptyMessage]="'timeline.noItems' | transloco"
          emptyIcon="calendar-days"
        />
      </showcase-example>
    </div>
  `,
})
export class TimelinePage {
  private notificationSrv = inject(NotificationService);
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  supplierIcons = DEFAULT_SUPPLIER_TYPE_ICONS;
  supplierColors = DEFAULT_SUPPLIER_ICON_COLORS;

  private rawDays = signal<TimelineItem[]>([
    {
      id: 1,
      badge: 'Día 1',
      badgeIcon: LucideCalendar,
      title: 'timeline.arrivalMadrid',
      description: 'timeline.arrivalMadridDesc',
      subItems: [
        {
          id: 11,
          type: 'transfer',
          title: 'timeline.airportTransfer',
          subtitle: 'AeroBus S.A.',
          meta: [
            { icon: LucideClock, value: '09:00 - 09:40' },
            { icon: LucideTag, label: 'timeline.pax', value: '2' },
          ],
          price: '$35.00',
        },
        {
          id: 12,
          type: 'accommodation',
          title: 'timeline.hotelCentral',
          subtitle: 'Palace Hotels',
          meta: [
            { icon: LucideClock, value: 'timeline.checkin' },
            { icon: LucideTag, label: 'timeline.nights', value: '3' },
          ],
          price: '$120.00',
        },
      ],
    },
    {
      id: 2,
      badge: 'Día 2',
      badgeIcon: LucideCalendar,
      title: 'timeline.cityTour',
      description: 'timeline.cityTourDesc',
      subItems: [
        {
          id: 21,
          type: 'visit',
          title: 'timeline.historicTour',
          subtitle: 'Madrid Walks',
          meta: [{ icon: LucideClock, value: '10:00 - 13:00' }],
          price: '$25.00',
        },
        {
          id: 22,
          type: 'restaurant',
          title: 'timeline.typicalLunch',
          subtitle: 'Casa Lucio',
          optional: true,
          optionalLabel: 'timeline.optional',
          meta: [{ icon: LucideClock, value: '14:00' }],
          price: '$18.00',
        },
      ],
    },
    {
      id: 3,
      badge: 'Día 3',
      badgeIcon: LucideCalendar,
      title: 'timeline.toledoTrip',
      description: 'timeline.toledoTripDesc',
      subItems: [
        {
          id: 31,
          type: 'excursion',
          title: 'timeline.toledoExcursion',
          subtitle: 'Viajes Toledo',
          meta: [{ icon: LucideClock, value: '08:00 - 19:00' }],
          price: '$60.00',
        },
        {
          id: 32,
          type: 'guide',
          title: 'timeline.localGuide',
          subtitle: 'Guías de Castilla',
          meta: [{ icon: LucideTag, label: 'timeline.pax', value: '2' }],
          price: '$40.00',
        },
        {
          id: 33,
          type: 'air_tickets',
          title: 'timeline.returnFlight',
          subtitle: 'Iberia',
          meta: [{ icon: LucideClock, value: '20:30' }],
          price: '$150.00',
        },
      ],
    },
  ]);

  private rawLeftItems: TimelineItem[] = [
    {
      id: 1,
      title: 'Fase 1',
      description: 'timeline.phase1Desc',
    },
    {
      id: 2,
      title: 'Fase 2',
      description: 'timeline.phase2Desc',
    },
    {
      id: 3,
      title: 'Fase 3',
      description: 'timeline.phase3Desc',
    },
  ];

  protected daysView = computed(() => {
    void this.translations();
    return this.rawDays().map((item) => this.translateItem(item));
  });

  protected leftItemsView = computed(() => {
    void this.translations();
    return this.rawLeftItems.map((item) => this.translateItem(item));
  });

  protected itemActions = computed<TimelineItemAction[]>(() => {
    void this.translations();
    return [
      {
        label: this.transloco.translate('timeline.editDay'),
        icon: LucidePencil,
        onClick: (day) =>
          this.notify(
            this.transloco.translate('timeline.editDayNotify', { title: day.title }),
          ),
      },
      {
        label: this.transloco.translate('timeline.deleteDay'),
        icon: LucideTrash2,
        onClick: (day) => this.rawDays.update((list) => list.filter((d) => d.id !== day.id)),
      },
    ];
  });

  protected subItemActions = computed<TimelineSubItemAction[]>(() => {
    void this.translations();
    return [
      {
        label: this.transloco.translate('timeline.editActivity'),
        icon: LucidePencil,
        onClick: (_day, act) =>
          this.notify(
            this.transloco.translate('timeline.editActivityNotify', { title: act.title }),
          ),
      },
      {
        label: this.transloco.translate('timeline.deleteActivity'),
        icon: LucideTrash2,
        onClick: (day, act) => this.removeActivity(day, act),
      },
    ];
  });

  private tr(value: string | undefined): string | undefined {
    if (value == null) return value;
    return this.trText(value);
  }

  private trText(value: string): string {
    const day = value.match(/^Día\s+(\d+)$/);
    if (day) return this.transloco.translate('timeline.day', { n: day[1] });
    const phase = value.match(/^Fase\s+(\d+)$/);
    if (phase) return this.transloco.translate('timeline.phase', { n: phase[1] });
    if (value.startsWith('timeline.')) return this.transloco.translate(value);
    return value;
  }

  private translateItem(item: TimelineItem): TimelineItem {
    return {
      ...item,
      badge: typeof item.badge === 'number' ? item.badge : this.tr(item.badge),
      title: this.tr(item.title),
      description: this.tr(item.description),
      subItems: item.subItems?.map((s) => ({
        ...s,
        title: this.trText(s.title),
        subtitle: this.tr(s.subtitle),
        optionalLabel: this.tr(s.optionalLabel),
        meta: s.meta?.map((m) => ({ ...m, label: this.tr(m.label), value: this.trText(m.value) })),
      })),
    };
  }

  usageItinerary: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-timeline
  [items]="days()"
  alignment="alternate"
  headerTitle="Itinerario"
  [showAddItem]="true"
  addItemLabel="Añadir día"
  addItemTooltip="Añadir un día al itinerario"
  [showAddSubItem]="true"
  addSubItemLabel="Añadir actividad"
  addSubItemTooltip="Añadir una actividad"
  [showSubItemCount]="true"
  subItemCountLabel="actividades"
  [iconMap]="supplierIcons"
  [iconColors]="supplierColors"
  [itemActions]="itemActions"
  [subItemActions]="subItemActions"
  (addItem)="addDay()"
/>`,
    },
    {
      file: 'app.component.ts',
      code: `import { TimelineComponent, TimelineItem, TimelineItemAction, TimelineSubItemAction, DEFAULT_SUPPLIER_TYPE_ICONS, DEFAULT_SUPPLIER_ICON_COLORS } from '@shirkasoft/ui-components/timeline';



days = signal<TimelineItem[]>([ /* ... */ ]);

supplierIcons = DEFAULT_SUPPLIER_TYPE_ICONS;
supplierColors = DEFAULT_SUPPLIER_ICON_COLORS;

itemActions: TimelineItemAction[] = [
  { label: 'Editar día', icon: LucidePencil, onClick: (day) => this.editDay(day) },
  { label: 'Eliminar día', icon: LucideTrash2, onClick: (day) => this.removeDay(day) },
];

subItemActions: TimelineSubItemAction[] = [
  { label: 'Editar actividad', icon: LucidePencil, onClick: (day, act) => this.editActivity(day, act) },
  { label: 'Eliminar actividad', icon: LucideTrash2, onClick: (day, act) => this.removeActivity(day, act) },
];`,
    },
    {
      file: 'timeline-item.ts',
      code: `interface TimelineItem {
  id: string | number;
  markerText?: string | number;
  title?: string;
  subtitle?: string;
  description?: string;
  badge?: string | number;   // ej. 'Día 1'
  badgeIcon?: string;        // nombre de icono lucide
  color?: string;            // clases CSS del marcador
  subItems?: TimelineSubItem[];
}

interface TimelineSubItem {
  id: string | number;
  title: string;
  subtitle?: string;         // ej. nombre del proveedor
  type?: string;             // busca icono/color en iconMap/iconColors
  icon?: string;             // override del icono
  color?: string;            // color de fondo del icono
  colorText?: string;        // color del icono
  optional?: boolean;
  meta?: { icon: string; label?: string; value: string }[];
  price?: string | number;
}`,
    },
  ];

  usageSplit: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-timeline
  [items]="days()"
  alignment="split"
  headerTitle="Itinerario"
  [showAddItem]="true"
  addItemLabel="Añadir día"
  addItemTooltip="Añadir un día al itinerario"
  [showAddSubItem]="true"
  addSubItemLabel="Añadir actividad"
  addSubItemTooltip="Añadir una actividad"
  [showSubItemCount]="true"
  subItemCountLabel="actividades"
  [iconMap]="supplierIcons"
  [iconColors]="supplierColors"
  [itemActions]="itemActions"
  [subItemActions]="subItemActions"
  (addItem)="addDay()"
/>`,
    },
    {
      file: 'app.component.ts',
      code: `days = signal<TimelineItem[]>([ /* ... */ ]);
// alignment="split" pone los días a la izquierda
// y las actividades a la derecha, sin alternar.`,
    },
  ];

  usageLeft: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-timeline
  [items]="leftItems"
  alignment="left"
  markerSize="sm"
  [showLine]="true"
  [showHeader]="false"
  emptyMessage="Sin hitos"
  noSubItemsMessage="Sin sub-elementos"
/>`,
    },
  ];

  usageEmpty: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-timeline
  [items]="[]"
  alignment="left"
  emptyMessage="No hay elementos para este recurso"
  emptyIcon="calendar-days"
/>`,
    },
  ];

  addDay() {
    const next = this.rawDays().length + 1;
    const day: TimelineItem = {
      id: Date.now(),
      badge: `Día ${next}`,
      badgeIcon: LucideCalendar,
      title: this.transloco.translate('timeline.newDay', { n: next }),
      description: this.transloco.translate('timeline.newDayDesc'),
      subItems: [],
    };
    this.rawDays.update((list) => [...list, day]);
    this.notify(this.transloco.translate('timeline.dayAdded', { n: next }));
  }

  private removeActivity(day: TimelineItem, act: any) {
    this.rawDays.update((list) =>
      list.map((d) =>
        d.id === day.id
          ? { ...d, subItems: (d.subItems || []).filter((s) => s.id !== act.id) }
          : d,
      ),
    );
    this.notify(this.transloco.translate('timeline.activityDeleted', { title: act.title }));
  }

  private notify(message: string) {
    this.notificationSrv.addNotification(message, 'success');
  }
}
