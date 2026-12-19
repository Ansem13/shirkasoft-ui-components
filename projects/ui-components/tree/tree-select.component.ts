import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  computed,
  forwardRef,
  inject,
  Injector,
  input,
  model,
  signal,
  viewChild,
} from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { PortalDirective, SHK_FIELD_STYLES, ShkValueControl } from 'shirkasoft-ui-components/utils';
import { TreeComponent, type TreeKey, type TreeNode } from './tree.component';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

let nextTreeSelectId = 0;

/**
 * Select whose options are a tree: pick a category, a department, an
 * account. Single selection, or several with `multiple` (checkboxes).
 *
 * ```html
 * <shk-tree-select label="Category" [nodes]="categories" [formField]="f.category" />
 * <shk-tree-select label="Areas" [nodes]="areas" [multiple]="true" [filter]="true" [(value)]="areas" />
 * ```
 *
 * The value is the selected key, or the checked keys with `multiple`.
 */
@Component({
  selector: 'shk-tree-select',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TreeComponent, PortalDirective],
  providers: [{ provide: NG_VALUE_ACCESSOR, useExisting: forwardRef(() => TreeSelectComponent), multi: true }],
  host: {
    '(document:pointerdown)': 'onOutside($event)',
    '(window:resize)': 'reposition()',
  },
  template: `
    @if (label()) {
      <label class="shk-field-label" [id]="labelId" [for]="triggerId">
        {{ label() }}
        @if (required()) {
          <span class="shk-field-required" aria-hidden="true">*</span>
        }
      </label>
    }
    <button
      #trigger
      type="button"
      class="shk-control shk-field-box shk-tree-select-trigger"
      role="combobox"
      aria-haspopup="tree"
      [id]="triggerId"
      [class.open]="open()"
      [class.shk-control-disabled]="isDisabled()"
      [disabled]="isDisabled()"
      [attr.aria-expanded]="open()"
      [attr.aria-controls]="open() ? panelId : null"
      [attr.aria-label]="!label() ? ariaLabel() || null : null"
      [attr.aria-invalid]="!!errorText() || null"
      [attr.aria-required]="required() || null"
      (click)="toggle()"
      (keydown)="onTriggerKeydown($event)"
      (blur)="onBlur($event)"
    >
      <span class="shk-tree-select-value" [class.shk-tree-select-placeholder]="!display()">
        {{ display() || placeholderText() }}
      </span>
      <svg class="shk-tree-select-caret" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    </button>
    @if (open()) {
      <div
        #panel
        shkPortal
        class="shk-tree-select-panel"
        [id]="panelId"
        [style.top.px]="position().top"
        [style.left.px]="position().left"
        [style.min-width.px]="position().width"
        (keydown)="onPanelKeydown($event)"
        (focusout)="onBlur($event)"
      >
        @if (filter()) {
          <input
            #search
            class="shk-tree-select-search"
            type="search"
            [attr.aria-label]="searchLabel()"
            [placeholder]="searchLabel()"
            [value]="query()"
            (input)="query.set($any($event.target).value)"
            (keydown.arrowdown)="$event.preventDefault(); tree.focus()"
          />
        }
        <shk-tree
          #tree
          [nodes]="nodes()"
          [selectionMode]="multiple() ? 'checkbox' : 'single'"
          [value]="value()"
          (valueChange)="onTreeValue($event)"
          [(expandedKeys)]="expandedKeys"
          [filter]="query()"
          [loadChildren]="loadChildren()"
          [ariaLabel]="label() || ariaLabel()"
        />
      </div>
    }
    @if (errorText(); as e) {
      <p class="shk-field-error" role="alert">{{ e }}</p>
    } @else if (hint()) {
      <p class="shk-field-hint">{{ hint() }}</p>
    }
  `,
  styles: [
    SHK_FIELD_STYLES +
      `
      :host {
        display: block;
      }
      .shk-tree-select-trigger {
        justify-content: space-between;
        gap: 0.5rem;
        padding: 0.5rem 0.75rem;
        font: inherit;
        font-size: 0.875rem;
        text-align: left;
        cursor: pointer;
      }
      .shk-tree-select-trigger:focus-visible,
      .shk-tree-select-trigger.open {
        outline: none;
        border-color: var(--shk-primary-500);
        box-shadow: 0 0 0 3px var(--shk-ring);
      }
      .shk-tree-select-trigger:disabled {
        cursor: not-allowed;
      }
      .shk-tree-select-value {
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-tree-select-placeholder {
        color: var(--shk-surface-500);
      }
      .shk-tree-select-caret {
        flex-shrink: 0;
        width: 1rem;
        height: 1rem;
        fill: none;
        stroke: var(--shk-surface-500);
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        transition: transform 0.15s ease;
      }
      .open .shk-tree-select-caret {
        transform: rotate(180deg);
      }
      .shk-tree-select-panel {
        position: fixed;
        z-index: 9999;
        box-sizing: border-box;
        max-height: 20rem;
        max-width: calc(100vw - 16px);
        padding: 0.25rem;
        overflow-y: auto;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.625rem;
        background-color: var(--shk-surface-50);
        box-shadow:
          0 10px 24px -6px rgba(0, 0, 0, 0.12),
          0 4px 8px -4px rgba(0, 0, 0, 0.06);
      }
      /* Portaled to <body>: :host-context() does not reach it, so .dark too. */
      :host-context(.dark) .shk-tree-select-panel,
      .dark .shk-tree-select-panel,
      .shk-tree-select-panel.dark {
        background-color: var(--shk-surface-100);
      }
      .shk-tree-select-search {
        display: block;
        width: 100%;
        box-sizing: border-box;
        margin-bottom: 0.25rem;
        padding: 0.4375rem 0.625rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.375rem;
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-700);
        font: inherit;
        font-size: 0.875rem;
      }
      .shk-tree-select-search:focus {
        outline: none;
        border-color: var(--shk-primary-500);
        box-shadow: 0 0 0 3px var(--shk-ring);
      }
    `,
  ],
})
export class TreeSelectComponent extends ShkValueControl<any> {
  private readonly labels = inject(ShkLabels);
  private readonly injector = inject(Injector);

  /** Selected key, or checked keys with `multiple`. */
  value = model<any>(null);
  nodes = input<readonly TreeNode[]>([]);
  /** Several nodes with checkboxes; the value is an array of keys. */
  multiple = input<boolean>(false);
  /** Search box over the tree. */
  filter = input<boolean>(false);
  placeholder = input<string>('');
  loadChildren = input<((node: TreeNode) => Promise<TreeNode[]>) | null>(null);
  /** Labels shown in the field before "+N" with `multiple`. */
  maxLabels = input<number>(2);

  protected readonly triggerId = `shk-tree-select-${++nextTreeSelectId}`;
  protected readonly labelId = `${this.triggerId}-label`;
  protected readonly panelId = `${this.triggerId}-panel`;
  protected readonly open = signal(false);
  protected readonly query = signal('');
  protected readonly expandedKeys = signal<readonly TreeKey[]>([]);
  protected readonly position = signal({ top: 0, left: 0, width: 0 });
  private readonly trigger = viewChild.required<ElementRef<HTMLButtonElement>>('trigger');
  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private readonly tree = viewChild<TreeComponent>('tree');
  private readonly search = viewChild<ElementRef<HTMLInputElement>>('search');

  protected readonly searchLabel = computed(() => this.labels.t('treeSelect.search'));
  protected readonly placeholderText = computed(
    () => this.placeholder() || this.labels.t('treeSelect.placeholder'),
  );

  /** Label of every node by key (given nodes only). */
  private readonly labelsByKey = computed(() => {
    const map = new Map<TreeKey, string>();
    const walk = (nodes: readonly TreeNode[]) =>
      nodes.forEach((n) => {
        map.set(n.key, n.label);
        if (n.children) walk(n.children);
      });
    walk(this.nodes());
    return map;
  });

  protected readonly display = computed(() => {
    const v = this.value();
    const names = this.labelsByKey();
    if (!this.multiple()) return v === null || v === undefined ? '' : (names.get(v) ?? String(v));
    const keys: TreeKey[] = Array.isArray(v) ? v : [];
    // Only the topmost checked nodes: a checked parent stands for its children.
    const checked = new Set(keys);
    const shown = keys.filter((k) => !this.hasCheckedAncestor(k, checked));
    if (!shown.length) return '';
    const max = Math.max(1, this.maxLabels());
    if (shown.length > max) {
      const first = shown.slice(0, max).map((k) => names.get(k) ?? String(k));
      return `${first.join(', ')} +${shown.length - max}`;
    }
    return shown.map((k) => names.get(k) ?? String(k)).join(', ');
  });

  toggle(): void {
    if (this.open()) this.close(false);
    else this.show();
  }

  protected show(): void {
    if (this.isDisabled() || this.readonly()) return;
    this.reposition();
    this.open.set(true);
    afterNextRender(
      () => {
        this.reposition();
        if (this.search()) this.search()!.nativeElement.focus();
        else this.tree()?.focus();
      },
      { injector: this.injector },
    );
  }

  protected close(focusTrigger: boolean): void {
    if (!this.open()) return;
    this.open.set(false);
    this.query.set('');
    if (focusTrigger) this.trigger().nativeElement.focus();
  }

  protected onTreeValue(value: any): void {
    this.commit(value);
    if (!this.multiple()) this.close(true);
  }

  protected onTriggerKeydown(event: KeyboardEvent): void {
    if (['ArrowDown', 'ArrowUp'].includes(event.key) && !this.open()) {
      event.preventDefault();
      this.show();
    } else if (event.key === 'Escape' && this.open()) {
      event.preventDefault();
      this.close(true);
    }
  }

  /** Escape closes the panel only (not a modal or drawer around it). */
  protected onPanelKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      event.preventDefault();
      event.stopPropagation();
      this.close(true);
    } else if (event.key === 'Tab') {
      this.close(false);
    }
  }

  protected onOutside(event: Event): void {
    if (!this.open()) return;
    const target = event.target as Node;
    if (this.trigger().nativeElement.contains(target)) return;
    if (this.panel()?.nativeElement.contains(target)) return;
    this.close(false);
  }

  /** Touched when the focus leaves both the field and its panel. */
  protected onBlur(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    const inside =
      !!next && (this.trigger().nativeElement.contains(next) || !!this.panel()?.nativeElement.contains(next));
    if (!inside) this.markTouched();
  }

  protected reposition(): void {
    const rect = this.trigger().nativeElement.getBoundingClientRect();
    this.position.set({ top: rect.bottom + 4, left: rect.left, width: rect.width });
  }

  /** Parent key of every node (given nodes only). */
  private readonly parentOf = computed(() => {
    const map = new Map<TreeKey, TreeKey>();
    const walk = (nodes: readonly TreeNode[], parent: TreeKey | null) =>
      nodes.forEach((n) => {
        if (parent !== null) map.set(n.key, parent);
        if (n.children) walk(n.children, n.key);
      });
    walk(this.nodes(), null);
    return map;
  });

  private hasCheckedAncestor(key: TreeKey, checked: Set<TreeKey>): boolean {
    const parentOf = this.parentOf();
    let p = parentOf.get(key);
    while (p !== undefined) {
      if (checked.has(p)) return true;
      p = parentOf.get(p);
    }
    return false;
  }
}
