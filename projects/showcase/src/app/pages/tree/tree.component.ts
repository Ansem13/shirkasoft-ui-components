import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormField, form, required } from '@angular/forms/signals';
import { TranslocoModule } from '@jsverse/transloco';
import { TextFieldComponent } from '@shirkasoft/ui-components/text-field';
import { TreeComponent, TreeSelectComponent, type TreeKey, type TreeNode } from '@shirkasoft/ui-components/tree';
import { ShowcaseExample } from '../../shared/showcase-example/showcase-example.component';
import type { ShowcaseSnippet } from '../../shared/showcase-usage/showcase-usage.component';

const ACCOUNTS: TreeNode[] = [
  {
    key: '1',
    label: '1 · Assets',
    children: [
      { key: '10', label: '10 · Cash', children: [{ key: '100', label: '100 · Petty cash' }, { key: '101', label: '101 · Registers' }] },
      { key: '11', label: '11 · Banks', children: [{ key: '110', label: '110 · Main account' }, { key: '111', label: '111 · Savings' }] },
      { key: '12', label: '12 · Receivables' },
    ],
  },
  {
    key: '2',
    label: '2 · Liabilities',
    children: [
      { key: '20', label: '20 · Suppliers' },
      { key: '21', label: '21 · Taxes payable', disabled: true },
    ],
  },
  { key: '4', label: '4 · Income', leaf: false },
];

const DEPARTMENTS: TreeNode[] = [
  {
    key: 'ops',
    label: 'Operations',
    children: [
      { key: 'log', label: 'Logistics' },
      { key: 'buy', label: 'Purchasing' },
    ],
  },
  {
    key: 'com',
    label: 'Sales',
    children: [
      { key: 'north', label: 'North region' },
      { key: 'south', label: 'South region' },
    ],
  },
  { key: 'hr', label: 'People' },
];

@Component({
  selector: 'showcase-tree',
  imports: [JsonPipe, TreeComponent, TreeSelectComponent, TextFieldComponent, FormField, ShowcaseExample, TranslocoModule],
  template: `
    <div class="w-full space-y-6">
      <div>
        <h1 class="text-xl font-bold _shk-text-surface-800">Tree &amp; Tree select</h1>
        <p class="text-sm _shk-text-surface-400 mt-1">{{ 'treePage.desc' | transloco }}</p>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <showcase-example [title]="'treePage.checkbox' | transloco" [snippets]="snippetsTree">
          <div class="w-full space-y-3">
            <shk-text-field [placeholder]="'treePage.filter' | transloco" [(value)]="filter" />
            <shk-tree [nodes]="accounts" selectionMode="checkbox" [(value)]="checked" [(expandedKeys)]="expanded"
              [filter]="filter()" [loadChildren]="loadIncome" [ariaLabel]="'treePage.accounts' | transloco" />
            <div class="text-sm _shk-text-surface-400">value: <code class="_shk-text-primary">{{ checked() | json }}</code></div>
          </div>
        </showcase-example>
        <showcase-example [title]="'treePage.select' | transloco" [snippets]="snippetsSelect">
          <div class="w-full space-y-4">
            <shk-tree-select [label]="'treePage.department' | transloco" [nodes]="departments" [formField]="f.department" />
            <shk-tree-select [label]="'treePage.areas' | transloco" [nodes]="departments" [multiple]="true" [filter]="true" [(value)]="areas" />
            <div class="text-sm _shk-text-surface-400">
              department: <code class="_shk-text-primary">{{ model().department | json }}</code>,
              areas: <code class="_shk-text-primary">{{ areas() | json }}</code>
            </div>
          </div>
        </showcase-example>
      </div>
    </div>
  `,
})
export class TreePage {
  accounts = ACCOUNTS;
  departments = DEPARTMENTS;
  checked = signal<TreeKey[]>(['100']);
  expanded = signal<readonly TreeKey[]>(['1', '10']);
  filter = signal('');
  areas = signal<TreeKey[]>([]);
  model = signal<{ department: TreeKey | null }>({ department: null });
  f = form(this.model, (p) => required(p.department));

  /** Simulates a server call for the children of a node. */
  loadIncome = (node: TreeNode) =>
    new Promise<TreeNode[]>((resolve) =>
      setTimeout(
        () => resolve([{ key: node.key + '0', label: '40 · Sales' }, { key: node.key + '1', label: '41 · Services' }]),
        700,
      ),
    );

  snippetsTree: ShowcaseSnippet[] = [
    {
      file: 'app.component.ts',
      code: `accounts: TreeNode[] = [
  { key: '1', label: '1 · Assets', children: [ … ] },
  { key: '4', label: '4 · Income', leaf: false },   // loaded on expand
];
loadIncome = (node: TreeNode) => this.api.children(node.key);   // Promise<TreeNode[]>`,
    },
    {
      file: 'app.component.html',
      code: `<shk-tree [nodes]="accounts" selectionMode="checkbox" [(value)]="checked"
  [filter]="filter()" [loadChildren]="loadIncome" ariaLabel="Accounts" />`,
    },
  ];
  snippetsSelect: ShowcaseSnippet[] = [
    {
      file: 'app.component.html',
      code: `<shk-tree-select label="Department" [nodes]="departments" [formField]="f.department" />
<shk-tree-select label="Areas" [nodes]="departments" [multiple]="true" [filter]="true" [(value)]="areas" />`,
    },
  ];
}
