import { Component } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { AvatarComponent, AvatarGroupComponent } from '@shirkasoft/ui-components/avatar';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-avatar',
  imports: [AvatarComponent, AvatarGroupComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Avatar</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'avatarPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'avatarPage.basic' | transloco" [snippets]="snippetsBasic">
          <div class="flex flex-wrap items-center gap-3">
            <shk-avatar name="Ana López" image="demo/avatar-1.svg" size="large" />
            <shk-avatar name="Luis Pérez" size="large" />
            <shk-avatar name="María García" size="large" shape="square" />
            <shk-avatar size="large" [alt]="'avatarPage.guest' | transloco" />
            <shk-avatar name="Broken Image" image="/not-found.png" size="large" />
          </div>
        </showcase-example>
        <showcase-example [title]="'avatarPage.sizes' | transloco" [snippets]="snippetsSizes">
          <div class="flex flex-wrap items-center gap-3">
            <shk-avatar name="Eva Ruiz" size="small" />
            <shk-avatar name="Eva Ruiz" size="medium" />
            <shk-avatar name="Eva Ruiz" size="large" />
            <shk-avatar name="Eva Ruiz" size="xlarge" />
          </div>
        </showcase-example>
        <showcase-example [title]="'avatarPage.group' | transloco" [snippets]="snippetsGroup">
          <shk-avatar-group [items]="team" [max]="4" [ariaLabel]="'avatarPage.team' | transloco" />
        </showcase-example>
      </div>
    </div>
  `,
})
export class AvatarPage {
  team = [
    { name: 'Ana López', image: 'demo/avatar-1.svg' },
    { name: 'Luis Pérez' },
    { name: 'María García', image: 'demo/avatar-2.svg' },
    { name: 'Raúl Díaz' },
    { name: 'Sofía Martín' },
    { name: 'Javier Gil' },
  ];

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-avatar name="Ana López" image="/ana.jpg" size="large" />
<shk-avatar name="Luis Pérez" size="large" />            <!-- initials -->
<shk-avatar name="María García" shape="square" size="large" />
<shk-avatar alt="Guest" size="large" />                   <!-- icon -->`,
    },
  ];
  snippetsSizes: ShowcaseSnippet[] = [
    { file: 'app.component.html', code: `<shk-avatar name="Eva Ruiz" size="small" />  <!-- small | medium | large | xlarge -->` },
  ];
  snippetsGroup: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `team: AvatarItem[] = [{ name: 'Ana López', image: '/ana.jpg' }, { name: 'Luis Pérez' }, …];`,
    },
    { file: 'app.component.html', code: `<shk-avatar-group [items]="team" [max]="4" ariaLabel="Team" />` },
  ];
}
