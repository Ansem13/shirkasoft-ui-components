import { Component, inject, signal } from '@angular/core';
import {
  TimelineComponent,
  TimelineItem,
  TimelineItemAction,
  TimelineSubItemAction,
  DEFAULT_SUPPLIER_TYPE_ICONS,
  DEFAULT_SUPPLIER_ICON_COLORS,
  NotificationService,
} from '@shirkasoft/ui-components';
import {
  LucideCalendar,
  LucideClock,
  LucidePencil,
  LucideTag,
  LucideTrash2,
} from '@lucide/angular';
import { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';

@Component({
  selector: 'showcase-timeline',
  standalone: true,
  imports: [TimelineComponent, ShowcaseExample],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Timeline</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Línea de tiempo vertical genérica con ítems, sub-ítems, acciones y plantillas personalizables.
        </p>
      </div>

      <showcase-example title="Itinerario (alineación alternada)" [snippets]="usageItinerary">
        <shk-timeline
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
        />
      </showcase-example>

      <showcase-example title="Alineación izquierda" [snippets]="usageLeft">
        <shk-timeline
          [items]="leftItems"
          alignment="left"
          markerSize="sm"
          [showLine]="true"
          [showHeader]="false"
          emptyMessage="Sin hitos"
          noSubItemsMessage="Sin sub-elementos"
        />
      </showcase-example>

      <showcase-example title="Estado vacío" [snippets]="usageEmpty">
        <shk-timeline
          [items]="[]"
          alignment="left"
          emptyMessage="No hay elementos para este recurso"
          emptyIcon="calendar-days"
        />
      </showcase-example>
    </div>
  `,
})
export class TimelinePage {
  private notificationSrv = inject(NotificationService);

  supplierIcons = DEFAULT_SUPPLIER_TYPE_ICONS;
  supplierColors = DEFAULT_SUPPLIER_ICON_COLORS;

  days = signal<TimelineItem[]>([
    {
      id: 1,
      badge: 'Día 1',
      badgeIcon: LucideCalendar,
      title: 'Llegada a Madrid',
      description: 'Llegada al aeropuerto y traslado al hotel en el centro de la ciudad.',
      subItems: [
        {
          id: 11,
          type: 'transfer',
          title: 'Traslado aeropuerto',
          subtitle: 'AeroBus S.A.',
          meta: [
            { icon: LucideClock, value: '09:00 - 09:40' },
            { icon: LucideTag, label: 'Pax', value: '2' },
          ],
          price: '$35.00',
        },
        {
          id: 12,
          type: 'accommodation',
          title: 'Hotel Central Palace',
          subtitle: 'Palace Hotels',
          meta: [
            { icon: LucideClock, value: 'Check-in 14:00' },
            { icon: LucideTag, label: 'Noches', value: '3' },
          ],
          price: '$120.00',
        },
      ],
    },
    {
      id: 2,
      badge: 'Día 2',
      badgeIcon: LucideCalendar,
      title: 'Visita guiada por el centro',
      description: 'Recorrido a pie por los principales monumentos con guía local.',
      subItems: [
        {
          id: 21,
          type: 'visit',
          title: 'Tour centro histórico',
          subtitle: 'Madrid Walks',
          meta: [{ icon: LucideClock, value: '10:00 - 13:00' }],
          price: '$25.00',
        },
        {
          id: 22,
          type: 'restaurant',
          title: 'Almuerzo típico',
          subtitle: 'Casa Lucio',
          optional: true,
          optionalLabel: 'Opcional',
          meta: [{ icon: LucideClock, value: '14:00' }],
          price: '$18.00',
        },
      ],
    },
    {
      id: 3,
      badge: 'Día 3',
      badgeIcon: LucideCalendar,
      title: 'Excursión a Toledo',
      description: 'Excursión de día completo con guía y transporte incluido.',
      subItems: [
        {
          id: 31,
          type: 'excursion',
          title: 'Excursión Toledo',
          subtitle: 'Viajes Toledo',
          meta: [{ icon: LucideClock, value: '08:00 - 19:00' }],
          price: '$60.00',
        },
        {
          id: 32,
          type: 'guide',
          title: 'Guía local',
          subtitle: 'Guías de Castilla',
          meta: [{ icon: LucideTag, label: 'Pax', value: '2' }],
          price: '$40.00',
        },
        {
          id: 33,
          type: 'air_tickets',
          title: 'Vuelo de regreso',
          subtitle: 'Iberia',
          meta: [{ icon: LucideClock, value: '20:30' }],
          price: '$150.00',
        },
      ],
    },
  ]);

  leftItems: TimelineItem[] = [
    {
      id: 1,
      title: 'Fase 1',
      description: 'Levantamiento de requerimientos con el cliente.',
    },
    {
      id: 2,
      title: 'Fase 2',
      description: 'Diseño de la solución y prototipado.',
    },
    {
      id: 3,
      title: 'Fase 3',
      description: 'Implementación y pruebas de aceptación.',
    },
  ];

  itemActions: TimelineItemAction[] = [
    {
      label: 'Editar día',
      icon: LucidePencil,
      onClick: (day) => this.notify(`Editar día: ${day.title}`),
    },
    {
      label: 'Eliminar día',
      icon: LucideTrash2,
      onClick: (day) => this.days.update((list) => list.filter((d) => d.id !== day.id)),
    },
  ];

  subItemActions: TimelineSubItemAction[] = [
    {
      label: 'Editar actividad',
      icon: LucidePencil,
      onClick: (_day, act) => this.notify(`Editar actividad: ${act.title}`),
    },
    {
      label: 'Eliminar actividad',
      icon: LucideTrash2,
      onClick: (day, act) => this.removeActivity(day, act),
    },
  ];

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
      code: `import { TimelineComponent, TimelineItem, TimelineItemAction, TimelineSubItemAction,
  DEFAULT_SUPPLIER_TYPE_ICONS, DEFAULT_SUPPLIER_ICON_COLORS } from '@shirkasoft/ui-components';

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
    const next = this.days().length + 1;
    const day: TimelineItem = {
      id: Date.now(),
      badge: `Día ${next}`,
      badgeIcon: LucideCalendar,
      title: `Nuevo día ${next}`,
      description: 'Descripción del nuevo día.',
      subItems: [],
    };
    this.days.update((list) => [...list, day]);
    this.notify(`Día ${next} añadido`);
  }

  private removeActivity(day: TimelineItem, act: any) {
    this.days.update((list) =>
      list.map((d) =>
        d.id === day.id
          ? { ...d, subItems: (d.subItems || []).filter((s) => s.id !== act.id) }
          : d,
      ),
    );
    this.notify(`Actividad eliminada: ${act.title}`);
  }

  private notify(message: string) {
    this.notificationSrv.addNotification(message, 'success');
  }
}
