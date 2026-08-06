import { ChangeDetectionStrategy, Component, HostListener, inject, OnInit } from '@angular/core';
import { Router, RouterOutlet, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

import { SidebarComponent } from './sidebar/sidebar.component';
import { TopbarComponent } from './topbar/topbar.component';
import { CommandPaletteComponent } from '../shared/command-palette/command-palette.component';
import { ThemeEditorComponent } from '../shared/theme-editor/theme-editor.component';
import { PlaygroundService } from '../core/playground.service';
import { CATALOG_BY_ROUTE } from '../core/catalog';

@Component({
  selector: 'showcase-layout',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    SidebarComponent,
    TopbarComponent,
    CommandPaletteComponent,
    ThemeEditorComponent,
  ],
  template: `
    <div class="flex h-dvh w-full bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100">
      <pg-sidebar></pg-sidebar>
      <div class="flex-1 flex flex-col min-w-0">
        <pg-topbar></pg-topbar>
        <main class="flex-1 overflow-hidden">
          <router-outlet></router-outlet>
        </main>
      </div>
      <pg-command-palette></pg-command-palette>
      <pg-theme-editor></pg-theme-editor>
    </div>
  `,
})
export class LayoutComponent implements OnInit {
  protected pg = inject(PlaygroundService);
  private router = inject(Router);

  ngOnInit(): void {
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd))
      .subscribe((event) => {
        const url = (event as NavigationEnd).urlAfterRedirects;
        const entry = CATALOG_BY_ROUTE[url] ?? CATALOG_BY_ROUTE[url.replace('/', '')];
        if (entry) this.pg.setActive(entry);
        else this.pg.activeId.set(null);
      });
  }

  @HostListener('document:keydown', ['$event'])
  onKey(event: KeyboardEvent): void {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.pg.toggleCommandPalette();
    }
    if (event.key === 'Escape' && this.pg.commandPaletteOpen()) {
      this.pg.toggleCommandPalette(false);
    }
  }
}