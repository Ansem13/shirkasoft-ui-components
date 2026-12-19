import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { TranslocoModule } from '@jsverse/transloco';
import {
  AutocompleteComponent,
  type AutocompleteSuggestion,
} from '@shirkasoft/ui-components/autocomplete';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

interface City {
  name: string;
  country: string;
}

const CITIES: City[] = [
  { name: 'Madrid', country: 'España' },
  { name: 'Barcelona', country: 'España' },
  { name: 'Valencia', country: 'España' },
  { name: 'Sevilla', country: 'España' },
  { name: 'Ciudad de México', country: 'México' },
  { name: 'Guadalajara', country: 'México' },
  { name: 'Monterrey', country: 'México' },
  { name: 'Buenos Aires', country: 'Argentina' },
  { name: 'Córdoba', country: 'Argentina' },
  { name: 'Bogotá', country: 'Colombia' },
  { name: 'Medellín', country: 'Colombia' },
  { name: 'Santiago', country: 'Chile' },
  { name: 'Lima', country: 'Perú' },
  { name: 'La Habana', country: 'Cuba' },
  { name: 'Montevideo', country: 'Uruguay' },
];

/** Filters the cities like a server would, after a short delay. */
function searchCities(term: string): Promise<AutocompleteSuggestion<City>[]> {
  const needle = term.toLocaleLowerCase();
  return new Promise((resolve) =>
    setTimeout(
      () =>
        resolve(
          CITIES.filter((c) => c.name.toLocaleLowerCase().includes(needle)).map((c) => ({
            label: c.name,
            description: c.country,
            value: c,
          })),
        ),
      400,
    ),
  );
}

@Component({
  selector: 'showcase-autocomplete',
  imports: [AutocompleteComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Autocomplete</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'autocompletePage.desc' | transloco }}</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'autocompletePage.remote' | transloco" [snippets]="snippetsRemote">
          <div class="w-full space-y-3">
            <shk-autocomplete
              [label]="'autocompletePage.city' | transloco"
              [placeholder]="'autocompletePage.typeCity' | transloco"
              [(value)]="text"
              [suggestions]="suggestions()"
              [loading]="loading()"
              (search)="onSearch($event)"
              (pick)="picked.set($event)"
            />
            <div class="text-sm _shk-text-surface-400">
              {{ 'autocompletePage.text' | transloco }} <code class="_shk-text-primary">{{ text() || '—' }}</code>
            </div>
            <div class="text-sm _shk-text-surface-400">
              {{ 'autocompletePage.picked' | transloco }}
              <code class="_shk-text-primary">{{ picked() ? picked()!.name + ' (' + picked()!.country + ')' : '—' }}</code>
            </div>
          </div>
        </showcase-example>

        <showcase-example [title]="'autocompletePage.signalForms' | transloco" [snippets]="snippetsSignal">
          <div class="w-full space-y-3">
            <shk-autocomplete
              [formField]="signalForm.city"
              [label]="'autocompletePage.city' | transloco"
              [placeholder]="'autocompletePage.typeCity' | transloco"
              [minChars]="1"
              [suggestions]="signalSuggestions()"
              [loading]="signalLoading()"
              (search)="onSignalSearch($event)"
            />
            <span class="text-xs _shk-text-surface-400">{{ 'autocompletePage.signalHint' | transloco }}</span>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class AutocompletePage {
  text = signal('');
  picked = signal<City | null>(null);
  suggestions = signal<AutocompleteSuggestion<City>[]>([]);
  loading = signal(false);

  signalModel = signal({ city: '' });
  signalForm = form(this.signalModel, (p) => required(p.city));
  signalSuggestions = signal<AutocompleteSuggestion<City>[]>([]);
  signalLoading = signal(false);

  async onSearch(term: string): Promise<void> {
    this.loading.set(true);
    this.suggestions.set(await searchCities(term));
    this.loading.set(false);
  }

  async onSignalSearch(term: string): Promise<void> {
    this.signalLoading.set(true);
    this.signalSuggestions.set(await searchCities(term));
    this.signalLoading.set(false);
  }

  snippetsRemote: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-autocomplete
  label="City"
  [(value)]="text"
  [suggestions]="suggestions()"
  [loading]="loading()"
  (search)="onSearch($event)"
  (pick)="picked.set($event)"
/>`,
    },
    {
      file: 'app.component.ts',
      code: `text = signal('');
picked = signal<City | null>(null);
suggestions = signal<AutocompleteSuggestion<City>[]>([]);
loading = signal(false);

async onSearch(term: string) {
  this.loading.set(true);
  const cities = await this.api.searchCities(term);
  this.suggestions.set(cities.map((c) => ({ label: c.name, description: c.country, value: c })));
  this.loading.set(false);
}`,
    },
  ];

  snippetsSignal: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `signalModel = signal({ city: '' });
signalForm = form(this.signalModel, (p) => required(p.city));`,
    },
    {
      file: 'app.component.html',
      code: `<shk-autocomplete
  [formField]="signalForm.city"
  label="City"
  [minChars]="1"
  [suggestions]="suggestions()"
  (search)="onSearch($event)"
/>`,
    },
  ];
}
