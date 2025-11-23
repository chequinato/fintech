import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { DataService, Investimento } from '../../services/data.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-investimentos-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold tracking-tight">Investimentos</h2>
          <p class="text-xs text-slate-400">Registre e simule seus investimentos</p>
        </div>
        <button
          class="inline-flex items-center rounded-md bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-medium"
          (click)="toggleForm()"
        >
          {{ mostrarForm ? 'Cancelar' : 'Novo investimento' }}
        </button>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4 min-h-40">
        <p class="text-xs text-slate-400 mb-2">Seus investimentos</p>

        <div *ngIf="mostrarForm" class="border-t border-slate-800 pt-3 mt-1">
          <form [formGroup]="form" (ngSubmit)="salvar()" class="space-y-2 text-xs">
            <input
              type="text"
              placeholder="Nome do investimento"
              formControlName="nome"
              class="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
            />
            <div class="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Valor investido (R$)"
                formControlName="valor"
                class="rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
              <input
                type="number"
                placeholder="Prazo (meses)"
                formControlName="prazoMeses"
                class="rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
            <button
              type="submit"
              class="inline-flex items-center rounded-md bg-amber-500 hover:bg-amber-400 px-3 py-1.5 text-xs font-medium mt-1"
              [disabled]="form.invalid"
            >
              Salvar investimento
            </button>
          </form>
        </div>

        <div *ngIf="investimentos.length; else vazio" class="grid gap-2 md:grid-cols-2 text-xs text-slate-200">
          <div
            *ngFor="let inv of investimentos"
            class="rounded-md border border-slate-800 px-3 py-2 bg-slate-900/60 space-y-1"
          >
            <p class="text-sm font-semibold text-amber-300">{{ inv.nome }}</p>
            <p class="text-[11px] text-slate-400">Valor: R$ {{ inv.valor | number:'1.2-2' }}</p>
            <p class="text-[11px] text-slate-400">Prazo: {{ inv.prazoMeses }} meses</p>
          </div>
        </div>
        <ng-template #vazio>
          <p class="text-[11px] text-slate-500">Nenhum investimento cadastrado ainda.</p>
        </ng-template>
      </div>
    </div>
  `,
})
export class InvestimentosPage implements OnInit {
  form!: FormGroup;
  investimentos: Investimento[] = [];
  mostrarForm = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private dataService: DataService,
    private notificationService: NotificationService,
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      valor: [0, [Validators.required, Validators.min(0.01)]],
      prazoMeses: [0, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit() {
    this.carregar();
  }

  private getEmail(): string | null {
    return this.authService.getEmail();
  }

  private carregar() {
    const email = this.getEmail();
    if (!email) {
      this.investimentos = [];
      return;
    }
    this.investimentos = this.dataService.getInvestimentos(email);
  }

  toggleForm() {
    this.mostrarForm = !this.mostrarForm;
  }

  salvar() {
    if (this.form.invalid) return;
    const email = this.getEmail();
    if (!email) return;
    const { nome, valor, prazoMeses } = this.form.value;
    this.investimentos = this.dataService.addInvestimento(email, {
      nome: nome as string,
      valor: Number(valor),
      prazoMeses: Number(prazoMeses),
    });
    this.form.reset({ nome: '', valor: 0, prazoMeses: 0 });
    this.notificationService.add(email, `Investimento criado: ${nome} (R$ ${Number(valor).toFixed(2)} / ${Number(prazoMeses)} meses)`, 'success');
    this.mostrarForm = false;
  }
}
