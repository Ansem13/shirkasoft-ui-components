import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, Routes } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideTransloco } from '@jsverse/transloco';
import { TranslocoHttpLoader } from './transloco-loader';

import { LayoutComponent } from './layout/layout.component';
import { HomePage } from './pages/home/home.component';
import { ThemesPage } from './pages/themes/themes.component';
import { IconsPage } from './pages/icons/icons.component';
import { TemplatesPage } from './pages/templates/templates.component';
import { ChangelogPage } from './pages/changelog/changelog.component';
import { DashboardPage } from './pages/dashboard/dashboard.component';
import { ComponentPage } from './pages/component/component-page.component';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: HomePage, title: 'Shirkasoft UI Playground' },
      { path: 'themes', component: ThemesPage, title: 'Themes · Shirkasoft UI' },
      { path: 'icons', component: IconsPage, title: 'Icons · Shirkasoft UI' },
      { path: 'templates', component: TemplatesPage, title: 'Templates · Shirkasoft UI' },
      { path: 'changelog', component: ChangelogPage, title: 'Changelog · Shirkasoft UI' },
      { path: 'dashboard', component: DashboardPage, title: 'Dashboard · Shirkasoft UI' },
      {
        path: 'text-field',
        component: ComponentPage,
        title: 'Text Field · Shirkasoft UI',
      },
      { path: 'toggle', component: ComponentPage, title: 'Toggle · Shirkasoft UI' },
      { path: 'select', component: ComponentPage, title: 'Select · Shirkasoft UI' },
      { path: 'table', component: ComponentPage, title: 'Table · Shirkasoft UI' },
      { path: 'modal', component: ComponentPage, title: 'Modal · Shirkasoft UI' },
      { path: 'notification', component: ComponentPage, title: 'Notification · Shirkasoft UI' },
      {
        path: 'confirm-dialog',
        component: ComponentPage,
        title: 'Confirm Dialog · Shirkasoft UI',
      },
      {
        path: 'date-picker',
        component: ComponentPage,
        title: 'Date Picker · Shirkasoft UI',
      },
      {
        path: 'price-input',
        component: ComponentPage,
        title: 'Price Input · Shirkasoft UI',
      },
      {
        path: 'file-upload',
        component: ComponentPage,
        title: 'File Upload · Shirkasoft UI',
      },
      { path: 'chart', component: ComponentPage, title: 'Chart · Shirkasoft UI' },
      { path: 'tooltip', component: ComponentPage, title: 'Tooltip · Shirkasoft UI' },
      { path: 'sidebar', component: ComponentPage, title: 'Sidebar · Shirkasoft UI' },
      {
        path: 'rail-sidebar',
        component: ComponentPage,
        title: 'Rail Sidebar · Shirkasoft UI',
      },
      { path: 'timeline', component: ComponentPage, title: 'Timeline · Shirkasoft UI' },
      { path: 'fieldset', component: ComponentPage, title: 'Fieldset · Shirkasoft UI' },
      { path: 'wizard', component: ComponentPage, title: 'Wizard · Shirkasoft UI' },
      { path: 'skeleton', component: ComponentPage, title: 'Skeleton · Shirkasoft UI' },
      { path: 'tag', component: ComponentPage, title: 'Tag · Shirkasoft UI' },
      { path: 'button', component: ComponentPage, title: 'Button · Shirkasoft UI' },
      { path: 'knob', component: ComponentPage, title: 'Knob · Shirkasoft UI' },
      { path: 'tabs', component: ComponentPage, title: 'Tabs · Shirkasoft UI' },
      { path: 'loading', component: ComponentPage, title: 'Loading · Shirkasoft UI' },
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
        reRenderOnLangChange: true,
        prodMode: false,
      },
      loader: TranslocoHttpLoader,
    }),
  ],
};