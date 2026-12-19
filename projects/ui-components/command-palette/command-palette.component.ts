import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  Injectable,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { PortalDirective, ShkFocusTrapDirective, getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** An entry of the command palette. */
export interface ShkCommand {
  /** Unique id. */
  id: string;
  label: string;
  /** Section title; commands are grouped by it, in order of appearance. */
  group?: string;
  /** Short text on the right (e.g. a path or a description). */
  description?: string;
  /** Registered icon name or `IconNode`. */
  icon?: string | any;
  /** Extra words that also find it (synonyms, other languages). */
  keywords?: readonly string[];
  /** Shortcut shown as a hint, e.g. `'Ctrl+N'` (it is not bound). */
  shortcut?: string;
  disabled?: boolean;
  /** Route to navigate to when chosen. */
  route?: string | readonly unknown[];
  /** Runs when chosen (after navigating, when there is a `route`). */
  action?: () => void;
}

/**
 * Registry of the command palette. Features register their commands while
 * they are active and the palette shows all of them.
 *
 * ```ts
 * const unregister = inject(ShkCommandPaletteService).register([
 *   { id: 'new-invoice', label: 'New invoice', group: 'Invoices', action: () => this.create() },
 * ]);
 * inject(DestroyRef).onDestroy(unregister);
 * ```
 */
@Injectable({ providedIn: 'root' })
export class ShkCommandPaletteService {
  private readonly sets = signal<ReadonlyArray<readonly ShkCommand[]>>([]);
  private readonly openState = signal(false);

  /** All registered commands, in registration order. */
  readonly commands = computed(() => this.sets().flat());
  /** Whether the palette is open. */
  readonly isOpen = this.openState.asReadonly();

  /** Adds commands; call the returned function to remove them. */
  register(commands: readonly ShkCommand[]): () => void {
    const set = [...commands];
    this.sets.update((s) => [...s, set]);
    return () => this.sets.update((s) => s.filter((x) => x !== set));
  }

  open(): void {
    this.openState.set(true);
  }
  close(): void {
    this.openState.set(false);
  }
  toggle(): void {
    this.openState.update((v) => !v);
  }
}

function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLocaleLowerCase();
}

/** Whether every word of the query appears in the command's texts. */
export function matchesCommand(command: ShkCommand, query: string): boolean {
  const words = normalize(query).split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const haystack = normalize(
    [command.label, command.group ?? '', command.description ?? '', ...(command.keywords ?? [])].join(' '),
  );
  return words.every((w) => haystack.includes(w));
}

let nextPaletteId = 0;

/**
 * Searchable list of actions and pages opened with a shortcut (Ctrl+K /
 * ⌘K by default). Put it once in the app shell.
 *
 * ```html
 * <shk-command-palette [commands]="navigation" />
 * ```
 *
 * Commands come from `commands` and from `ShkCommandPaletteService.register`.
 * Arrow keys move, Enter runs, Escape closes; the focus returns to where it
 * was.
 */
@Component({
  selector: 'shk-command-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective, PortalDirective, ShkFocusTrapDirective],
  host: { '(document:keydown)': 'onHotkey($event)' },
  template: `
    @if (service.isOpen()) {
      <div shkPortal class="shk-cmd-root">
        <div class="shk-cmd-backdrop" aria-hidden="true" (click)="close()"></div>
        <div
          class="shk-cmd-panel"
          shkFocusTrap
          role="dialog"
          aria-modal="true"
          [attr.aria-label]="dialogLabel()"
          (keydown)="onKeydown($event)"
        >
          <div class="shk-cmd-search">
            <svg class="shk-cmd-search-icon" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              #search
              class="shk-cmd-input"
              type="text"
              role="combobox"
              autocomplete="off"
              spellcheck="false"
              aria-autocomplete="list"
              aria-expanded="true"
              autofocus
              [attr.aria-controls]="listId"
              [attr.aria-activedescendant]="activeId()"
              [attr.aria-label]="dialogLabel()"
              [placeholder]="placeholderText()"
              [value]="query()"
              (input)="onInput($event)"
            />
            <kbd class="shk-cmd-kbd" aria-hidden="true">Esc</kbd>
          </div>
          <div class="shk-cmd-list" role="listbox" [id]="listId" [attr.aria-label]="dialogLabel()">
            @for (group of groups(); track group.name) {
              <div role="group" [attr.aria-labelledby]="group.name ? groupId(group.name) : null">
                @if (group.name) {
                  <div class="shk-cmd-group" [id]="groupId(group.name)" role="presentation">{{ group.name }}</div>
                }
                @for (item of group.items; track item.command.id) {
                  @let c = item.command;
                  <div
                    class="shk-cmd-option"
                    role="option"
                    [id]="optionId(item.index)"
                    [class.shk-cmd-option-active]="item.index === active()"
                    [class.shk-cmd-option-disabled]="c.disabled"
                    [attr.aria-selected]="item.index === active()"
                    [attr.aria-disabled]="c.disabled || null"
                    (mousemove)="active.set(item.index)"
                    (click)="run(item.index)"
                  >
                    @if (c.icon) {
                      <svg class="shk-cmd-icon" [shkIcon]="iconOf(c.icon)" aria-hidden="true"></svg>
                    }
                    <span class="shk-cmd-label">{{ c.label }}</span>
                    @if (c.description) {
                      <span class="shk-cmd-description">{{ c.description }}</span>
                    }
                    @if (c.shortcut) {
                      <kbd class="shk-cmd-kbd">{{ c.shortcut }}</kbd>
                    }
                  </div>
                }
              </div>
            } @empty {
              <div class="shk-cmd-empty" role="status">{{ emptyText() }}</div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .shk-cmd-root {
        position: fixed;
        inset: 0;
        z-index: 60;
        display: flex;
        justify-content: center;
        align-items: flex-start;
        padding: 12vh 1rem 1rem;
      }
      .shk-cmd-backdrop {
        position: absolute;
        inset: 0;
        background-color: rgb(0 0 0 / 0.4);
        animation: shk-cmd-fade 0.15s ease;
      }
      .shk-cmd-panel {
        position: relative;
        display: flex;
        flex-direction: column;
        width: 100%;
        max-width: 38rem;
        max-height: 70vh;
        overflow: hidden;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.875rem;
        background-color: #ffffff;
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.35);
        animation: shk-cmd-in 0.16s cubic-bezier(0.21, 1.02, 0.73, 1);
      }
      /* Portaled to <body>: :host-context() does not reach it, so .dark too. */
      :host-context(.dark) .shk-cmd-panel,
      .dark .shk-cmd-panel {
        background-color: var(--shk-surface-100);
        box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.8);
      }
      .shk-cmd-panel:focus {
        outline: none;
      }
      .shk-cmd-search {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        padding: 0 1rem;
        border-bottom: 1px solid var(--shk-surface-200);
      }
      .shk-cmd-search-icon {
        flex-shrink: 0;
        width: 1.125rem;
        height: 1.125rem;
        fill: none;
        stroke: var(--shk-surface-400);
        stroke-width: 2;
        stroke-linecap: round;
      }
      .shk-cmd-input {
        flex: 1;
        min-width: 0;
        height: 3.25rem;
        border: 0;
        background: transparent;
        color: var(--shk-surface-900);
        font: inherit;
        font-size: 1rem;
        outline: none;
      }
      .shk-cmd-input::placeholder {
        color: var(--shk-surface-500);
      }
      .shk-cmd-list {
        overflow-y: auto;
        padding: 0.375rem;
        overscroll-behavior: contain;
      }
      .shk-cmd-group {
        padding: 0.5rem 0.625rem 0.25rem;
        font-size: 0.6875rem;
        font-weight: 600;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        color: var(--shk-surface-500);
      }
      .shk-cmd-option {
        display: flex;
        align-items: center;
        gap: 0.625rem;
        padding: 0.5625rem 0.625rem;
        border-radius: 0.5rem;
        font-size: 0.875rem;
        color: var(--shk-surface-700);
        cursor: pointer;
      }
      .shk-cmd-option-active {
        background-color: var(--shk-primary-50);
        color: var(--shk-primary-800);
      }
      /* Portaled to <body>: :host-context() does not reach it, so .dark too. */
      :host-context(.dark) .shk-cmd-option-active,
      .dark .shk-cmd-option-active {
        background-color: var(--shk-surface-200);
        color: var(--shk-primary-300);
      }
      .shk-cmd-option-disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
      .shk-cmd-icon {
        flex-shrink: 0;
        width: 1rem;
        height: 1rem;
        opacity: 0.75;
      }
      .shk-cmd-label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .shk-cmd-description {
        flex-shrink: 0;
        max-width: 40%;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        font-size: 0.75rem;
        color: var(--shk-surface-500);
      }
      .shk-cmd-kbd {
        flex-shrink: 0;
        padding: 0.0625rem 0.375rem;
        border: 1px solid var(--shk-surface-200);
        border-radius: 0.3125rem;
        background-color: var(--shk-surface-50);
        color: var(--shk-surface-500);
        font-family: inherit;
        font-size: 0.6875rem;
      }
      .shk-cmd-empty {
        padding: 1.5rem;
        text-align: center;
        font-size: 0.875rem;
        color: var(--shk-surface-500);
      }
      @keyframes shk-cmd-fade {
        from {
          opacity: 0;
        }
      }
      @keyframes shk-cmd-in {
        from {
          opacity: 0;
          transform: scale(0.98) translateY(-6px);
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .shk-cmd-panel,
        .shk-cmd-backdrop {
          animation: none;
        }
      }
    `,
  ],
})
export class CommandPaletteComponent {
  protected readonly service = inject(ShkCommandPaletteService);
  private readonly labels = inject(ShkLabels);
  private readonly router = inject(Router, { optional: true });
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Commands always available (e.g. the app navigation). */
  commands = input<readonly ShkCommand[]>([]);
  /** Shortcut: `mod` is Ctrl, or ⌘ on Apple devices; empty disables it. */
  hotkey = input<string>('mod+k');
  placeholder = input<string>('');
  /** Text when nothing matches. */
  emptyMessage = input<string>('');
  /** Most results shown. */
  limit = input<number>(50);

  private readonly uid = ++nextPaletteId;
  protected readonly listId = `shk-cmd-${this.uid}-list`;
  protected readonly query = signal('');
  protected readonly active = signal(0);
  private readonly search = viewChild<ElementRef<HTMLInputElement>>('search');

  protected readonly dialogLabel = computed(() => this.labels.t('commandPalette.label'));
  protected readonly placeholderText = computed(
    () => this.placeholder() || this.labels.t('commandPalette.placeholder'),
  );
  protected readonly emptyText = computed(
    () => this.emptyMessage() || this.labels.t('commandPalette.empty'),
  );

  /** Matching commands, in display order (grouped). */
  private readonly results = computed(() => {
    const query = this.query();
    const all = [...this.commands(), ...this.service.commands()].filter((c) => matchesCommand(c, query));
    const order: string[] = [];
    for (const c of all) if (!order.includes(c.group ?? '')) order.push(c.group ?? '');
    return order.flatMap((g) => all.filter((c) => (c.group ?? '') === g)).slice(0, Math.max(1, this.limit()));
  });

  protected readonly groups = computed(() => {
    const groups: { name: string; items: { command: ShkCommand; index: number }[] }[] = [];
    this.results().forEach((command, index) => {
      const name = command.group ?? '';
      let group = groups.find((g) => g.name === name);
      if (!group) groups.push((group = { name, items: [] }));
      group.items.push({ command, index });
    });
    return groups;
  });

  protected readonly activeId = computed(() =>
    this.results().length ? this.optionId(this.active()) : null,
  );

  constructor() {
    // Opened from here or from the service: always starts empty.
    effect(() => {
      if (!this.service.isOpen()) return;
      untracked(() => {
        this.query.set('');
        this.active.set(this.firstEnabled(0, 1));
      });
    });
    inject(DestroyRef).onDestroy(() => this.service.close());
  }

  open(): void {
    this.service.open();
  }

  close(): void {
    this.service.close();
  }

  protected optionId(index: number): string {
    return `shk-cmd-${this.uid}-option-${index}`;
  }

  protected groupId(name: string): string {
    return `shk-cmd-${this.uid}-group-${encodeURIComponent(name).replace(/%/g, '_')}`;
  }

  protected iconOf(icon: any) {
    return getIcon(icon);
  }

  protected onHotkey(event: KeyboardEvent): void {
    if (!this.hotkey() || !this.matchesHotkey(event)) return;
    event.preventDefault();
    if (this.service.isOpen()) this.close();
    else this.open();
  }

  protected onInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.active.set(this.firstEnabled(0, 1));
  }

  protected onKeydown(event: KeyboardEvent): void {
    const count = this.results().length;
    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        if (count) this.active.set(this.firstEnabled((this.active() + 1) % count, 1));
        break;
      case 'ArrowUp':
        event.preventDefault();
        if (count) this.active.set(this.firstEnabled((this.active() - 1 + count) % count, -1));
        break;
      case 'Home':
      case 'End':
        if (event.target === this.search()?.nativeElement && !event.ctrlKey) return;
        event.preventDefault();
        if (count) this.active.set(this.firstEnabled(event.key === 'Home' ? 0 : count - 1, event.key === 'Home' ? 1 : -1));
        break;
      case 'Enter':
        event.preventDefault();
        this.run(this.active());
        break;
      case 'Escape':
        event.preventDefault();
        event.stopPropagation();
        this.close();
        break;
      default:
        return;
    }
    this.scrollActive();
  }

  /** Runs the command at `index` of the results and closes. */
  protected run(index: number): void {
    const command = this.results()[index];
    if (!command || command.disabled) return;
    this.close();
    if (command.route !== undefined && this.router) {
      const commands = typeof command.route === 'string' ? [command.route] : [...command.route];
      void this.router.navigate(commands).then(() => command.action?.());
    } else {
      command.action?.();
    }
  }

  private firstEnabled(from: number, step: 1 | -1): number {
    const list = this.results();
    for (let k = 0; k < list.length; k++) {
      const i = (((from + step * k) % list.length) + list.length) % list.length;
      if (!list[i].disabled) return i;
    }
    return 0;
  }

  private scrollActive(): void {
    queueMicrotask(() => {
      const id = this.activeId();
      if (!id) return;
      this.host.nativeElement.ownerDocument
        .getElementById(id)
        ?.scrollIntoView?.({ block: 'nearest' });
    });
  }

  private matchesHotkey(event: KeyboardEvent): boolean {
    const parts = this.hotkey().toLowerCase().split('+');
    const key = parts.pop();
    if (!key || event.key.toLowerCase() !== key) return false;
    const apple = /mac|iphone|ipad/i.test(globalThis.navigator?.platform ?? '');
    const wantCtrl = parts.includes('ctrl') || (parts.includes('mod') && !apple);
    const wantMeta = parts.includes('meta') || (parts.includes('mod') && apple);
    return (
      event.ctrlKey === wantCtrl &&
      event.metaKey === wantMeta &&
      event.shiftKey === parts.includes('shift') &&
      event.altKey === parts.includes('alt')
    );
  }
}
