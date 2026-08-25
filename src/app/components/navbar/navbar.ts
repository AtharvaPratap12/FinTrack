import { Component, ChangeDetectorRef } from '@angular/core';
import { NotificationService, Notification } from '../../services/notifications';
import { AuthService } from '../../services/auth';
import { Router, NavigationEnd } from '@angular/router';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { filter } from 'rxjs';


@Component({
  selector: 'app-navbar',
  imports: [RouterLink, DatePipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  notifications: Notification[] = [];
  showNotifications = false;
  showProfile = false;
  userName = '';
  userInitial = '';

  constructor(
    private notificationService: NotificationService,
    private authService: AuthService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {

    this.loadUser();
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    )
    .subscribe(() => {
      this.loadUser();
    })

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

  async loadUser(): Promise<void> {
    const user = await this.authService.getCurrentUser();
    this.userName = user?.displayName ?? 'User';
    this.userInitial = 
      this.userName.charAt(0).toUpperCase();

    this.cdr.detectChanges();
  }

}