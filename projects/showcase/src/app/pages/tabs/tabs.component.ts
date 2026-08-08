import { Component, signal } from '@angular/core';
import {
  TabsComponent,
  TablistComponent,
  TabComponent,
  TabpanelsComponent,
  TabPanelComponent,
  TagComponent,
} from '@shirkasoft/ui-components';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-tabs',
  standalone: true,
  imports: [
    TabsComponent,
    TablistComponent,
    TabComponent,
    TabpanelsComponent,
    TabPanelComponent,
    TagComponent,
    ShowcaseExample,
  ],
  template: `
    <div class="max-w-4xl mx-auto space-y-6">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">
          Tabs
        </h2>
        <p class="text-sm _shk-text-surface-400 mt-1">
          Tabs con contenido proyectado y binding del valor activo.
        </p>
      </div>

      <showcase-example title="Tabs básicas" [snippets]="snippetsBasic">
        <shk-tabs [value]="activeTab()" (valueChange)="onTabChange($event)">
          <shk-tablist>
            <shk-tab [value]="0">General</shk-tab>
            <shk-tab [value]="1">Configuración</shk-tab>
            <shk-tab [value]="2">Avanzado</shk-tab>
          </shk-tablist>
          <shk-tabpanels>
            <shk-tabpanel [value]="0">
              <p class="text-sm _shk-text-surface-600">Contenido de la pestaña General.</p>
            </shk-tabpanel>
            <shk-tabpanel [value]="1">
              <p class="text-sm _shk-text-surface-600">Contenido de la pestaña Configuración.</p>
            </shk-tabpanel>
            <shk-tabpanel [value]="2">
              <p class="text-sm _shk-text-surface-600">Contenido de la pestaña Avanzado.</p>
            </shk-tabpanel>
          </shk-tabpanels>
        </shk-tabs>
      </showcase-example>

      <showcase-example title="Con iconos, badges y tab deshabilitada" [snippets]="snippetsRich">
        <shk-tabs [value]="richTab()" (valueChange)="richTab.set($event)">
          <shk-tablist>
            <shk-tab [value]="0">
              <shk-tag
                value="Nuevo"
                severity="success"
                [rounded]="true"
                styleClass="text-[10px] px-1.5"
              />
              Resumen
            </shk-tab>
            <shk-tab [value]="1">Detalle</shk-tab>
            <shk-tab [value]="2" [disabled]="true">Bloqueado</shk-tab>
          </shk-tablist>
          <shk-tabpanels>
            <shk-tabpanel [value]="0">Panel del resumen.</shk-tabpanel>
            <shk-tabpanel [value]="1">Panel del detalle.</shk-tabpanel>
          </shk-tabpanels>
        </shk-tabs>
      </showcase-example>

      <showcase-example title="Scrollable" [snippets]="snippetsScrollable">
        <shk-tabs [value]="scrollTab()" (valueChange)="scrollTab.set($event)" [scrollable]="true">
          <shk-tablist [scrollable]="true">
            @for (i of scrollTabs; track i) {
              <shk-tab [value]="i">Pestaña {{ i }}</shk-tab>
            }
          </shk-tablist>
          <shk-tabpanels>
            @for (i of scrollTabs; track i) {
              <shk-tabpanel [value]="i">Contenido de la pestaña {{ i }}.</shk-tabpanel>
            }
          </shk-tabpanels>
        </shk-tabs>
      </showcase-example>
    </div>
  `,
})
export class TabsPage {
  activeTab = signal(0);
  richTab = signal(0);
  scrollTab = signal(0);
  scrollTabs = Array.from({ length: 12 }, (_, i) => i);

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tabs [value]="activeTab()" (valueChange)="onTabChange($event)">
  <shk-tablist>
    <shk-tab [value]="0">General</shk-tab>
    <shk-tab [value]="1">Configuración</shk-tab>
    <shk-tab [value]="2">Avanzado</shk-tab>
  </shk-tablist>
  <shk-tabpanels>
    <shk-tabpanel [value]="0">Contenido General</shk-tabpanel>
    <shk-tabpanel [value]="1">Contenido Configuración</shk-tabpanel>
    <shk-tabpanel [value]="2">Contenido Avanzado</shk-tabpanel>
  </shk-tabpanels>
</shk-tabs>`,
    },
  ];

  snippetsRich: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tabs [value]="activeTab()" (valueChange)="activeTab.set($event)">
  <shk-tablist>
    <shk-tab [value]="0">
      <shk-tag value="Nuevo" severity="success" [rounded]="true" /> Resumen
    </shk-tab>
    <shk-tab [value]="1">Detalle</shk-tab>
    <shk-tab [value]="2" [disabled]="true">Bloqueado</shk-tab>
  </shk-tablist>
  <shk-tabpanels>
    <shk-tabpanel [value]="0">Panel del resumen.</shk-tabpanel>
    <shk-tabpanel [value]="1">Panel del detalle.</shk-tabpanel>
  </shk-tabpanels>
</shk-tabs>`,
    },
  ];

  snippetsScrollable: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tabs [value]="scrollTab()" (valueChange)="scrollTab.set($event)" [scrollable]="true">
  <shk-tablist [scrollable]="true">
    @for (i of scrollTabs; track i) {
      <shk-tab [value]="i">Pestaña {{ i }}</shk-tab>
    }
  </shk-tablist>
  <shk-tabpanels>
    @for (i of scrollTabs; track i) {
      <shk-tabpanel [value]="i">Contenido de la pestaña {{ i }}.</shk-tabpanel>
    }
  </shk-tabpanels>
</shk-tabs>`,
    },
  ];

  onTabChange(value: unknown) {
    this.activeTab.set(Number(value));
  }
}
