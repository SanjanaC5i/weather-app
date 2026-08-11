import { User } from '../models/user';

/**
 * Tiny wrapper around localStorage so the rest of the app never talks
 * to localStorage directly. Swap this out for real token handling
 * (e.g. HttpOnly cookies) when you connect a real backend.
 */
export class TokenStorage {
  private static readonly TOKEN_KEY = 'weather_app_token';
  private static readonly USER_KEY = 'weather_app_user';

  static saveSession(token: string, user: User): void {
    localStorage.setItem(this.TOKEN_KEY, token);
    localStorage.setItem(this.USER_KEY, JSON.stringify(user));
  }

  static getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  static getUser(): User | null {
    const raw = localStorage.getItem(this.USER_KEY);
    return raw ? (JSON.parse(raw) as User) : null;
  }

  static clear(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.USER_KEY);
  }
}
