import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { DataService, Transacao, MetaFinanceira, Investimento } from '../../services/data.service';
import { AlertsService } from '../../services/alerts.service';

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
    private alertsService: AlertsService,
  ) {}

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
      this.metas = [];
      this.investimentos = [];
      this.recalcular();
      return;
    }
    this.transacoes = this.dataService.getTransacoes(email);
    this.metas = this.dataService.getMetas(email);
    this.investimentos = this.dataService.getInvestimentos(email);
    this.recalcular();
  }

  private recalcular() {
    this.totalReceitas = this.transacoes
      .filter(t => t.tipo === 'receita')
      .reduce((acc, t) => acc + t.valor, 0);
    this.totalDespesas = this.transacoes
      .filter(t => t.tipo === 'despesa')
      .reduce((acc, t) => acc + t.valor, 0);
    this.saldo = this.totalReceitas - this.totalDespesas;

    this.totalInvestido = this.investimentos
      .reduce((acc, i) => acc + i.valor, 0);

    const totalMovimento = this.totalReceitas + this.totalDespesas;
    this.percentReceitas = totalMovimento ? (this.totalReceitas / totalMovimento) * 100 : 0;
    this.percentDespesas = totalMovimento ? (this.totalDespesas / totalMovimento) * 100 : 0;

    this.ultimasTransacoes = this.transacoes.slice(0, 5);

    this.verificarAlertas();
  }

  private verificarAlertas() {
    const email = this.authService.getEmail();
    if (!email) return;

    // thresholds
    const DESPESAS_ALTAS = 5000;
    const LUCRO_ALTO = 2000;

    // alerta de gastos altos
    if (!this.highExpensesNotified && this.totalDespesas > DESPESAS_ALTAS) {
      this.highExpensesNotified = true;
      this.alertsService
        .notifyHighExpenses(email, this.totalReceitas, this.totalDespesas)
        .subscribe({ error: () => (this.highExpensesNotified = false) });
    }

    // alerta de lucro alto
    const lucro = this.saldo;
    if (!this.highProfitNotified && lucro > LUCRO_ALTO) {
      this.highProfitNotified = true;
      this.alertsService
        .notifyHighProfit(email, this.totalReceitas, lucro)
        .subscribe({ error: () => (this.highProfitNotified = false) });
    }
  }
}
