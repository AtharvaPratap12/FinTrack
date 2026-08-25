import { Component } from '@angular/core';
import { NotificationService, Notification } from '../../services/notifications';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  notifications: Notification[] = [];
  showNotifications = false;
  showProfile = false;

  constructor(
    private notificationService: NotificationService,
    private authService: AuthService,
    private router: Router
  ) {

    this.notifications =
      this.notificationService.getNotifications();

    this.notificationService.notifications$.subscribe(
      notifications => {
        this.notifications = [...notifications];
      }
    );

  }

  toggleNotifications(): void {

    this.showNotifications = !this.showNotifications;

    if (this.showNotifications) {
      this.showProfile = false;
    }

  }

  toggleProfile(): void {

    this.showProfile = !this.showProfile;

    if (this.showProfile) {
      this.showNotifications = false;
    }

  }

  clearNotifications(): void {

    this.notificationService.clearNotifications();

  }

  async logout(): Promise<void> {

    await this.authService.logout();

    this.showProfile = false;
    this.showNotifications = false;

    await this.router.navigate(['/login']);

  }

}