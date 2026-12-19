import { Component, signal } from '@angular/core';
import { FormField, form, required, validate } from '@angular/forms/signals';
import { TranslocoModule } from '@jsverse/transloco';
import { PhoneInputComponent, isValidPhone } from '@shirkasoft/ui-components/phone-input';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-phone-input',
  imports: [PhoneInputComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Phone input</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'phonePage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'phonePage.basic' | transloco" [snippets]="snippetsBasic">
          <div class="w-full space-y-3">
            <shk-phone-input [label]="'phonePage.mobile' | transloco" defaultCountry="ES" [preferredCountries]="['ES', 'MX', 'US']" [(value)]="phone" />
            <div class="text-sm _shk-text-surface-400">value: <code class="_shk-text-primary">{{ phone() ?? 'null' }}</code></div>
          </div>
        </showcase-example>
        <showcase-example [title]="'phonePage.signalForms' | transloco" [snippets]="snippetsForm">
          <div class="w-full space-y-3">
            <shk-phone-input [label]="'phonePage.work' | transloco" defaultCountry="US" [countries]="['US', 'CA', 'MX']"
              [formField]="f.phone" [errorMessages]="{ required: ('phonePage.required' | transloco), phone: ('phonePage.invalid' | transloco) }" />
            <div class="text-sm _shk-text-surface-400">value: <code class="_shk-text-primary">{{ model().phone ?? 'null' }}</code></div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class PhoneInputPage {
  phone = signal<string | null>('+34600111222');
  model = signal<{ phone: string | null }>({ phone: null });
  f = form(this.model, (p) => {
    required(p.phone);
    validate(p.phone, ({ value }) => (value() && !isValidPhone(value()) ? { kind: 'phone' } : null));
  });

  snippetsBasic: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-phone-input label="Mobile" defaultCountry="ES" [preferredCountries]="['ES', 'MX', 'US']" [(value)]="phone" />
<!-- value: '+34600111222' (E.164) or null -->`,
    },
  ];
  snippetsForm: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { isValidPhone } from 'shirkasoft-ui-components/phone-input';

f = form(this.model, (p) => {
  required(p.phone);
  validate(p.phone, ({ value }) => (value() && !isValidPhone(value()) ? { kind: 'phone' } : null));
});`,
    },
    {
      file: 'app.component.html',
      code: `<shk-phone-input label="Work phone" [countries]="['US', 'CA', 'MX']" [formField]="f.phone" />`,
    },
  ];
}
