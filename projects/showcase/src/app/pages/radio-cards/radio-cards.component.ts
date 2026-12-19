import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormField, form, required } from '@angular/forms/signals';
import { TranslocoModule, TranslocoService } from '@jsverse/transloco';
import { RadioCardsComponent, type RadioCardOption } from '@shirkasoft/ui-components/radio-cards';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

type Plan = 'free' | 'pro' | 'team' | 'enterprise';
type Shipping = 'standard' | 'express' | 'pickup';

@Component({
  selector: 'showcase-radio-cards',
  imports: [RadioCardsComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Radio Cards</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'radioCardsPage.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'radioCardsPage.basic' | transloco" [snippets]="snippetsBasic">
          <div class="w-full space-y-3">
            <shk-radio-cards [label]="'radioCardsPage.plan' | transloco" [options]="plans()" [(value)]="plan" />
            <div class="text-sm _shk-text-surface-400">
              {{ 'radioCardsPage.value' | transloco }} <code class="_shk-text-primary">{{ plan() ?? '—' }}</code>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'radioCardsPage.scroll' | transloco" [snippets]="snippetsScroll">
          <div class="w-full">
            <shk-radio-cards
              [label]="'radioCardsPage.shipping' | transloco"
              [options]="shipping()"
              [(value)]="method"
              maxHeight="12rem"
            />
          </div>
        </showcase-example>

        <showcase-example [title]="'radioCardsPage.signalForms' | transloco" [snippets]="snippetsSignal">
          <div class="w-full space-y-3">
            <shk-radio-cards [label]="'radioCardsPage.plan' | transloco" [options]="plans()" [formField]="signalForm.plan" />
            <span class="text-xs _shk-text-surface-400">{{ 'radioCardsPage.signalHint' | transloco }}</span>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class RadioCardsPage {
  private transloco = inject(TranslocoService);
  private translation = toSignal(this.transloco.selectTranslation());
  private t = (key: string) => (this.translation(), this.transloco.translate(key));

  plan = signal<Plan | null>('pro');
  method = signal<Shipping | null>('standard');

  signalModel = signal<{ plan: Plan | null }>({ plan: null });
  signalForm = form(this.signalModel, (p) => required(p.plan));

  plans = computed<RadioCardOption<Plan>[]>(() => [
    { value: 'free', label: this.t('radioCardsPage.free'), description: this.t('radioCardsPage.freeDesc') },
    { value: 'pro', label: this.t('radioCardsPage.pro'), description: this.t('radioCardsPage.proDesc') },
    { value: 'team', label: this.t('radioCardsPage.team'), description: this.t('radioCardsPage.teamDesc') },
    {
      value: 'enterprise',
      label: this.t('radioCardsPage.enterprise'),
      description: this.t('radioCardsPage.enterpriseDesc'),
      disabled: true,
    },
  ]);

  shipping = computed<RadioCardOption<Shipping>[]>(() => [
    { value: 'standard', label: this.t('radioCardsPage.standard'), description: this.t('radioCardsPage.standardDesc') },
    { value: 'express', label: this.t('radioCardsPage.express'), description: this.t('radioCardsPage.expressDesc') },
    { value: 'pickup', label: this.t('radioCardsPage.pickup'), description: this.t('radioCardsPage.pickupDesc') },
  ]);

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `plan = signal<Plan | null>('pro');
plans: RadioCardOption<Plan>[] = [
  { value: 'free', label: 'Free', description: 'Up to 3 projects' },
  { value: 'pro', label: 'Pro', description: 'Unlimited projects and reports' },
  { value: 'team', label: 'Team', description: 'Shared workspace and roles' },
  { value: 'enterprise', label: 'Enterprise', description: 'Contact sales', disabled: true },
];`,
    },
    {
      file: 'app.component.html',
      code: `<shk-radio-cards label="Plan" [options]="plans" [(value)]="plan" />`,
    },
  ];

  snippetsScroll: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-radio-cards label="Shipping" [options]="shipping" [(value)]="method" maxHeight="12rem" />`,
    },
  ];

  snippetsSignal: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `model = signal<{ plan: Plan | null }>({ plan: null });
f = form(this.model, (p) => required(p.plan));`,
    },
    {
      file: 'app.component.html',
      code: `<shk-radio-cards label="Plan" [options]="plans" [formField]="f.plan" />`,
    },
  ];
}
