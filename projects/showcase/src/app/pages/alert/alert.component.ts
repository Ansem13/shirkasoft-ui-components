import { Component, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { AlertComponent } from '@shirkasoft/ui-components/alert';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-alert',
  imports: [AlertComponent, ButtonComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Alert</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'alertPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'alertPage.severities' | transloco" [snippets]="snippetsSeverities">
          <div class="w-full space-y-3">
            <shk-alert severity="info" [message]="'alertPage.info' | transloco" />
            <shk-alert severity="success" [message]="'alertPage.success' | transloco" />
            <shk-alert severity="warning" [message]="'alertPage.warning' | transloco" />
            <shk-alert severity="error" [message]="'alertPage.error' | transloco" />
          </div>
        </showcase-example>
        <showcase-example [title]="'alertPage.rich' | transloco" [snippets]="snippetsRich">
          <div class="w-full space-y-3">
            <shk-alert severity="warning" [title]="'alertPage.trialTitle' | transloco" [closable]="true" [(visible)]="trial">
              {{ 'alertPage.trialText' | transloco }}
              <shk-button alert-actions size="small" [label]="'alertPage.upgrade' | transloco" />
            </shk-alert>
            @if (!trial()) {
              <shk-button size="small" [outlined]="true" [label]="'alertPage.show' | transloco" (click)="trial.set(true)" />
            }
          </div>
        </showcase-example>
        <showcase-example [title]="'alertPage.variants' | transloco" [snippets]="snippetsVariants">
          <div class="w-full space-y-3">
            <shk-alert severity="info" variant="outlined" [message]="'alertPage.outlined' | transloco" />
            <shk-alert severity="success" variant="accent" [title]="'alertPage.saved' | transloco" [message]="'alertPage.accent' | transloco" />
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class AlertPage {
  trial = signal(true);

  snippetsSeverities: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-alert severity="info" message="Your report is being generated." />
<shk-alert severity="error" message="We could not save the changes." />  <!-- role="alert" -->`,
    },
  ];
  snippetsRich: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-alert severity="warning" title="Trial ends soon" [closable]="true" [(visible)]="trial">
  Upgrade before the 30th to keep your data.
  <shk-button alert-actions size="small" label="Upgrade" />
</shk-alert>`,
    },
  ];
  snippetsVariants: ShowcaseSnippet[] = [
    { file: 'app.component.html', code: `<shk-alert severity="info" variant="outlined" … />  <!-- soft | outlined | accent -->` },
  ];
}
