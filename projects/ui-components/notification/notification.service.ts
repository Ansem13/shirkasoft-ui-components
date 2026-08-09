import { Injectable, signal } from '@angular/core';

/**
 * Shirkasoft UI Components.
 * Authors: Roberto Valladares Martin (Ansem13), Julio César García García (Sanjuli14).
 * Belongs to Shirkasoft.
 */

/** Toast-style notification entry. */
export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  /** Current progress 0-100 when `showProgress` is true. */
  progress?: number;
  /** Whether the notification renders a progress indicator. */
  showProgress?: boolean;
}

/**
 * Central notification store. Components push/update/remove notifications
 * reactively through signals for the notification component to render.
 */
@Injectable({
  providedIn: 'root',
})
export class NotificationService {
  /** Reactive list of visible notifications. */
  private notificationsSignal = signal<Notification[]>([]);
  /** Monotonic id counter for new notifications. */
  private currentId = 0;

  /** Readonly reactive list of visible notifications. */
  notifications = this.notificationsSignal.asReadonly();

  /**
   * Adds a notification and returns its id. When `showProgress` is false and
   * `duration` is positive, it auto-removes after that many ms.
   */
  addNotification(
    message: string,
    type: Notification['type'] = 'info',
    showProgress: boolean = false,
    duration: number = 5000
  ): string {
    const id = (++this.currentId).toString();
    const notification: Notification = {
      id,
      message,
      type,
      progress: showProgress ? 0 : undefined,
      showProgress,
    };

    this.notificationsSignal.update((notifications) => [
      ...notifications,
      notification,
    ]);

    if (duration > 0 && !showProgress) {
      setTimeout(() => this.removeNotificationById(id), duration);
    }

    return id;
  }

  /** Updates a progress notification; auto-removes when progress hits 100. */
  updateProgress(notificationId: string, progress: number) {
    const currentNotifications = this.notificationsSignal();
    const index = currentNotifications.findIndex(
      (n) => n.id === notificationId
    );

    if (index > -1 && currentNotifications[index].showProgress) {
      const updatedProgress = Math.min(100, Math.max(0, progress));

      this.notificationsSignal.update((notifications) =>
        notifications.map((n, i) =>
          i === index ? { ...n, progress: updatedProgress } : n
        )
      );

      if (progress >= 100) {
        setTimeout(() => this.removeNotificationById(notificationId), 2000);
      }
    }
  }

  /** Removes the given notification. */
  removeNotification(notification: Notification): void {
    this.removeNotificationById(notification.id);
  }

  /** Removes the notification with the given id. */
  removeNotificationById(notificationId: string): void {
    this.notificationsSignal.update((notifications) =>
      notifications.filter((n) => n.id !== notificationId)
    );
  }

  /** Removes every visible notification. */
  clearAll(): void {
    this.notificationsSignal.set([]);
  }
}