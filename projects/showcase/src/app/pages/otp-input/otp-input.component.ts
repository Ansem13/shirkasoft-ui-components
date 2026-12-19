import { Component, inject, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { NotificationService } from '@shirkasoft/ui-components/notification';
import { OtpInputComponent } from '@shirkasoft/ui-components/otp-input';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-otp-input',
  imports: [OtpInputComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">OTP input</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'otpPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'otpPage.basic' | transloco" [snippets]="snippetsBasic">
          <div class="space-y-3">
            <shk-otp-input [label]="'otpPage.code' | transloco" [separatorAfter]="3" [(value)]="code" (completed)="verify($event)"
              [hint]="'otpPage.hint' | transloco" />
            <div class="text-sm _shk-text-surface-400">value: <code class="_shk-text-primary">"{{ code() }}"</code></div>
          </div>
        </showcase-example>
        <showcase-example [title]="'otpPage.alnum' | transloco" [snippets]="snippetsAlnum">
          <shk-otp-input [label]="'otpPage.backup' | transloco" [length]="8" mode="alphanumeric" [mask]="true" [(value)]="backup" />
        </showcase-example>
      </div>
    </div>
  `,
})
export class OtpInputPage {
  private notifications = inject(NotificationService);
  code = signal('');
  backup = signal('');

  verify(code: string) {
    this.notifications.addNotification(`OK: ${code}`, 'success');
  }

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-otp-input label="Verification code" [separatorAfter]="3" [(value)]="code" (completed)="verify($event)" />`,
    },
  ];
  snippetsAlnum: ShowcaseSnippet[] = [
    { file: 'app.component.html', code: `<shk-otp-input label="Backup code" [length]="8" mode="alphanumeric" [mask]="true" [(value)]="backup" />` },
  ];
}
