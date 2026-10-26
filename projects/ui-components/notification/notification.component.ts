import {
  Component,
  input,
  inject,
  ChangeDetectionStrategy,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  NotificationService,
  Notification,
} from './notification.service';
import {
  LucideDynamicIcon,
  LucideInfo,
  LucideTriangleAlert,
} from '@lucide/angular';
import { getIcon as getIconFromCentral } from 'shirkasoft-ui-components/utils';

export type NotificationPosition = 'center-top' | 'right-top' | 'left-top';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/**
 * Toast notification host that renders the notifications pushed through the
 * NotificationService in the configured position.
 */
@Component({
  selector: 'shk-notification',
  templateUrl: './notification.component.html',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [
    `
      .shk-toast {
        --shk-toast-accent: var(--shk-info-600);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        width: 100%;
        min-width: 320px;
        max-width: 28rem;
        padding: 0.75rem 0.75rem 0.75rem 0.875rem;
        border-radius: 0.75rem;
        background-color: #fff;
        border: 1px solid var(--shk-surface-200);
        color: var(--shk-surface-800);
        box-shadow:
          0 12px 32px -8px rgba(0, 0, 0, 0.18),
          0 4px 10px -4px rgba(0, 0, 0, 0.08);
        animation: shk-toast-in 0.25s cubic-bezier(0.21, 1.02, 0.73, 1);
      }
      :host-context(.dark) .shk-toast {
        background-color: var(--shk-surface-100);
        border-color: var(--shk-surface-200);
        box-shadow:
          0 12px 32px -8px rgba(0, 0, 0, 0.6),
          0 4px 10px -4px rgba(0, 0, 0, 0.4);
      }
      .shk-toast-success {
        --shk-toast-accent: var(--shk-success-600);
      }
      .shk-toast-error {
        --shk-toast-accent: var(--shk-error-600);
      }
      :host-context(.dark) .shk-toast-error {
        --shk-toast-accent: var(--shk-error-500);
      }
      .shk-toast-warning {
        --shk-toast-accent: var(--shk-warning-600);
      }
      .shk-toast-icon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 2rem;
        height: 2rem;
        border-radius: 9999px;
        color: var(--shk-toast-accent);
        background-color: color-mix(in srgb, var(--shk-toast-accent) 14%, transparent);
      }
      .shk-toast-icon svg {
        width: 1.125rem;
        height: 1.125rem;
      }
      .shk-toast-message {
        flex: 1;
        min-width: 0;
        font-size: 0.875rem;
        line-height: 1.25rem;
        font-weight: 500;
        overflow-wrap: break-word;
      }
      .shk-toast-close {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: 0.375rem;
        background: transparent;
        color: var(--shk-surface-400);
        transition:
          background-color 0.15s ease,
          color 0.15s ease;
      }
      .shk-toast-close:hover {
        color: var(--shk-surface-700);
        background-color: var(--shk-surface-100);
      }
      :host-context(.dark) .shk-toast-close:hover {
        background-color: var(--shk-surface-200);
      }
      .shk-toast-close:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px color-mix(in srgb, var(--shk-primary-500) 45%, transparent);
      }
      .shk-toast-close svg {
        width: 1rem;
        height: 1rem;
      }
      @keyframes shk-toast-in {
        from {
          opacity: 0;
          transform: translateY(-8px) scale(0.97);
        }
      }
    `,
  ],
})
export class NotificationComponent {
  /** Position of the notification stack: center, right or left top. */
  position = input<NotificationPosition>('center-top');

  private notificationService = inject(NotificationService);
  protected getIcon = (name: any) => getIconFromCentral(name, LucideInfo);

  /** Maps each notification type to its internal icon name. */
  private readonly iconMap: Record<string, string> = {
    success: 'check',
    error: 'circle-x',
    info: 'info',
    warning: 'triangle-alert',
  };

  /** Resolves the icon name for a notification type. */
  getNotificationIcon(type: string): string {
    return this.iconMap[type] || 'info';
  }

  /** Live list of active notifications. */
  notifications = this.notificationService.notifications;

  /** Notifications sorted with the newest first. */
  sortedNotifications = computed(
    () => [...this.notifications()].reverse(),
  );

  /** Removes a notification through the service. */
  removeNotification(notification: Notification): void {
    this.notificationService.removeNotification(notification);
  }

  /** Rounds the progress value of a notification. */
  roundProgress(progress: number | undefined): number {
    return Math.round(progress || 0);
  }

  /** Whether there are notifications to show. */
  hasNotifications = computed(() => this.notifications().length > 0);

  /** CSS classes positioning the stack according to `position`. */
  positionClass = computed(() => {
    const base = 'fixed top-4 z-[9999] space-y-4 sm:space-y-6 sm:top-6 lg:top-8';
    switch (this.position()) {
      case 'right-top':
        return `${base} right-4`;
      case 'left-top':
        return `${base} left-4`;
      default:
        return `${base} left-1/2 -translate-x-1/2`;
    }
  });
}
