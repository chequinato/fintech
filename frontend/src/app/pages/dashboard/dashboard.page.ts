import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { DataService, Transacao, MetaFinanceira, Investimento } from '../../services/data.service';
import { catchError, of } from 'rxjs';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-4">
      <div>
        <h2 class="text-xl font-semibold tracking-tight">Dashboard financeiro</h2>
        <p class="text-xs text-slate-400">Resumo geral da sua vida financeira</p>
      </div>

      <div class="grid gap-4 md:grid-cols-4">
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400">Saldo geral</p>
          <p class="mt-2 text-2xl font-bold text-emerald-400">R$ {{ saldo | number:'1.2-2' }}</p>
          <p class="mt-1 text-[11px] text-emerald-300">Receitas - Despesas</p>
        </div>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400">Total de despesas</p>
          <p class="mt-2 text-2xl font-bold text-red-400">R$ {{ totalDespesas | number:'1.2-2' }}</p>
          <p class="mt-1 text-[11px] text-red-300">Com base nas transações</p>
        </div>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400">Metas em andamento</p>
          <p class="mt-2 text-2xl font-bold text-sky-400">{{ metas.length }}</p>
          <p class="mt-1 text-[11px] text-sky-300">Total de metas cadastradas</p>
        </div>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4">
          <p class="text-xs text-slate-400">Total investido</p>
          <p class="mt-2 text-2xl font-bold text-amber-300">R$ {{ totalInvestido | number:'1.2-2' }}</p>
          <p class="mt-1 text-[11px] text-amber-200">Soma dos seus investimentos</p>
        </div>
      </div>

      <div class="grid gap-4 md:grid-cols-[2fr,1.2fr]">
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-52">
          <p class="text-xs text-slate-400 mb-2">"Gráfico" de fluxo de caixa (simplificado)</p>
          <div class="h-40 flex flex-col justify-center gap-2 text-xs text-slate-300">
            <div class="flex items-center gap-2">
              <span class="w-16 text-[11px] text-slate-400">Receitas</span>
              <div class="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                <div class="h-full bg-emerald-500" [style.width.%]="percentReceitas"></div>
              </div>
              <span class="w-16 text-right text-[11px]">R$ {{ totalReceitas | number:'1.0-0' }}</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-16 text-[11px] text-slate-400">Despesas</span>
              <div class="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                <div class="h-full bg-red-500" [style.width.%]="percentDespesas"></div>
              </div>
              <span class="w-16 text-right text-[11px]">R$ {{ totalDespesas | number:'1.0-0' }}</span>
            </div>
          </div>
        </div>
        <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-52">
          <p class="text-xs text-slate-400 mb-2">Últimas ações</p>
          <ul class="space-y-2 text-xs text-slate-300" *ngIf="ultimasTransacoes.length; else semAcoes">
            <li *ngFor="let t of ultimasTransacoes">
              <span [ngClass]="t.tipo === 'receita' ? 'text-emerald-300' : 'text-red-300'">
                {{ t.tipo === 'receita' ? '+' : '-' }} R$ {{ t.valor | number:'1.2-2' }}
              </span>
              <span class="text-slate-400"> - {{ t.descricao }}</span>
            </li>
          </ul>
          <ng-template #semAcoes>
            <p class="text-[11px] text-slate-500">Cadastre transações para ver o histórico aqui.</p>
          </ng-template>
        </div>
      </div>
    </div>
  `,
})
export class DashboardPage implements OnInit {
  transacoes: Transacao[] = [];
  metas: MetaFinanceira[] = [];
  investimentos: Investimento[] = [];

  totalReceitas = 0;
  totalDespesas = 0;
  saldo = 0;
  totalInvestido = 0;
  percentReceitas = 0;
  percentDespesas = 0;
  ultimasTransacoes: Transacao[] = [];

  private highExpensesNotified = false;
  private highProfitNotified = false;

  constructor(
    private authService: AuthService,
    private dataService: DataService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
  const userId = this.authService.getUserId();
  if (!userId) return;

  // 1️⃣ Carrega dados locais imediatamente
  const localData = this.dataService['loadLocal'](userId); // hack rápido pra pegar local
  this.transacoes = localData.transacoes;
  this.metas = localData.metas;
  this.investimentos = localData.investimentos;
  this.recalcular();

  // 2️⃣ Subscribes para atualizar o dashboard sempre que os dados mudarem
  this.dataService.transacoes$.subscribe(list => {
    this.transacoes = list;
    this.recalcular();
    this.verificarAlertas();
    this.cdr.detectChanges();
  });
  this.dataService.investimentos$.subscribe(list => {
    this.investimentos = list;
    this.recalcular();
    this.cdr.detectChanges();
  });
  this.dataService.metas$.subscribe(list => {
    this.metas = list;
    this.recalcular();
    this.cdr.detectChanges();
  });

  // 3️⃣ Carrega dados do backend/localStorage
  this.dataService.getTransacoes(userId);
  this.dataService.getInvestimentos(userId);
  this.dataService.getMetas(userId);
}

  private recalcular() {
    this.totalReceitas = this.transacoes
      .filter(t => t.tipo === 'receita')
      .reduce((acc, t) => acc + t.valor, 0);

    this.totalDespesas = this.transacoes
      .filter(t => t.tipo === 'despesa')
      .reduce((acc, t) => acc + t.valor, 0);

    this.saldo = this.totalReceitas - this.totalDespesas;

    this.totalInvestido = this.investimentos.reduce((acc, i) => acc + i.valor, 0);

    const totalMovimento = this.totalReceitas + this.totalDespesas;
    this.percentReceitas = totalMovimento ? (this.totalReceitas / totalMovimento) * 100 : 0;
    this.percentDespesas = totalMovimento ? (this.totalDespesas / totalMovimento) * 100 : 0;

    this.ultimasTransacoes = [...this.transacoes].slice(0, 5);
  }

  private verificarAlertas() {
    const userId = this.authService.getUserId();
    if (!userId) return;

    const DESPESAS_ALTAS = 5000;
    const LUCRO_ALTO = 2000;

    if (!this.highExpensesNotified && this.totalDespesas > DESPESAS_ALTAS) {
      this.highExpensesNotified = true;
      // Notificações comentadas para evitar erro se backend estiver offline
      //const obs = this.alertsService.notifyHighExpenses(userId, this.totalReceitas, this.totalDespesas);
      //if (obs.subscribe) obs.subscribe({ error: () => (this.highExpensesNotified = false) });
    }

    if (!this.highProfitNotified && this.saldo > LUCRO_ALTO) {
      this.highProfitNotified = true;
      //const obs = this.alertsService.notifyHighProfit(userId, this.totalReceitas, this.saldo);
      //if (obs.subscribe) obs.subscribe({ error: () => (this.highProfitNotified = false) });
    }
  }
}
