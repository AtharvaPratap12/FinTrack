import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-signup',
  imports: [FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup {

  name = '';
  email = '';
  password = '';
  confirmPassword = '';

  errorMessage = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  async signup(): Promise<void> {

    if (!this.name || !this.email || !this.password || !this.confirmPassword) {
      this.errorMessage = 'Please fill in all fields.';
      return;
    }

    if (this.password !== this.confirmPassword) {
      this.errorMessage = 'Passwords do not match.';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Password must be at least 6 characters.';
      return;
    }

    this.errorMessage = '';
    this.loading = true;

    try {

      await this.authService.signUp(
        this.name,
        this.email,
        this.password
      );

      await this.router.navigate(['/dashboard']);

    } catch (error: any) {

      if (error.code === 'auth/email-already-in-use') {
        this.errorMessage = 'An account already exists with this email.';
      } else if (error.code === 'auth/invalid-email') {
        this.errorMessage = 'Please enter a valid email address.';
      } else if (error.code === 'auth/weak-password') {
        this.errorMessage = 'Password is too weak.';
      } else {
        this.errorMessage = 'Unable to create account. Please try again.';
      }

    } finally {

      this.loading = false;

    }

  }

} 