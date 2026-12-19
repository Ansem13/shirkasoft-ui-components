import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { ShkLabels } from 'shirkasoft-ui-components/config';
import { ShkIconDirective } from 'shirkasoft-ui-components/icons';
import { getIcon } from 'shirkasoft-ui-components/utils';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

export type AvatarSize = 'small' | 'medium' | 'large' | 'xlarge';
export type AvatarShape = 'circle' | 'square';

/** One person in an `shk-avatar-group`. */
export interface AvatarItem {
  /** Full name: initials, color and accessible name come from it. */
  name: string;
  /** Picture URL; the initials are shown when missing or broken. */
  image?: string;
}

/** Soft background/text pairs picked from the name, so a person keeps a color. */
const TONES = ['primary', 'info', 'success', 'warning', 'error', 'surface'] as const;

/** Up to two initials: first letters of the first and last words. */
export function avatarInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return '';
  const first = Array.from(words[0])[0] ?? '';
  const last = words.length > 1 ? (Array.from(words[words.length - 1])[0] ?? '') : '';
  return (first + last).toLocaleUpperCase();
}

function toneOf(name: string): (typeof TONES)[number] {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)!) | 0;
  return TONES[Math.abs(hash) % TONES.length];
}

const AVATAR_STYLES = `
  :host {
    display: inline-flex;
    vertical-align: middle;
  }
  .shk-avatar {
    position: relative;
    display: inline-flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    border-radius: 9999px;
    font-weight: 600;
    line-height: 1;
    user-select: none;
    background-color: var(--shk-surface-100);
    color: var(--shk-surface-600);
  }
  .shk-avatar-square {
    border-radius: 0.5rem;
  }
  .shk-avatar-small {
    width: 1.75rem;
    height: 1.75rem;
    font-size: 0.6875rem;
  }
  .shk-avatar-medium {
    width: 2.25rem;
    height: 2.25rem;
    font-size: 0.8125rem;
  }
  .shk-avatar-large {
    width: 3rem;
    height: 3rem;
    font-size: 1rem;
  }
  .shk-avatar-xlarge {
    width: 4rem;
    height: 4rem;
    font-size: 1.375rem;
  }
  .shk-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .shk-avatar-icon {
    width: 55%;
    height: 55%;
  }
  .shk-avatar-tone-primary {
    background-color: var(--shk-primary-100);
    color: var(--shk-primary-700);
  }
  .shk-avatar-tone-info {
    background-color: var(--shk-info-50);
    color: var(--shk-info-800);
  }
  .shk-avatar-tone-success {
    background-color: var(--shk-success-50);
    color: var(--shk-success-800);
  }
  .shk-avatar-tone-warning {
    background-color: var(--shk-warning-50);
    color: var(--shk-warning-800);
  }
  .shk-avatar-tone-error {
    background-color: var(--shk-error-50);
    color: var(--shk-error-800);
  }
  .shk-avatar-tone-surface {
    background-color: var(--shk-surface-200);
    color: var(--shk-surface-700);
  }
  .shk-avatar-ring {
    box-shadow: 0 0 0 2px #ffffff;
  }
  :host-context(.dark) .shk-avatar-ring {
    box-shadow: 0 0 0 2px var(--shk-surface-50);
  }
`;

/**
 * Picture of a person or entity: image, initials taken from `name`, or an
 * icon. A broken image falls back to the initials.
 *
 * ```html
 * <shk-avatar name="Ana López" image="/ana.jpg" size="large" />
 * ```
 */
@Component({
  selector: 'shk-avatar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ShkIconDirective],
  template: `
    <span
      [class]="avatarClass()"
      [attr.role]="showImage() ? null : 'img'"
      [attr.aria-label]="showImage() ? null : accessibleName() || null"
      [attr.aria-hidden]="decorative() || null"
      [title]="name()"
    >
      @if (showImage()) {
        <img [src]="image()" [alt]="decorative() ? '' : accessibleName()" (error)="broken.set(true)" />
      } @else if (initials()) {
        <span aria-hidden="true">{{ initials() }}</span>
      } @else {
        <svg class="shk-avatar-icon" [shkIcon]="iconData()" aria-hidden="true"></svg>
      }
    </span>
  `,
  styles: [AVATAR_STYLES],
})
export class AvatarComponent {
  /** Full name: initials, color and accessible name come from it. */
  name = input<string>('');
  /** Picture URL. */
  image = input<string>('');
  /** Icon shown without image and name: registered name or `IconNode`. */
  icon = input<string | any>('');
  /** Accessible name when it should differ from `name`. */
  alt = input<string>('');
  size = input<AvatarSize>('medium');
  shape = input<AvatarShape>('circle');
  /** Hides it from screen readers (the name is already next to it). */
  decorative = input<boolean>(false);
  /** White ring around it, used when avatars overlap. */
  ring = input<boolean>(false);

  /** The image failed to load; reset when the URL changes. */
  protected readonly broken = linkedSignal({ source: this.image, computation: () => false });
  protected readonly showImage = computed(() => !!this.image() && !this.broken());
  protected readonly initials = computed(() => avatarInitials(this.name()));
  protected readonly accessibleName = computed(() => this.alt() || this.name());
  protected readonly iconData = computed(
    () => getIcon(this.icon() || 'user', null) ?? USER_ICON,
  );

  protected readonly avatarClass = computed(() => {
    const tone = this.initials() && !this.showImage() ? `shk-avatar-tone-${toneOf(this.name())}` : '';
    return [
      'shk-avatar',
      `shk-avatar-${this.size()}`,
      this.shape() === 'square' ? 'shk-avatar-square' : '',
      this.ring() ? 'shk-avatar-ring' : '',
      tone,
    ]
      .filter(Boolean)
      .join(' ');
  });
}

/** Lucide "user" icon, so the entry does not depend on the icon registry. */
const USER_ICON: any = [
  ['path', { d: 'M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2' }],
  ['circle', { cx: '12', cy: '7', r: '4' }],
];

/**
 * Overlapping row of avatars that shows at most `max` and a "+N" counter
 * for the rest.
 *
 * ```html
 * <shk-avatar-group [items]="team" [max]="4" />
 * ```
 */
@Component({
  selector: 'shk-avatar-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AvatarComponent],
  template: `
    <div class="shk-avatar-group" role="group" [attr.aria-label]="ariaLabel() || null">
      @for (item of visible(); track $index) {
        <shk-avatar class="shk-avatar-group-item" [name]="item.name" [image]="item.image ?? ''" [size]="size()" [shape]="shape()" [ring]="true" />
      }
      @if (rest() > 0) {
        <span
          [class]="counterClass()"
          role="img"
          [attr.aria-label]="moreLabel()"
          [title]="hiddenNames()"
        >
          <span aria-hidden="true">+{{ rest() }}</span>
        </span>
      }
    </div>
  `,
  styles: [
    AVATAR_STYLES +
      `
      .shk-avatar-group {
        display: inline-flex;
        align-items: center;
      }
      .shk-avatar-group-item + .shk-avatar-group-item {
        margin-left: -0.5rem;
      }
    `,
  ],
})
export class AvatarGroupComponent {
  private readonly labels = inject(ShkLabels);

  items = input<AvatarItem[]>([]);
  /** Avatars shown before the "+N" counter. */
  max = input<number>(5);
  size = input<AvatarSize>('medium');
  shape = input<AvatarShape>('circle');
  /** Accessible name of the group (e.g. "Team"). */
  ariaLabel = input<string>('');

  protected readonly counterClass = computed(
    () =>
      `shk-avatar shk-avatar-ring shk-avatar-group-item shk-avatar-tone-surface shk-avatar-${this.size()}` +
      (this.shape() === 'square' ? ' shk-avatar-square' : ''),
  );
  protected readonly visible = computed(() => this.items().slice(0, Math.max(0, this.max())));
  protected readonly rest = computed(() => this.items().length - this.visible().length);
  protected readonly hiddenNames = computed(() =>
    this.items()
      .slice(this.visible().length)
      .map((i) => i.name)
      .join(', '),
  );
  protected readonly moreLabel = computed(() => this.labels.t('avatar.more', { count: this.rest() }));
}
