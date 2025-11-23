import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { DataService, Transacao } from '../../services/data.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-transacoes-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold tracking-tight">Transações</h2>
          <p class="text-xs text-slate-400">Registre despesas e receitas recentes</p>
        </div>
        <button
          class="inline-flex items-center rounded-md bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-medium"
          (click)="toggleForm()"
        >
          {{ mostrarForm ? 'Cancelar' : 'Nova transação' }}
        </button>
      </div>

      <div class="grid gap-4 md:grid-cols-[1.2fr,2fr]">
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4">
          <p class="text-xs text-slate-400 mb-1">Resumo rápido</p>
          <ul class="text-xs text-slate-300 space-y-1">
            <li><span class="text-emerald-400 font-semibold">Receitas:</span> R$ {{ totalReceitas | number:'1.2-2' }}</li>
            <li><span class="text-red-400 font-semibold">Despesas:</span> R$ {{ totalDespesas | number:'1.2-2' }}</li>
            <li><span class="text-sky-400 font-semibold">Saldo:</span> R$ {{ saldo | number:'1.2-2' }}</li>
          </ul>

          <div *ngIf="mostrarForm" class="border-t border-slate-800 pt-3 mt-2 space-y-2">
            <p class="text-xs text-slate-400 mb-1">Nova transação</p>
            <form [formGroup]="form" (ngSubmit)="salvar()" class="space-y-2 text-xs">
              <div class="grid grid-cols-2 gap-2">
                <select
                  formControlName="tipo"
                  class="rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                >
                  <option value="receita">Receita</option>
                  <option value="despesa">Despesa</option>
                </select>
                <input
                  type="date"
                  formControlName="data"
                  class="rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                />
              </div>
              <input
                type="text"
                placeholder="Descrição"
                formControlName="descricao"
                class="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              />
              <input
                type="number"
                placeholder="Valor"
                formControlName="valor"
                class="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
              />
              <button
                type="submit"
                class="inline-flex items-center rounded-md bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-medium mt-1"
                [disabled]="form.invalid"
              >
                Salvar
              </button>
            </form>
          </div>
        </div>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400 mb-2">Transações recentes</p>
          <div class="text-xs text-slate-300 space-y-2" *ngIf="transacoes.length; else vazio">
            <div
              *ngFor="let t of transacoes"
              class="flex items-center justify-between rounded-md border border-slate-800 px-3 py-2 bg-slate-900/60"
            >
              <div class="space-y-0.5">
                <p class="font-medium" [ngClass]="t.tipo === 'receita' ? 'text-emerald-300' : 'text-red-300'">
                  {{ t.tipo === 'receita' ? '+' : '-' }} R$ {{ t.valor | number:'1.2-2' }}
                </p>
                <p class="text-[11px] text-slate-400">{{ t.descricao }}</p>
              </div>
              <span class="text-[11px] text-slate-500">{{ t.data | date:'dd/MM/yyyy' }}</span>
            </div>
          </div>
          <ng-template #vazio>
            <p class="text-[11px] text-slate-500">Nenhuma transação cadastrada ainda.</p>
          </ng-template>
        </div>
      </div>
    </div>
  `,
})
export class TransacoesPage implements OnInit {
  form!: FormGroup;
  transacoes: Transacao[] = [];
  totalReceitas = 0;
  totalDespesas = 0;
  saldo = 0;
  mostrarForm = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private dataService: DataService,
    private notificationService: NotificationService,
  ) {
    this.form = this.fb.group({
      tipo: ['receita', Validators.required],
      descricao: ['', Validators.required],
      valor: [0, [Validators.required, Validators.min(0.01)]],
      data: [new Date().toISOString().substring(0, 10), Validators.required],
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
      this.transacoes = [];
      this.totalDespesas = this.totalReceitas = this.saldo = 0;
      return;
    }
    this.transacoes = this.dataService.getTransacoes(email);
    this.calcularTotais();
  }

  private calcularTotais() {
    this.totalReceitas = this.transacoes
      .filter(t => t.tipo === 'receita')
      .reduce((acc, t) => acc + t.valor, 0);
    this.totalDespesas = this.transacoes
      .filter(t => t.tipo === 'despesa')
      .reduce((acc, t) => acc + t.valor, 0);
    this.saldo = this.totalReceitas - this.totalDespesas;
  }

  toggleForm() {
    this.mostrarForm = !this.mostrarForm;
  }

  salvar() {
    if (this.form.invalid) return;
    const email = this.getEmail();
    if (!email) return;
    const { tipo, descricao, valor, data } = this.form.value;
    this.transacoes = this.dataService.addTransacao(email, {
      tipo: tipo as 'receita' | 'despesa',
      descricao: descricao as string,
      valor: Number(valor),
      data: data as string,
    });
    this.calcularTotais();
    this.form.reset({
      tipo: 'receita',
      descricao: '',
      valor: 0,
      data: new Date().toISOString().substring(0, 10),
    });
    this.notificationService.add(email, `Nova ${tipo === 'receita' ? 'receita' : 'despesa'}: R$ ${Number(valor).toFixed(2)} - ${descricao}`, 'success');
    this.mostrarForm = false;
  }
}
