import { Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BreadcrumbComponent, BreadcrumbItem, BreadcrumbService } from '@shirkasoft/ui-components/breadcrumb';

import { ButtonComponent } from '@shirkasoft/ui-components/button';


import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { toSignal } from '@angular/core/rxjs-interop';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-breadcrumb',
  standalone: true,
  imports: [
    CommonModule,
    BreadcrumbComponent,
    ButtonComponent,
    ShowcaseExample,
    TranslocoModule,
  ],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">
          Breadcrumb
        </h1>
        <p class="text-sm _shk-text-surface-400 mt-1">
          {{ 'breadcrumb.desc' | transloco }}
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'breadcrumb.basic' | transloco" [snippets]="snippetsBasic" layout="inline">
          <shk-breadcrumb [items]="basicItems()" />
        </showcase-example>

        <showcase-example [title]="'breadcrumb.static' | transloco" [snippets]="snippetsStatic" layout="inline">
          <shk-breadcrumb ariaLabel="Breadcrumb 2" [items]="staticItems()" [useService]="false" />
        </showcase-example>

        <showcase-example [title]="'breadcrumb.separators' | transloco" [snippets]="snippetsSeparators">
          <div class="space-y-3">
            <div class="flex items-center gap-3">
              <span class="text-xs _shk-text-surface-400 w-16 shrink-0">chevron</span>
              <shk-breadcrumb ariaLabel="Breadcrumb 3" [items]="basicItems()" separator="chevron" />
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs _shk-text-surface-400 w-16 shrink-0">slash</span>
              <shk-breadcrumb ariaLabel="Breadcrumb 4" [items]="basicItems()" separator="slash" />
            </div>
            <div class="flex items-center gap-3">
              <span class="text-xs _shk-text-surface-400 w-16 shrink-0">arrow</span>
              <shk-breadcrumb ariaLabel="Breadcrumb 5" [items]="basicItems()" separator="arrow" />
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'breadcrumb.longRoutes' | transloco" [snippets]="snippetsLong" layout="inline">
          <shk-breadcrumb ariaLabel="Breadcrumb 6" [items]="longItems()" />
        </showcase-example>

        <showcase-example
          [title]="'breadcrumb.dynamic' | transloco"
          [snippets]="snippetsService"
        >
          <div class="space-y-3 w-full">
            <shk-breadcrumb ariaLabel="Breadcrumb 7" />
            <div class="flex flex-wrap gap-2">
              <shk-button
                [label]="'breadcrumb.home' | transloco"
                size="small"
                severity="secondary"
                (onClick)="setBreadcrumbs('home')"
              />
              <shk-button
                [label]="'breadcrumb.suppliers' | transloco"
                size="small"
                severity="secondary"
                (onClick)="setBreadcrumbs('suppliers')"
              />
              <shk-button
                [label]="'breadcrumb.detail' | transloco"
                size="small"
                severity="secondary"
                (onClick)="setBreadcrumbs('detail')"
              />
              <shk-button
                [label]="'breadcrumb.clear' | transloco"
                size="small"
                severity="secondary"
                (onClick)="clearBreadcrumbs()"
              />
            </div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class BreadcrumbPage {
  private readonly breadcrumbService = inject(BreadcrumbService);
  private transloco = inject(TranslocoService);
  private translations = toSignal(this.transloco.selectTranslation(), { initialValue: {} });

  private translateItems(items: BreadcrumbItem[]): BreadcrumbItem[] {
    return items.map((item) => ({
      ...item,
      label: this.transloco.translate(item.label),
    }));
  }

  protected basicItems = computed(() => {
    void this.translations();
    return this.translateItems([
      { label: 'breadcrumb.home', route: '/' },
      { label: 'breadcrumb.administration', route: '/admin' },
      { label: 'breadcrumb.suppliers' },
    ]);
  });

  protected staticItems = computed(() => {
    void this.translations();
    return this.translateItems([
      { label: 'breadcrumb.dashboard', route: '/dashboard' },
      { label: 'breadcrumb.settings', route: '/settings' },
      { label: 'breadcrumb.users', route: '/settings/users' },
      { label: 'breadcrumb.profile' },
    ]);
  });

  protected longItems = computed(() => {
    void this.translations();
    return this.translateItems([
      { label: 'breadcrumb.home', route: '/' },
      { label: 'breadcrumb.administration', route: '/admin' },
      { label: 'breadcrumb.contracting', route: '/admin/contracting' },
      { label: 'breadcrumb.offers', route: '/admin/contracting/offers' },
      { label: 'breadcrumb.offerGuide', route: '/admin/contracting/offers/guide' },
      { label: 'breadcrumb.seasonDetail' },
    ]);
  });

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" />`,
    },
    {
      file: 'app.component.ts',
      code: `items: BreadcrumbItem[] = [
  { label: 'Inicio', route: '/' },
  { label: 'Administración', route: '/admin' },
  { label: 'Proveedores' },
];`,
    },
  ];

  snippetsSeparators: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" separator="chevron" />
<shk-breadcrumb [items]="items" separator="slash" />
<shk-breadcrumb [items]="items" separator="arrow" />`,
    },
  ];

  snippetsStatic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" [useService]="false" />`,
    },
  ];

  snippetsService: ShowcaseSnippet[] = [
    {
      file: 'layout.component.html',
      code: `<shk-breadcrumb />`,
    },
    {
      file: 'feature.component.ts',
      code: `private breadcrumbService = inject(BreadcrumbService);

ngOnInit() {
  this.breadcrumbService.set([
    { label: 'Inicio', route: '/' },
    { label: 'Proveedores', route: '/admin/suppliers' },
    { label: this.supplierName },
  ]);
}`,
    },
  ];

  snippetsLong: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-breadcrumb [items]="items" />`,
    },
  ];

  setBreadcrumbs(kind: 'home' | 'suppliers' | 'detail'): void {
    if (kind === 'home') {
      this.breadcrumbService.set([{ label: this.t('breadcrumb.home'), route: '/' }]);
    } else if (kind === 'suppliers') {
      this.breadcrumbService.set([
        { label: this.t('breadcrumb.home'), route: '/' },
        { label: this.t('breadcrumb.administration'), route: '/admin' },
        { label: this.t('breadcrumb.suppliers'), route: '/admin/suppliers' },
      ]);
    } else {
      this.breadcrumbService.set([
        { label: this.t('breadcrumb.home'), route: '/' },
        { label: this.t('breadcrumb.administration'), route: '/admin' },
        { label: this.t('breadcrumb.suppliers'), route: '/admin/suppliers' },
        { label: this.t('breadcrumb.hotelPlayaAzul') },
      ]);
    }
  }

  private t(key: string): string {
    return this.transloco.translate(key);
  }

  clearBreadcrumbs(): void {
    this.breadcrumbService.clear();
  }
}
