import { Component, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { AvatarComponent } from '@shirkasoft/ui-components/avatar';
import { BadgeComponent } from '@shirkasoft/ui-components/badge';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { ShkIconDirective, LucideBell, LucideMessageSquare } from '@shirkasoft/ui-components/icons';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-badge',
  imports: [BadgeComponent, AvatarComponent, ButtonComponent, ShkIconDirective, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Badge</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'badgePage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'badgePage.counter' | transloco" [snippets]="snippetsCounter">
          <div class="w-full space-y-4">
            <div class="flex items-center gap-6">
              <shk-badge [value]="count()" [ariaLabel]="count() + ' ' + ('badgePage.unread' | transloco)">
                <button type="button" class="showcase-icon-btn" [attr.aria-label]="'badgePage.messages' | transloco">
                  <svg [shkIcon]="LucideMessageSquare" class="w-5 h-5"></svg>
                </button>
              </shk-badge>
              <shk-badge [value]="250" severity="primary">
                <button type="button" class="showcase-icon-btn" [attr.aria-label]="'badgePage.notifications' | transloco">
                  <svg [shkIcon]="LucideBell" class="w-5 h-5"></svg>
                </button>
              </shk-badge>
              <shk-badge [dot]="true" severity="success" [ariaLabel]="'badgePage.online' | transloco">
                <shk-avatar name="Ana López" />
              </shk-badge>
            </div>
            <div class="flex gap-2">
              <shk-button size="small" [outlined]="true" label="+1" (click)="count.set(count() + 1)" />
              <shk-button size="small" [outlined]="true" label="0" (click)="count.set(0)" />
            </div>
          </div>
        </showcase-example>
        <showcase-example [title]="'badgePage.inline' | transloco" [snippets]="snippetsInline">
          <div class="flex flex-wrap items-center gap-3 text-sm _shk-text-surface-700">
            {{ 'badgePage.inbox' | transloco }} <shk-badge [inline]="true" [value]="12" />
            @for (s of severities; track s) {
              <shk-badge [inline]="true" [value]="s" [severity]="s" />
            }
          </div>
        </showcase-example>
      </div>
    </div>
  `,
  styles: [
    `
      .showcase-icon-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 2.5rem;
        height: 2.5rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.5rem;
        background: transparent;
        color: var(--shk-surface-700);
        cursor: pointer;
      }
    `,
  ],
})
export class BadgePage {
  LucideBell = LucideBell;
  LucideMessageSquare = LucideMessageSquare;
  count = signal(3);
  severities = ['danger', 'primary', 'success', 'warning', 'info', 'secondary'] as const;

  snippetsCounter: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-badge [value]="unread()" ariaLabel="{{ unread() }} unread messages">
  <button type="button" aria-label="Messages">…</button>
</shk-badge>
<shk-badge [value]="250" severity="primary">…</shk-badge>   <!-- shows 99+ -->
<shk-badge [dot]="true" severity="success" ariaLabel="Online">
  <shk-avatar name="Ana López" />
</shk-badge>`,
    },
  ];
  snippetsInline: ShowcaseSnippet[] = [
    { file: 'app.component.html', code: `Inbox <shk-badge [inline]="true" [value]="12" />` },
  ];
}
