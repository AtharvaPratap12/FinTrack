import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Notification {
  id: number;
  message: string;
  details: string;
  type: 'income' | 'expense' | 'delete';
  date: string;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  private readonly storageKey = 'fintrack_notifications';

  private notifications: Notification[] = [];

  private notificationsSubject = new BehaviorSubject<Notification[]>([]);

  notifications$ = this.notificationsSubject.asObservable();

  constructor() {
    this.loadNotifications();
  }

  private loadNotifications(): void {

    const saved = localStorage.getItem(this.storageKey);

    if (saved) {
      this.notifications = JSON.parse(saved);
    }

    this.notificationsSubject.next(this.notifications);

  }

  private saveNotifications(): void {

    localStorage.setItem(
      this.storageKey,
      JSON.stringify(this.notifications)
    );

    this.notificationsSubject.next(this.notifications);

  }

  addNotification(
    message: string,
    details: string,
    type: 'income' | 'expense' | 'delete'
  ): void {

    const notification: Notification = {
      id: Date.now(),
      message,
      details,
      type,
      date: new Date().toISOString()
    };

    this.notifications.unshift(notification);

    // Keep only the latest 10 notifications
    this.notifications = this.notifications.slice(0, 10);

    this.saveNotifications();

  }

  getNotifications(): Notification[] {
    return this.notifications;
  }

  clearNotifications(): void {

    this.notifications = [];

    this.saveNotifications();

  }

}