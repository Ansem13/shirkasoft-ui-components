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
