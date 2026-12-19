import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, form, maxLength } from '@angular/forms/signals';
import { TranslocoModule } from '@jsverse/transloco';
import { TagsInputComponent } from '@shirkasoft/ui-components/tags-input';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-tags-input',
  imports: [JsonPipe, TagsInputComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Tags input</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'tagsPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'tagsPage.suggestions' | transloco" [snippets]="snippetsBasic">
          <div class="w-full space-y-3">
            <shk-tags-input [label]="'tagsPage.labels' | transloco" [suggestions]="known" [(value)]="labels" [hint]="'tagsPage.hint' | transloco" />
            <div class="text-sm _shk-text-surface-400">value: <code class="_shk-text-primary">{{ labels() | json }}</code></div>
          </div>
        </showcase-example>
        <showcase-example [title]="'tagsPage.emails' | transloco" [snippets]="snippetsEmails">
          <div class="w-full space-y-3">
            <shk-tags-input [label]="'tagsPage.recipients' | transloco" [validate]="isEmail" [maxTags]="5" [formField]="f.to"
              [placeholder]="'tagsPage.emailPlaceholder' | transloco" />
            <div class="text-sm _shk-text-surface-400">value: <code class="_shk-text-primary">{{ model().to | json }}</code></div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class TagsInputPage {
  known = ['billing', 'bug', 'feature', 'urgent', 'question', 'design', 'backend', 'frontend'];
  labels = signal<string[]>(['urgent']);
  model = signal<{ to: string[] }>({ to: [] });
  f = form(this.model, (p) => maxLength(p.to, 5));
  isEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

  snippetsBasic: ShowcaseSnippet[] = [
    { file: 'app.component.html', code: `<shk-tags-input label="Labels" [suggestions]="known" [(value)]="labels" />` },
  ];
  snippetsEmails: ShowcaseSnippet[] = [
    { file: 'app.component.ts', code: `isEmail = (text: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text);` },
    { file: 'app.component.html', code: `<shk-tags-input label="Recipients" [validate]="isEmail" [maxTags]="5" [formField]="f.to" />` },
  ];
}
