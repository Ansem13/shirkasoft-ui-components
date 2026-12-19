import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter, Routes, withErrorBoundaries, withViewTransitions } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideTransloco } from '@jsverse/transloco';
import { provideShk, withPersistence, withTheme } from '@shirkasoft/ui-components/config';
import { TranslocoHttpLoader } from './transloco-loader';
import { ShowcaseErrorComponent } from './shared/showcase-error/showcase-error.component';

import { LayoutComponent } from './layout/layout.component';
import { HomePage } from './pages/home/home.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomePage },
      { path: 'config', loadComponent: () => import('./pages/config/config.component').then((m) => m.ConfigPage) },
      { path: 'text-field', loadComponent: () => import('./pages/text-field/text-field.component').then((m) => m.TextFieldPage) },
      { path: 'toggle', loadComponent: () => import('./pages/toggle/toggle.component').then((m) => m.TogglePage) },
      { path: 'select', loadComponent: () => import('./pages/select/select.component').then((m) => m.SelectPage) },
      { path: 'table', loadComponent: () => import('./pages/table/table.component').then((m) => m.TablePage) },
      { path: 'modal', loadComponent: () => import('./pages/modal/modal.component').then((m) => m.ModalPage) },
      { path: 'notification', loadComponent: () => import('./pages/notification/notification.component').then((m) => m.NotificationPage) },
      { path: 'confirm-dialog', loadComponent: () => import('./pages/confirm-dialog/confirm-dialog.component').then((m) => m.ConfirmDialogPage) },
      { path: 'date-picker', loadComponent: () => import('./pages/date-picker/date-picker.component').then((m) => m.DatePickerPage) },
      { path: 'price-input', loadComponent: () => import('./pages/price-input/price-input.component').then((m) => m.PriceInputPage) },
      { path: 'file-upload', loadComponent: () => import('./pages/file-upload/file-upload.component').then((m) => m.FileUploadPage) },
      { path: 'chart', loadComponent: () => import('./pages/chart/chart.component').then((m) => m.ChartPage) },
      { path: 'tooltip', loadComponent: () => import('./pages/tooltip/tooltip.component').then((m) => m.TooltipPage) },
      { path: 'sidebar', loadComponent: () => import('./pages/sidebar/sidebar.component').then((m) => m.SidebarPage) },
      { path: 'rail-sidebar', loadComponent: () => import('./pages/rail-sidebar/rail-sidebar.component').then((m) => m.RailSidebarPage) },
      { path: 'timeline', loadComponent: () => import('./pages/timeline/timeline.component').then((m) => m.TimelinePage) },
      { path: 'fieldset', loadComponent: () => import('./pages/fieldset/fieldset.component').then((m) => m.FieldsetPage) },
      { path: 'wizard', loadComponent: () => import('./pages/wizard/wizard.component').then((m) => m.WizardPage) },
      { path: 'skeleton', loadComponent: () => import('./pages/skeleton/skeleton.component').then((m) => m.SkeletonPage) },
      { path: 'tag', loadComponent: () => import('./pages/tag/tag.component').then((m) => m.TagPage) },
      { path: 'button', loadComponent: () => import('./pages/button/button.component').then((m) => m.ButtonPage) },
      { path: 'knob', loadComponent: () => import('./pages/knob/knob.component').then((m) => m.KnobPage) },
      { path: 'tabs', loadComponent: () => import('./pages/tabs/tabs.component').then((m) => m.TabsPage) },
      { path: 'loading', loadComponent: () => import('./pages/loading/loading.component').then((m) => m.LoadingPage) },
      { path: 'breadcrumb', loadComponent: () => import('./pages/breadcrumb/breadcrumb.component').then((m) => m.BreadcrumbPage) },
      { path: 'autocomplete', loadComponent: () => import('./pages/autocomplete/autocomplete.component').then((m) => m.AutocompletePage) },
      { path: 'segmented', loadComponent: () => import('./pages/segmented/segmented.component').then((m) => m.SegmentedPage) },
      { path: 'checkbox-group', loadComponent: () => import('./pages/checkbox-group/checkbox-group.component').then((m) => m.CheckboxGroupPage) },
      { path: 'radio-cards', loadComponent: () => import('./pages/radio-cards/radio-cards.component').then((m) => m.RadioCardsPage) },
      { path: 'menu', loadComponent: () => import('./pages/menu/menu.component').then((m) => m.MenuPage) },
      { path: 'date-range-picker', loadComponent: () => import('./pages/date-range-picker/date-range-picker.component').then((m) => m.DateRangePickerPage) },
      { path: 'avatar', loadComponent: () => import('./pages/avatar/avatar.component').then((m) => m.AvatarPage) },
      { path: 'badge', loadComponent: () => import('./pages/badge/badge.component').then((m) => m.BadgePage) },
      { path: 'card', loadComponent: () => import('./pages/card/card.component').then((m) => m.CardPage) },
      { path: 'alert', loadComponent: () => import('./pages/alert/alert.component').then((m) => m.AlertPage) },
      { path: 'stat-card', loadComponent: () => import('./pages/stat-card/stat-card.component').then((m) => m.StatCardPage) },
      { path: 'drawer', loadComponent: () => import('./pages/drawer/drawer.component').then((m) => m.DrawerPage) },
      { path: 'popover', loadComponent: () => import('./pages/popover/popover.component').then((m) => m.PopoverPage) },
      { path: 'accordion', loadComponent: () => import('./pages/accordion/accordion.component').then((m) => m.AccordionPage) },
      { path: 'tree', loadComponent: () => import('./pages/tree/tree.component').then((m) => m.TreePage) },
      { path: 'phone-input', loadComponent: () => import('./pages/phone-input/phone-input.component').then((m) => m.PhoneInputPage) },
      { path: 'otp-input', loadComponent: () => import('./pages/otp-input/otp-input.component').then((m) => m.OtpInputPage) },
      { path: 'tags-input', loadComponent: () => import('./pages/tags-input/tags-input.component').then((m) => m.TagsInputPage) },
      { path: 'command-palette', loadComponent: () => import('./pages/command-palette/command-palette.component').then((m) => m.CommandPalettePage) },
    ],
  },
];

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(
      routes,
      withViewTransitions(),
      withErrorBoundaries({ defaultErrorComponent: ShowcaseErrorComponent }),
    ),
    provideHttpClient(),
    provideShk(
      withTheme({
        defaultTheme: 'default',
        defaultScheme: 'system',
        // Custom theme generated from one color (shown in the Settings page).
        themes: { indigo: { primary: '#4f46e5', label: 'Índigo' } },
      }),
      withPersistence({ storageKey: 'shk-showcase-config' }),
    ),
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
