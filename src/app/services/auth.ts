import { Injectable } from '@angular/core';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  User,
  updateProfile,
  sendPasswordResetEmail
} from 'firebase/auth';

import { auth } from '../../firebase.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private currentUser: User | null = null;

  constructor() {

    onAuthStateChanged(auth, (user) => {
      this.currentUser = user;
    });

  }

  async signUp(name: string,email: string, password: string): Promise<User> {

    const result = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    await updateProfile(result.user, {
      displayName: name
    })

    this.currentUser = result.user;

    return result.user;
  }

  async login(email: string, password: string): Promise<User> {

    const result = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    this.currentUser = result.user;

    return result.user;
  }

  async logout(): Promise<void> {

    await signOut(auth);

    this.currentUser = null;

  }

  getUser(): User | null {
    return this.currentUser;
  }

  async getCurrentUser(): Promise<User | null> {

    await auth.authStateReady();

    this.currentUser = auth.currentUser;

    return this.currentUser;

  }

  async resetPassword(email: string): Promise<void> {

    await sendPasswordResetEmail(
      auth,
      email
    );
  }

}