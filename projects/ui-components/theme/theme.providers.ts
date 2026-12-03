/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */
import {
  EnvironmentProviders,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';

import { DEFAULT_SHK_THEME_CONFIG, SHK_THEME_CONFIG, ShkThemeConfig } from './theme.config';
import { ShkThemeService } from './theme.service';

/**
 * Configures the theme system and applies the stored/default theme while the
 * app boots, so it is active even if nothing injects `ShkThemeService`.
 *
 * ```ts
 * bootstrapApplication(App, {
 *   providers: [provideShkTheme({ defaultTheme: 'ocean', defaultScheme: 'dark' })],
 * });
 * ```
 */
export function provideShkTheme(config: ShkThemeConfig = {}): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: SHK_THEME_CONFIG, useValue: { ...DEFAULT_SHK_THEME_CONFIG, ...config } },
    provideAppInitializer(() => {
      inject(ShkThemeService);
    }),
  ]);
}
