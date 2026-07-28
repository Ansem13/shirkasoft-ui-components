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
  LucideCheck,
  LucideCircleX,
  LucideInfo,
  LucideTriangleAlert,
  LucideX,
} from '@lucide/angular';

export type NotificationPosition = 'center-top' | 'right-top' | 'left-top';

const icons: Record<string, any> = {
  check: LucideCheck,
  'circle-x': LucideCircleX,
  info: LucideInfo,
  'triangle-alert': LucideTriangleAlert,
  x: LucideX,
};

@Component({
  selector: 'shk-notification',
  templateUrl: './notification.component.html',
  standalone: true,
  imports: [CommonModule, LucideDynamicIcon],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NotificationComponent {
  position = input<NotificationPosition>('center-top');

  private notificationService = inject(NotificationService);
  protected getIcon = (name: string) => icons[name] ?? LucideInfo;

  private readonly iconMap: Record<string, string> = {
    success: 'check',
    error: 'circle-x',
    info: 'info',
    warning: 'triangle-alert',
  };

  getNotificationIcon(type: string): string {
    return this.iconMap[type] || 'info';
  }

  notifications = this.notificationService.notifications;

  sortedNotifications = computed(
    () => [...this.notifications()].reverse(),
  );

  removeNotification(notification: Notification): void {
    this.notificationService.removeNotification(notification);
  }

  roundProgress(progress: number | undefined): number {
    return Math.round(progress || 0);
  }

  hasNotifications = computed(() => this.notifications().length > 0);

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
