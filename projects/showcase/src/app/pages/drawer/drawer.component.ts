import { Component, signal } from '@angular/core';
import { TranslocoModule } from '@jsverse/transloco';
import { ButtonComponent } from '@shirkasoft/ui-components/button';
import { DrawerComponent, type DrawerPosition } from '@shirkasoft/ui-components/drawer';
import { SelectComponent } from '@shirkasoft/ui-components/select';
import { TextFieldComponent } from '@shirkasoft/ui-components/text-field';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

interface Customer {
  name: string;
  email: string;
  status: string;
}

@Component({
  selector: 'showcase-drawer',
  imports: [DrawerComponent, ButtonComponent, TextFieldComponent, SelectComponent, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Drawer</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'drawerPage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'drawerPage.edit' | transloco" [snippets]="snippetsEdit">
          <ul class="w-full text-sm">
            @for (c of customers(); track c.email; let i = $index) {
              <li class="flex items-center justify-between py-2 gap-3">
                <span>
                  <span class="font-medium _shk-text-surface-800">{{ c.name }}</span>
                  <span class="block text-xs _shk-text-surface-400">{{ c.email }} · {{ c.status }}</span>
                </span>
                <shk-button size="small" [outlined]="true" [label]="'drawerPage.editBtn' | transloco" (click)="edit(i)" />
              </li>
            }
          </ul>
        </showcase-example>
        <showcase-example [title]="'drawerPage.positions' | transloco" [snippets]="snippetsPositions">
          <div class="flex flex-wrap gap-2">
            @for (p of positions; track p) {
              <shk-button [outlined]="true" [label]="p" (click)="position.set(p); simple.set(true)" />
            }
            <shk-button [outlined]="true" severity="secondary" [label]="'drawerPage.nonModal' | transloco" (click)="nonModal.set(true)" />
          </div>
        </showcase-example>
      </div>
    </div>

    <shk-drawer [(open)]="editing" [title]="'drawerPage.editTitle' | transloco" [subtitle]="draft().email" size="30rem">
      <div class="space-y-4">
        <shk-text-field [label]="'drawerPage.name' | transloco" [value]="draft().name" (valueChange)="patch('name', $event)" />
        <shk-text-field [label]="'drawerPage.email' | transloco" [value]="draft().email" (valueChange)="patch('email', $event)" />
        <shk-select [label]="'drawerPage.status' | transloco" [options]="statuses" [value]="draft().status" (valueChange)="patch('status', $event)" />
      </div>
      <div drawer-footer>
        <shk-button [text]="true" severity="secondary" [label]="'drawerPage.cancel' | transloco" (click)="editing.set(false)" />
        <shk-button [label]="'drawerPage.save' | transloco" (click)="save()" />
      </div>
    </shk-drawer>

    <shk-drawer [(open)]="simple" [position]="position()" [title]="position()" size="20rem">
      <p class="text-sm _shk-text-surface-600">{{ 'drawerPage.simpleText' | transloco }}</p>
    </shk-drawer>

    <shk-drawer [(open)]="nonModal" [modal]="false" [title]="'drawerPage.nonModal' | transloco" size="22rem">
      <p class="text-sm _shk-text-surface-600">{{ 'drawerPage.nonModalText' | transloco }}</p>
    </shk-drawer>
  `,
})
export class DrawerPage {
  customers = signal<Customer[]>([
    { name: 'Ana López', email: 'ana@example.com', status: 'Active' },
    { name: 'Luis Pérez', email: 'luis@example.com', status: 'Pending' },
    { name: 'María García', email: 'maria@example.com', status: 'Active' },
  ]);
  statuses = [
    { label: 'Active', value: 'Active' },
    { label: 'Pending', value: 'Pending' },
    { label: 'Blocked', value: 'Blocked' },
  ];
  positions: DrawerPosition[] = ['right', 'left', 'bottom'];
  position = signal<DrawerPosition>('right');
  editing = signal(false);
  simple = signal(false);
  nonModal = signal(false);
  index = -1;
  draft = signal<Customer>({ name: '', email: '', status: '' });

  edit(i: number) {
    this.index = i;
    this.draft.set({ ...this.customers()[i] });
    this.editing.set(true);
  }

  patch(key: keyof Customer, value: unknown) {
    this.draft.update((d) => ({ ...d, [key]: String(value ?? '') }));
  }

  save() {
    this.customers.update((list) => list.map((c, i) => (i === this.index ? this.draft() : c)));
    this.editing.set(false);
  }

  snippetsEdit: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-drawer [(open)]="editing" title="Edit customer" [subtitle]="draft().email" size="30rem">
  <shk-text-field label="Name" … />
  <div drawer-footer>
    <shk-button [text]="true" severity="secondary" label="Cancel" (click)="editing.set(false)" />
    <shk-button label="Save" (click)="save()" />
  </div>
</shk-drawer>`,
    },
  ];
  snippetsPositions: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-drawer [(open)]="open" position="left" size="20rem">…</shk-drawer>   <!-- right | left | bottom -->
<shk-drawer [(open)]="open" [modal]="false">…</shk-drawer>   <!-- page stays usable -->`,
    },
  ];
}
