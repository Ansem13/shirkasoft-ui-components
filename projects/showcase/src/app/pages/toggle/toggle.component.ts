import { Component, signal } from '@angular/core';
import { ToggleComponent } from '@shirkasoft/ui-components';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ShowcaseUsage, ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

@Component({
  selector: 'showcase-toggle',
  standalone: true,
  imports: [ToggleComponent, ReactiveFormsModule, ShowcaseUsage],
  template: `
    <div class="max-w-2xl mx-auto space-y-8">
      <div>
        <h2 class="text-xl font-bold _shk-text-surface-800 dark:[color:var(--shk-surface-800)]">Toggle</h2>
        <p class="text-sm _shk-text-surface-400 mt-1">Switch tipo iOS y checkbox con binding reactivo.</p>
      </div>

      <showcase-usage [snippets]="usage" />

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Modo Toggle</h3>
        <div class="flex flex-col gap-4">
          <shk-toggle label="Toggle simple" mode="toggle" (checkedChange)="onToggleChange($event)" />
          <shk-toggle label="Toggle activo" [checked]="true" mode="toggle" />
          <shk-toggle label="Toggle deshabilitado" [checked]="false" mode="toggle" />
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Modo Checkbox</h3>
        <div class="flex flex-col gap-4">
          <shk-toggle label="Checkbox simple" mode="checkbox" />
          <shk-toggle label="Checkbox activo" [checked]="true" mode="checkbox" />
          <shk-toggle label="Checkbox deshabilitado" [checked]="false" mode="checkbox" />
        </div>
      </section>

      <section class="space-y-4">
        <h3 class="text-sm font-semibold _shk-text-surface-600 uppercase tracking-wide">Con reactive forms</h3>
        <div class="flex flex-col gap-4" [formGroup]="form">
          <shk-toggle label="Toggle con form" mode="toggle" [formControl]="$any(form.get('toggleCtrl'))" />
          <shk-toggle label="Checkbox con form" mode="checkbox" [formControl]="$any(form.get('checkboxCtrl'))" />
        </div>
        <div class="text-sm _shk-text-surface-400 space-y-1">
          <div>Toggle value: <code class="_shk-text-primary">{{ form.get('toggleCtrl')?.value }}</code></div>
          <div>Checkbox value: <code class="_shk-text-primary">{{ form.get('checkboxCtrl')?.value }}</code></div>
        </div>
      </section>
    </div>
  `,
})
export class TogglePage {
  form = new FormGroup({
    toggleCtrl: new FormControl(true),
    checkboxCtrl: new FormControl(false),
  });

  lastChange = signal('');

  usage: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `import { ToggleComponent } from 'shirkasoft-ui-components';

@Component({
  // ...
  imports: [ToggleComponent],
})
export class AppComponent {
  enabled = false;
}`,
    },
    {
      file: 'app.component.html',
      code: `<shk-toggle label="Activar notificaciones" [(checked)]="enabled" />

<!-- Con reactive forms -->
<form [formGroup]="form">
  <shk-toggle label="Acepto los términos" [formControl]="$any(form.get('terms'))" />
</form>`,
    },
  ];

  onToggleChange(value: boolean) {
    this.lastChange.set(value ? 'Activado' : 'Desactivado');
  }
}