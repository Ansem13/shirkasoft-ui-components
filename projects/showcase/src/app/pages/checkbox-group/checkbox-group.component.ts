import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormField, form, validate } from '@angular/forms/signals';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { CheckboxGroupComponent, type CheckboxOption } from '@shirkasoft/ui-components/checkbox-group';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

type Channel = 'email' | 'sms' | 'push' | 'whatsapp';
type Day = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

@Component({
  selector: 'showcase-checkbox-group',
  imports: [CheckboxGroupComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Checkbox Group</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'checkboxGroupPage.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'checkboxGroupPage.basic' | transloco" [snippets]="snippetsBasic">
          <div class="w-full space-y-3">
            <shk-checkbox-group
              [label]="'checkboxGroupPage.channels' | transloco"
              [options]="channels()"
              [(value)]="selected"
            />
            <div class="text-sm _shk-text-surface-400">
              {{ 'checkboxGroupPage.value' | transloco }} <code class="_shk-text-primary">{{ selected().join(', ') || '—' }}</code>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'checkboxGroupPage.columns' | transloco" [snippets]="snippetsColumns">
          <div class="w-full space-y-3">
            <shk-checkbox-group
              [label]="'checkboxGroupPage.days' | transloco"
              [options]="days()"
              [columns]="4"
              [(value)]="workDays"
            />
            <shk-checkbox-group
              [label]="'checkboxGroupPage.disabled' | transloco"
              [options]="days()"
              [columns]="4"
              [value]="['sat', 'sun']"
              [disabled]="true"
            />
          </div>
        </showcase-example>

        <showcase-example [title]="'checkboxGroupPage.signalForms' | transloco" [snippets]="snippetsSignal">
          <div class="w-full space-y-3">
            <shk-checkbox-group
              [label]="'checkboxGroupPage.channels' | transloco"
              [options]="channels()"
              [formField]="signalForm.channels"
            />
            <span class="text-xs _shk-text-surface-400">{{ 'checkboxGroupPage.signalHint' | transloco }}</span>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class CheckboxGroupPage {
  private transloco = inject(TranslocoService);
  private translation = toSignal(this.transloco.selectTranslation());
  private t = (key: string) => (this.translation(), this.transloco.translate(key));

  selected = signal<Channel[]>(['email']);
  workDays = signal<Day[]>(['mon', 'tue', 'wed', 'thu', 'fri']);

  signalModel = signal<{ channels: Channel[] }>({ channels: [] });
  signalForm = form(this.signalModel, (p) =>
    validate(p.channels, ({ value }) =>
      value().length === 0
        ? { kind: 'atLeastOne', message: this.t('checkboxGroupPage.atLeastOne') }
        : undefined,
    ),
  );

  channels = computed<CheckboxOption<Channel>[]>(() => [
    { label: this.t('checkboxGroupPage.email'), value: 'email', hint: this.t('checkboxGroupPage.emailHint') },
    { label: 'SMS', value: 'sms' },
    { label: this.t('checkboxGroupPage.push'), value: 'push' },
    { label: 'WhatsApp', value: 'whatsapp', disabled: true },
  ]);

  days = computed<CheckboxOption<Day>[]>(() =>
    (['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as Day[]).map((d) => ({
      label: this.t(`checkboxGroupPage.day.${d}`),
      value: d,
    })),
  );

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `selected = signal<Channel[]>(['email']);
channels: CheckboxOption<Channel>[] = [
  { label: 'Email', value: 'email', hint: 'Weekly summary' },
  { label: 'SMS', value: 'sms' },
  { label: 'Push', value: 'push' },
  { label: 'WhatsApp', value: 'whatsapp', disabled: true },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-checkbox-group label="Channels" [options]="channels" [(value)]="selected" />`,
    },
  ];

  snippetsColumns: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-checkbox-group label="Days" [options]="days" [columns]="4" [(value)]="workDays" />
<shk-checkbox-group label="Disabled" [options]="days" [columns]="4" [value]="['sat', 'sun']" [disabled]="true" />`,
    },
  ];

  snippetsSignal: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `model = signal<{ channels: Channel[] }>({ channels: [] });
f = form(this.model, (p) =>
  validate(p.channels, ({ value }) =>
    value().length === 0 ? { kind: 'atLeastOne', message: 'Choose at least one channel' } : undefined,
  ),
);`,
    },
    {
      file: 'app.component.html',
      code: `<shk-checkbox-group label="Channels" [options]="channels" [formField]="f.channels" />`,
    },
  ];
}
