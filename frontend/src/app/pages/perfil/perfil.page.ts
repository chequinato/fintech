import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-perfil-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <div class="space-y-4 max-w-xl">
      <h2 class="text-xl font-semibold tracking-tight">Perfil</h2>
      <p class="text-xs text-slate-400">Avatar, e-mail e alteração de senha</p>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
        <div class="flex items-center gap-3">
          <div class="h-12 w-12 rounded-full bg-gradient-to-br from-sky-500 to-emerald-400 flex items-center justify-center text-sm font-semibold">
            U
          </div>
          <div>
            <p class="text-sm font-medium">Usuário Demo</p>
            <p class="text-xs text-slate-400">{{ authService.getEmail() }}</p>
          </div>
        </div>

        <form [formGroup]="form" class="space-y-3" (ngSubmit)="onSubmit()">
          <div class="space-y-1">
            <label class="text-xs text-slate-400">Nova senha</label>
            <input
              type="password"
              formControlName="password"
              class="w-full rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              placeholder="********"
            />
          </div>
          <button
            type="submit"
            class="inline-flex items-center rounded-md bg-sky-600 hover:bg-sky-500 px-3 py-2 text-xs font-medium mt-1"
          >
            Salvar alterações
          </button>
        </form>
      </div>
    </div>
  `,
})
export class PerfilPage {
  form!: FormGroup;

  constructor(private fb: FormBuilder, public authService: AuthService) {
    this.form = this.fb.group({
      password: ['', [Validators.minLength(8)]],
    });
  }

  onSubmit() {
    if (this.form.invalid) return;
    this.authService.updatePassword(this.form.value.password).subscribe({
      next: (res: { message: string }) => {
        alert(res.message);
        this.form.reset();
      },
      error: (err: any) => {
        console.error(err);
        alert('Erro ao atualizar senha');
      },
    });
  }
}
