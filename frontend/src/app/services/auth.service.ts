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
  readonly currentUserEmail = signal<string | null>(this.loadInitialEmail());

  // ajuste aqui se você estiver usando proxy (por exemplo, deixar só '/auth/...')
  private readonly apiBase = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  private loadInitialEmail(): string | null {
    if (typeof localStorage === 'undefined') return null;
    return localStorage.getItem(this.STORAGE_KEY);
  }

  login(email: string, password: string) {
    return this.http
      .post<LoginResponse>(`${this.apiBase}/auth/login`, { email, password }, { withCredentials: true })
      .pipe(
        tap((res) => {
          const userEmail = res.user?.email ?? email;
          this.currentUserEmail.set(userEmail);
          if (typeof localStorage !== 'undefined') {
            localStorage.setItem(this.STORAGE_KEY, userEmail);
          }
        }),
      );
  }

  register(name: string, email: string, password: string) {
    return this.http
      .post<RegisterResponse>(`${this.apiBase}/auth/register`, { name, email, password })
      .pipe(
        tap(() => {
          // aqui poderíamos já logar o usuário automaticamente se quiser no futuro
        }),
      );
  }

  logout() {
    // limpa estado local; chamada ao backend de logout pode ser adicionada depois
    this.currentUserEmail.set(null);
    if (typeof localStorage !== 'undefined') {
      localStorage.removeItem(this.STORAGE_KEY);
    }
  }

  getEmail(): string | null {
    return this.currentUserEmail();
  }
}
