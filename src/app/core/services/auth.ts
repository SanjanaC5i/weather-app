import { Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { TokenStorage } from '../auth/token-storage';

/**
 * MOCK authentication for learning purposes — there is no real backend here.
 * Any non-empty email + password (min 4 chars, enforced by the login form)
 * is accepted. Swap `login()` for a real HttpClient call when you're ready.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  // signal = reactive state Angular can read directly in templates, e.g. auth.currentUser()
  readonly currentUser = signal<User | null>(TokenStorage.getUser());

  get isLoggedIn(): boolean {
    return this.currentUser() !== null;
  }

  login(email: string, password: string): boolean {
    if (!email || !password) return false;

    const user: User = { email, name: email.split('@')[0] };
    TokenStorage.saveSession('mock-jwt-token', user);
    this.currentUser.set(user);
    return true;
  }

  logout(): void {
    TokenStorage.clear();
    this.currentUser.set(null);
  }
}
