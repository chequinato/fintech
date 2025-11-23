import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'fintech_current_user_email';
  readonly currentUserEmail = signal<string | null>(this.loadInitialEmail());

  private loadInitialEmail(): string | null {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(this.STORAGE_KEY);
  }

  login(email: string) {
    this.currentUserEmail.set(email);
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(this.STORAGE_KEY, email);
    }
  }

  logout() {
    this.currentUserEmail.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.STORAGE_KEY);
    }
  }

  getEmail(): string | null {
    return this.currentUserEmail();
  }
}
