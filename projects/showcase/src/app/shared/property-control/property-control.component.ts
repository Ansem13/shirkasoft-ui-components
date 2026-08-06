import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import type { ComponentProperty } from '../../core/catalog';
import { PlaygroundService } from '../../core/playground.service';

@Component({
  selector: 'pg-property-control',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `
    @if (property(); as p) {
      <div class="pg-control group">
        <div class="flex items-center justify-between gap-3 mb-1.5">
          <label class="text-xs font-medium text-zinc-700 dark:text-zinc-300">
            {{ p.label }}
          </label>
        </div>

        @switch (p.type) {
          @case ('text') {
            <input
              type="text"
              class="pg-input"
              [value]="currentValue()"
              (input)="setValue($any($event.target).value)"
            />
          }
          @case ('number') {
            <input
              type="number"
              class="pg-input"
              [value]="currentValue()"
              (input)="setValue(toNumber($any($event.target).value))"
            />
          }
          @case ('boolean') {
            <div class="flex items-center gap-3 h-10">
              <label class="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  class="sr-only peer"
                  [checked]="currentValue() === true"
                  (change)="setValue($any($event.target).checked)"
                />
                <div class="w-9 h-5 bg-zinc-200 dark:bg-zinc-700 rounded-full peer peer-checked:bg-emerald-500 transition-colors after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:after:translate-x-4"></div>
              </label>
              <span class="text-xs text-zinc-500 dark:text-zinc-400">
                {{ currentValue() ? 'Activado' : 'Desactivado' }}
              </span>
            </div>
          }
          @case ('select') {
            <select
              class="pg-input"
              [value]="currentValue()"
              (change)="setValue($any($event.target).value)"
            >
              @for (opt of p.options ?? []; track opt) {
                <option [value]="opt">{{ opt }}</option>
              }
            </select>
          }
          @case ('icon') {
            <input
              type="text"
              class="pg-input"
              [value]="currentValue()"
              (input)="setValue($any($event.target).value)"
              placeholder="plus, save, sparkles…"
            />
          }
          @case ('color') {
            <div class="flex items-center gap-2 h-10">
              <input
                type="color"
                class="h-8 w-12 rounded-md border border-zinc-200 dark:border-zinc-700 cursor-pointer"
                [value]="currentValue()"
                (input)="setValue($any($event.target).value)"
              />
              <input
                type="text"
                class="pg-input flex-1"
                [value]="currentValue()"
                (input)="setValue($any($event.target).value)"
              />
            </div>
          }
        }
      </div>
    }
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .pg-input {
        @apply w-full h-10 px-3 rounded-md text-sm border;
        background-color: var(--shk-surface-50);
        border-color: var(--shk-surface-200);
        color: var(--shk-surface-900);
      }
      :host ::ng-deep .dark .pg-input {
        background-color: var(--shk-surface-100);
        border-color: var(--shk-surface-200);
        color: var(--shk-surface-800);
      }
      .pg-control {
        @apply py-2.5;
      }
      .pg-control + .pg-control {
        @apply border-t;
        border-color: var(--shk-surface-200);
      }
    `,
  ],
})
export class PropertyControlComponent {
  property = input.required<ComponentProperty>();
  value = input.required<string | number | boolean>();

  private pg = inject(PlaygroundService);
  private readonly currentSig = signal<string | number | boolean>('');

  readonly currentValue = computed(() => this.currentSig());

  constructor() {
    effect(() => {
      const v = this.value();
      untracked(() => {
        if (this.currentSig() !== v) this.currentSig.set(v);
      });
    });
  }

  setValue(value: string | number | boolean): void {
    const p = this.property();
    this.pg.updateProperty(p.name, value);
  }

  toNumber(value: string): number {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }
}