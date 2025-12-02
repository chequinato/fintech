import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { tap } from 'rxjs/operators';

interface AuthUser {
  id: string;
  email: string;
  name: string;
  avatar?: string | null;
}

interface LoginResponse {
  message: string;
  user: AuthUser;
}

interface RegisterResponse {
  message: string;
  user: AuthUser;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly STORAGE_KEY = 'fintech_current_user_email';
  private readonly STORAGE_USER_ID_KEY = 'fintech_current_user_id';

  readonly currentUserEmail = signal<string | null>(this.loadInitialEmail());
  readonly currentUserId = signal<string | null>(this.loadInitialUserId());

  private readonly apiBase = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  private loadInitialEmail(): string | null {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(this.STORAGE_KEY);
  }

  private loadInitialUserId(): string | null {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(this.STORAGE_USER_ID_KEY);
  }

  login(email: string, password: string) {
    return this.http
      .post<LoginResponse>(`${this.apiBase}/auth/login`, { email, password }, { withCredentials: true })
      .pipe(
        tap((res) => {
          const userEmail = res.user?.email ?? email;
          const userId = res.user?.id ?? null;

          this.currentUserEmail.set(userEmail);
          this.currentUserId.set(userId);

          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(this.STORAGE_KEY, userEmail);
            if (userId) {
              localStorage.setItem(this.STORAGE_USER_ID_KEY, userId);
            } else {
              localStorage.removeItem(this.STORAGE_USER_ID_KEY);
            }
          }
        }),
      );
  }

  register(name: string, email: string, password: string) {
    return this.http
      .post<RegisterResponse>(`${this.apiBase}/auth/register`, { name, email, password })
      .pipe(
        tap(() => {}),
      );
  }

  logout() {
    this.currentUserEmail.set(null);
    this.currentUserId.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.STORAGE_KEY);
      localStorage.removeItem(this.STORAGE_USER_ID_KEY);
    }
  }

  getEmail(): string | null {
    return this.currentUserEmail();
  }

  getUserId(): string | null {
    return this.currentUserId();
  }

  // === NOVO MÉTODO ===
  updatePassword(newPassword: string) {
    return this.http.patch<{ message: string }>(
      `${this.apiBase}/auth/update-password`,
      { password: newPassword },
      { withCredentials: true }
    );
  }
}
