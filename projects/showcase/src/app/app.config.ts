import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideTransloco } from '@jsverse/transloco';
import { TranslocoHttpLoader } from './transloco-loader';

import { LayoutComponent } from './layout/layout.component';
import { HomePage } from './pages/home/home.component';
import { TextFieldPage } from './pages/text-field/text-field.component';
import { TogglePage } from './pages/toggle/toggle.component';
import { SelectPage } from './pages/select/select.component';
import { TablePage } from './pages/table/table.component';
import { ModalPage } from './pages/modal/modal.component';
import { NotificationPage } from './pages/notification/notification.component';
import { ConfirmDialogPage } from './pages/confirm-dialog/confirm-dialog.component';
import { DatePickerPage } from './pages/date-picker/date-picker.component';
import { PriceInputPage } from './pages/price-input/price-input.component';
import { FileUploadPage } from './pages/file-upload/file-upload.component';
import { ChartPage } from './pages/chart/chart.component';
import { TooltipPage } from './pages/tooltip/tooltip.component';
import { SidebarPage } from './pages/sidebar/sidebar.component';
import { RailSidebarPage } from './pages/rail-sidebar/rail-sidebar.component';
import { TimelinePage } from './pages/timeline/timeline.component';
import { FieldsetPage } from './pages/fieldset/fieldset.component';
import { WizardPage } from './pages/wizard/wizard.component';
import { SkeletonPage } from './pages/skeleton/skeleton.component';
import { TagPage } from './pages/tag/tag.component';
import { ButtonPage } from './pages/button/button.component';
import { KnobPage } from './pages/knob/knob.component';
import { TabsPage } from './pages/tabs/tabs.component';
import { LoadingPage } from './pages/loading/loading.component';
import { BreadcrumbPage } from './pages/breadcrumb/breadcrumb.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomePage },
      { path: 'text-field', component: TextFieldPage },
      { path: 'toggle', component: TogglePage },
      { path: 'select', component: SelectPage },
      { path: 'table', component: TablePage },
      { path: 'modal', component: ModalPage },
      { path: 'notification', component: NotificationPage },
      { path: 'confirm-dialog', component: ConfirmDialogPage },
      { path: 'date-picker', component: DatePickerPage },
      { path: 'price-input', component: PriceInputPage },
      { path: 'file-upload', component: FileUploadPage },
      { path: 'chart', component: ChartPage },
      { path: 'tooltip', component: TooltipPage },
      { path: 'sidebar', component: SidebarPage },
      { path: 'rail-sidebar', component: RailSidebarPage },
      { path: 'timeline', component: TimelinePage },
      { path: 'fieldset', component: FieldsetPage },
      { path: 'wizard', component: WizardPage },
      { path: 'skeleton', component: SkeletonPage },
      { path: 'tag', component: TagPage },
      { path: 'button', component: ButtonPage },
      { path: 'knob', component: KnobPage },
      { path: 'tabs', component: TabsPage },
      { path: 'loading', component: LoadingPage },
      { path: 'breadcrumb', component: BreadcrumbPage },
    ],
  },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideTransloco({
      config: {
        availableLangs: ['es', 'en'],
        defaultLang: 'es',
        fallbackLang: 'es',
        reRenderOnLangChange: true,
        prodMode: false,
        missingHandler: {
          logMissingKey: true,
          allowEmpty: false,
          useFallbackTranslation: true,
        },
      },
      loader: TranslocoHttpLoader,
    }),
  ],
};
