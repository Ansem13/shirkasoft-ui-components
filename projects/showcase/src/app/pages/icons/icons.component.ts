import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IconBrowserComponent } from '../../shared/icon-browser/icon-browser.component';

@Component({
  selector: 'showcase-icons',
  standalone: true,
  imports: [IconBrowserComponent],
  template: `
    <div class="h-full flex flex-col">
      <header class="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
        <h1 class="text-xl font-semibold">Iconografía</h1>
        <p class="text-sm text-zinc-500 mt-1">Explora los íconos disponibles. Click para copiar el nombre.</p>
      </header>
      <div class="flex-1 min-h-0">
        <pg-icon-browser></pg-icon-browser>
      </div>
    </div>
  `,
})
export class IconsPage {}