import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-slate-950 text-slate-50">
      <div class="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
        <h1 class="text-2xl font-bold mb-1">Entrar</h1>
        <p class="text-sm text-slate-400 mb-6">Acesse seu painel financeiro pessoal</p>

        <form [formGroup]="form" class="space-y-4" (ngSubmit)="onSubmit()">
          <div class="space-y-1">
            <label class="text-xs text-slate-400">E-mail</label>
            <input
              type="email"
              formControlName="email"
              class="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="seuemail@exemplo.com"
            />
          </div>

          <div class="space-y-1">
            <label class="text-xs text-slate-400">Senha</label>
            <input
              type="password"
              formControlName="password"
              class="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="********"
            />
          </div>

          <button
            type="submit"
            class="w-full mt-2 inline-flex justify-center items-center rounded-md bg-sky-600 hover:bg-sky-500 transition px-3 py-2 text-sm font-medium"
          >
            Entrar
          </button>
        </form>

        <p class="mt-4 text-xs text-slate-400 text-center">
          Ainda não tem conta?
          <a routerLink="/auth/cadastro" class="text-sky-400 hover:underline">Criar conta</a>
        </p>
      </div>
    </div>
  `,
})
export class LoginPage {
  form!: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private authService: AuthService) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]],
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    const { email, password } = this.form.value as { email: string; password: string };

    this.authService.login(email, password).subscribe({
      next: () => {
        this.router.navigate(['/app/dashboard']);
      },
      error: (err) => {
        console.error('Erro ao fazer login', err);
        // aqui você pode adicionar feedback visual de erro na UI
      },
    });
  }
}
