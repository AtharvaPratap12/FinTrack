import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-profile',
  imports: [],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {

  name = '';
  email = '';
  userInitial = '';

  constructor(
    private authService: AuthService
  ) {
    this.loadUser();
  }

  async loadUser(): Promise<void> {

    const user = await this.authService.getCurrentUser();

    this.name = user?.displayName ?? 'User';
    this.email = user?.email ?? '';

    this.userInitial =
      this.name.charAt(0).toUpperCase();

  }

}