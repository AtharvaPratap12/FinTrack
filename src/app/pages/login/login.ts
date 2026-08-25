import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  email = '';
  password = '';

  errorMessage = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async login(): Promise<void> {

    if (!this.email || !this.password) {
      this.errorMessage = 'Please enter your email and password.';
      return;
    }

    this.errorMessage = '';
    this.loading = true;

    try {

      await this.authService.login(
        this.email,
        this.password
      );

      await this.router.navigate(['/dashboard']);

    } catch (error: any) {

      if (error.code === 'auth/invalid-credential') {
        this.errorMessage = 'Invalid email or password.';
      } else if (error.code === 'auth/user-not-found') {
        this.errorMessage = 'No account found with this email.';
      } else if (error.code === 'auth/wrong-password') {
        this.errorMessage = 'Incorrect password.';
      } else {
        this.errorMessage = 'Unable to login. Please try again.';
      }

    } finally {

      this.loading = false;

    }

  }

  async forgotPassword(): Promise<void> {

  if (!this.email) {
    this.errorMessage = 'Please enter your email address first.';
    return;
  }

  this.errorMessage = '';

  try {

    await this.authService.resetPassword(this.email);

    this.errorMessage =
      'Password reset email sent. Check your inbox.';

  } catch (error: any) {

    if (error.code === 'auth/invalid-email') {
      this.errorMessage = 'Please enter a valid email address.';
    } else if (error.code === 'auth/user-not-found') {
      this.errorMessage = 'No account found with this email.';
    } else {
      this.errorMessage =
        'Unable to send password reset email. Please try again.';
    }

  }

}

}