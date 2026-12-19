import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  inject,
  input,
  model,
  output,
  signal,
} from '@angular/core';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type TreeKey = string | number;

/** A node of `shk-tree` / `shk-tree-select`. */
export interface TreeNode<T = any> {
  /** Unique in the whole tree. */
  key: TreeKey;
  label: string;
  /** Registered icon name or `IconNode`. */
  icon?: string | any;
  children?: TreeNode<T>[];
  /** `false` with no `children`: loaded on first expand with `loadChildren`. */
  leaf?: boolean;
  disabled?: boolean;
  /** `false` to only expand/collapse it (single selection). */
  selectable?: boolean;
  data?: T;
}

export type TreeSelectionMode = 'none' | 'single' | 'checkbox';
export type TreeCheckState = 'checked' | 'mixed' | 'unchecked';

/** A visible row. */
interface TreeRow {
  node: TreeNode;
  level: number;
  setSize: number;
  posInSet: number;
  parent: TreeNode | null;
  expandable: boolean;
  expanded: boolean;
}

let nextTreeId = 0;

function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();
}

/**
 * Hierarchy of nodes (categories, departments, chart of accounts) with
 * expand/collapse, single selection or checkboxes, filtering and lazy
 * loading.
 *
 * ```html
 * <shk-tree [nodes]="accounts" selectionMode="checkbox" [(value)]="checked" />
 * ```
 *
 * `value` is the selected key (single) or the checked keys (checkbox: a
 * parent is checked when all its children are; partially shows a dash).
 * Keyboard follows the WAI-ARIA tree pattern: arrows, Home/End, Enter/Space.
 */
@Component({
  selector: 'shk-tree',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  template: `
    <div
      class="shk-tree"
      role="tree"
      [attr.aria-label]="ariaLabel() || null"
      [attr.aria-multiselectable]="selectionMode() === 'checkbox' || null"
      (keydown)="onKeydown($event)"
    >
      @for (row of rows(); track row.node.key) {
        @let node = row.node;
        @let state = checkState(node);
        <div
          class="shk-tree-item"
          role="treeitem"
          [id]="itemId(node)"
          [attr.data-key]="node.key"
          [attr.aria-level]="row.level"
          [attr.aria-setsize]="row.setSize"
          [attr.aria-posinset]="row.posInSet"
          [attr.aria-expanded]="row.expandable ? row.expanded : null"
          [attr.aria-selected]="selectionMode() === 'single' ? isSelected(node) : null"
          [attr.aria-checked]="selectionMode() === 'checkbox' ? (state === 'mixed' ? 'mixed' : state === 'checked') : null"
          [attr.aria-disabled]="node.disabled || null"
          [attr.aria-busy]="loading().has(node.key) || null"
          [tabindex]="node.key === tabStop() ? 0 : -1"
          [class.shk-tree-item-selected]="selectionMode() === 'single' && isSelected(node)"
          [class.shk-tree-item-disabled]="node.disabled"
          [style.padding-left.rem]="0.375 + (row.level - 1) * indent()"
          (click)="onClick(row)"
          (focus)="focusedKey.set(node.key)"
        >
          <span
            class="shk-tree-toggle"
            [class.shk-tree-toggle-open]="row.expanded"
            [class.shk-tree-toggle-hidden]="!row.expandable"
            aria-hidden="true"
            (click)="$event.stopPropagation(); toggle(row)"
          >
            @if (loading().has(node.key)) {
              <span class="shk-tree-spinner"></span>
            } @else {
              <svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6" /></svg>
            }
          </span>
          @if (selectionMode() === 'checkbox') {
            <span
              class="shk-tree-check"
              [class.shk-tree-check-on]="state !== 'unchecked'"
              aria-hidden="true"
            >
              @if (state === 'checked') {
                <svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5" /></svg>
              } @else if (state === 'mixed') {
                <svg viewBox="0 0 24 24"><path d="M5 12h14" /></svg>
              }
            </span>
          }
          @if (node.icon && showIcons()) {
            <svg class="shk-tree-icon" [shkIcon]="iconOf(node)" aria-hidden="true"></svg>
          }
          <span class="shk-tree-label">{{ node.label }}</span>
        </div>
      } @empty {
        <div class="shk-tree-empty">{{ emptyText() }}</div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
      }
      .shk-tree {
        font-size: 0.875rem;
        color: var(--shk-surface-700);
      }
      .shk-tree-item {
        display: flex;
        align-items: center;
        gap: 0.375rem;
        min-height: 2rem;
        padding-right: 0.5rem;
        border-radius: 0.375rem;
        cursor: pointer;
        user-select: none;
      }
      .shk-tree-item:hover {
        background-color: var(--shk-surface-100);
      }
      .shk-tree-item:focus-visible {
        outline: 2px solid var(--shk-primary-500);
        outline-offset: -2px;
      }
      .shk-tree-item-selected {
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-700);
        font-weight: 500;
      }
      .shk-tree-item-selected:hover {
        background-color: var(--shk-primary-100);
      }
      :host-context(.dark) .shk-tree-item-selected,
      :host-context(.dark) .shk-tree-item-selected:hover {
        background-color: var(--shk-surface-200);
        color: var(--shk-primary-300);
      }
      .shk-tree-item-disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .shk-tree-toggle {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 1.25rem;
        height: 1.25rem;
        border-radius: 0.25rem;
        color: var(--shk-surface-500);
      }
      .shk-tree-toggle:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-tree-toggle-hidden {
        visibility: hidden;
      }
      .shk-tree-toggle svg {
        width: 0.875rem;
        height: 0.875rem;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: transform 0.15s ease;
      }
      .shk-tree-toggle-open svg {
        transform: rotate(90deg);
      }
      .shk-tree-spinner {
        width: 0.75rem;
        height: 0.75rem;
        border: 2px solid var(--shk-surface-300);
        border-top-color: var(--shk-primary-500);
        border-radius: 9999px;
        animation: shk-tree-spin 0.7s linear infinite;
      }
      @keyframes shk-tree-spin {
        to {
          transform: rotate(360deg);
        }
      }
      .shk-tree-check {
        display: inline-flex;
        flex-shrink: 0;
        align-items: center;
        justify-content: center;
        width: 1rem;
        height: 1rem;
        box-sizing: border-box;
        border: 1.5px solid var(--shk-surface-300);
        border-radius: 0.25rem;
        background-color: var(--shk-surface-50);
        color: #ffffff;
      }
      .shk-tree-check-on {
        border-color: var(--shk-primary-600);
        background-color: var(--shk-primary-600);
      }
      .shk-tree-check svg {
        width: 0.75rem;
        height: 0.75rem;
        fill: none;
        stroke: currentColor;
        stroke-width: 3;
        stroke-linecap: round;
        stroke-linejoin: round;
      }
      .shk-tree-icon {
        flex-shrink: 0;
        width: 1rem;
        height: 1rem;
        color: var(--shk-surface-500);
      }
      .shk-tree-label {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-tree-empty {
        padding: 0.75rem;
        color: var(--shk-surface-500);
      }
    `,
  ],
})
export class TreeComponent {
  private readonly labels = inject(ShkLabels);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  nodes = input<readonly TreeNode[]>([]);
  selectionMode = input<TreeSelectionMode>('single');
  /** Selected key (single) or checked keys (checkbox). Two-way bindable. */
  value = model<any>(null);
  /** Keys of the expanded nodes. Two-way bindable. */
  expandedKeys = model<readonly TreeKey[]>([]);
  /** Shows only nodes whose label contains it (accents and case ignored), and their parents. */
  filter = input<string>('');
  /** Loads the children of a node with `leaf: false` and no `children`. */
  loadChildren = input<((node: TreeNode) => Promise<TreeNode[]>) | null>(null);
  ariaLabel = input<string>('');
  showIcons = input<boolean>(true);
  /** Indentation per level, in rem. */
  indent = input<number>(1.25);
  /** Text when there are no nodes (or none matches the filter). */
  emptyMessage = input<string>('');

  /** Emitted when a node is selected (single) or toggled (checkbox). */
  nodeSelect = output<TreeNode>();
  nodeExpand = output<TreeNode>();
  nodeCollapse = output<TreeNode>();

  private readonly uid = ++nextTreeId;
  /** Children loaded with `loadChildren`, by parent key. */
  private readonly loaded = signal<ReadonlyMap<TreeKey, TreeNode[]>>(new Map());
  protected readonly loading = signal<ReadonlySet<TreeKey>>(new Set());
  protected readonly focusedKey = signal<TreeKey | null>(null);

  protected readonly emptyText = computed(
    () => this.emptyMessage() || this.labels.t('common.no_records'),
  );

  private readonly expandedSet = computed(() => new Set(this.expandedKeys()));
  private readonly checkedSet = computed(
    () => new Set<TreeKey>(Array.isArray(this.value()) ? this.value() : []),
  );

  /** Keys that match the filter or have a matching descendant; `null` without filter. */
  private readonly filterHits = computed<ReadonlySet<TreeKey> | null>(() => {
    const query = normalizeText(this.filter().trim());
    if (!query) return null;
    const hits = new Set<TreeKey>();
    const walk = (nodes: readonly TreeNode[]): boolean => {
      let any = false;
      for (const n of nodes) {
        const inChildren = walk(this.childrenOf(n));
        if (inChildren || normalizeText(n.label).includes(query)) {
          hits.add(n.key);
          any = true;
        }
      }
      return any;
    };
    walk(this.nodes());
    return hits;
  });

  /** Visible rows in order (expanded branches, filter applied). */
  protected readonly rows = computed<TreeRow[]>(() => {
    const rows: TreeRow[] = [];
    const hits = this.filterHits();
    const expanded = this.expandedSet();
    const walk = (nodes: readonly TreeNode[], level: number, parent: TreeNode | null) => {
      const shown = hits ? nodes.filter((n) => hits.has(n.key)) : nodes;
      shown.forEach((node, i) => {
        const expandable = this.isExpandable(node);
        // While filtering, branches with matches open by themselves.
        const open = expandable && (expanded.has(node.key) || (!!hits && this.childrenOf(node).some((c) => hits.has(c.key))));
        rows.push({ node, level, setSize: shown.length, posInSet: i + 1, parent, expandable, expanded: open });
        if (open) walk(this.childrenOf(node), level + 1, node);
      });
    };
    walk(this.nodes(), 1, null);
    return rows;
  });

  /** Check state of every node (checkbox mode), from the leaves up. */
  private readonly checkStates = computed(() => {
    const states = new Map<TreeKey, TreeCheckState>();
    if (this.selectionMode() !== 'checkbox') return states;
    const checked = this.checkedSet();
    const walk = (node: TreeNode): TreeCheckState => {
      const children = this.childrenOf(node).map(walk);
      let state: TreeCheckState;
      if (!children.length) state = checked.has(node.key) ? 'checked' : 'unchecked';
      else if (children.every((s) => s === 'checked')) state = 'checked';
      else if (children.every((s) => s === 'unchecked')) state = 'unchecked';
      else state = 'mixed';
      states.set(node.key, state);
      return state;
    };
    this.nodes().forEach(walk);
    return states;
  });

  /** Row that takes the Tab stop: focused, selected, or first. */
  protected readonly tabStop = computed(() => {
    const rows = this.rows();
    const keys = rows.map((r) => r.node.key);
    const focused = this.focusedKey();
    if (focused !== null && keys.includes(focused)) return focused;
    const selected = this.selectionMode() === 'single' ? this.value() : null;
    if (selected !== null && keys.includes(selected)) return selected;
    return rows[0]?.node.key ?? null;
  });

  protected itemId(node: TreeNode): string {
    // Other characters are encoded, so two keys never give the same id.
    const safe = String(node.key).replace(/[^\w-]/g, (c) => `_${c.codePointAt(0)!.toString(16)}_`);
    return `shk-tree-${this.uid}-${safe}`;
  }

  protected iconOf(node: TreeNode) {
    return getIcon(node.icon);
  }

  protected isSelected(node: TreeNode): boolean {
    return this.value() === node.key;
  }

  checkState(node: TreeNode): TreeCheckState {
    return this.checkStates().get(node.key) ?? 'unchecked';
  }

  /** Children known for a node (given or loaded). */
  childrenOf(node: TreeNode): readonly TreeNode[] {
    return node.children ?? this.loaded().get(node.key) ?? [];
  }

  /** Moves the focus to the row that has the Tab stop. */
  focus(): void {
    const key = this.tabStop();
    if (key === null) return;
    this.rowElement(key)?.focus();
  }

  protected onClick(row: TreeRow): void {
    const node = row.node;
    this.focusedKey.set(node.key);
    if (node.disabled) return;
    switch (this.selectionMode()) {
      case 'checkbox':
        this.toggleCheck(node);
        break;
      case 'single':
        if (node.selectable === false) this.toggle(row);
        else this.select(node);
        break;
      default:
        this.toggle(row);
    }
  }

  protected toggle(row: TreeRow): void {
    if (!row.expandable) return;
    if (row.expanded) this.collapse(row.node);
    else void this.expand(row.node);
  }

  async expand(node: TreeNode): Promise<void> {
    if (!this.expandedSet().has(node.key)) {
      this.expandedKeys.set([...this.expandedKeys(), node.key]);
      this.nodeExpand.emit(node);
    }
    const load = this.loadChildren();
    if (!load || node.children || this.loaded().has(node.key) || node.leaf !== false) return;
    if (this.loading().has(node.key)) return;
    this.loading.update((s) => new Set(s).add(node.key));
    try {
      const children = await load(node);
      this.loaded.update((m) => new Map(m).set(node.key, children ?? []));
      // A checked parent passes its check to the new children.
      if (this.selectionMode() === 'checkbox' && this.checkedSet().has(node.key)) {
        this.value.set(this.normalize(new Set([...this.checkedSet(), ...(children ?? []).map((c) => c.key)])));
      }
    } finally {
      this.loading.update((s) => {
        const next = new Set(s);
        next.delete(node.key);
        return next;
      });
    }
  }

  collapse(node: TreeNode): void {
    if (!this.expandedSet().has(node.key)) return;
    this.expandedKeys.set(this.expandedKeys().filter((k) => k !== node.key));
    this.nodeCollapse.emit(node);
  }

  private select(node: TreeNode): void {
    this.value.set(node.key);
    this.nodeSelect.emit(node);
  }

  private toggleCheck(node: TreeNode): void {
    const turnOn = this.checkState(node) !== 'checked';
    const next = new Set(this.checkedSet());
    const visit = (n: TreeNode) => {
      if (n.disabled && n !== node) return;
      if (turnOn) next.add(n.key);
      else next.delete(n.key);
      this.childrenOf(n).forEach(visit);
    };
    visit(node);
    this.value.set(this.normalize(next));
    this.nodeSelect.emit(node);
  }

  /**
   * Checked keys in tree order, parents included only when all their
   * children are checked.
   */
  private normalize(set: Set<TreeKey>): TreeKey[] {
    const out: TreeKey[] = [];
    const walk = (node: TreeNode): boolean => {
      const children = this.childrenOf(node);
      const index = out.length;
      let on: boolean;
      if (!children.length) on = set.has(node.key);
      else {
        const states = children.map(walk);
        on = states.every(Boolean);
      }
      if (on) out.splice(index, 0, node.key);
      return on;
    };
    this.nodes().forEach(walk);
    return out;
  }

  protected onKeydown(event: KeyboardEvent): void {
    const rows = this.rows();
    const current = (event.target as HTMLElement).closest('[role="treeitem"]');
    const i = rows.findIndex((r) => this.itemId(r.node) === current?.id);
    if (i < 0) return;
    const row = rows[i];
    let target: number | null = null;
    switch (event.key) {
      case 'ArrowDown':
        target = Math.min(i + 1, rows.length - 1);
        break;
      case 'ArrowUp':
        target = Math.max(i - 1, 0);
        break;
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = rows.length - 1;
        break;
      case 'ArrowRight':
        if (row.expandable && !row.expanded) void this.expand(row.node);
        else if (row.expanded && rows[i + 1]?.parent === row.node) target = i + 1;
        break;
      case 'ArrowLeft':
        if (row.expanded) this.collapse(row.node);
        else if (row.parent) target = rows.findIndex((r) => r.node === row.parent);
        break;
      case 'Enter':
      case ' ':
        this.onClick(row);
        break;
      default:
        return;
    }
    event.preventDefault();
    if (target !== null && target >= 0) {
      const key = rows[target].node.key;
      this.focusedKey.set(key);
      this.rowElement(key)?.focus();
    }
  }

  private rowElement(key: TreeKey): HTMLElement | null {
    const rows = this.rows();
    const row = rows.find((r) => r.node.key === key);
    return row ? this.host.nativeElement.querySelector<HTMLElement>(`[id="${this.itemId(row.node)}"]`) : null;
  }

  private isExpandable(node: TreeNode): boolean {
    if (node.children) return node.children.length > 0;
    const loaded = this.loaded().get(node.key);
    if (loaded) return loaded.length > 0;
    return node.leaf === false && !!this.loadChildren();
  }
}
