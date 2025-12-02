import { Injectable } from '@angular/core';
import { BehaviorSubject, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { HttpClient } from '@angular/common/http';
import { UserDataApiService } from './user-data-api.service';

export interface Transacao { id: string; tipo: 'receita' | 'despesa'; descricao: string; valor: number; data: string; }
export interface MetaFinanceira { id: string; nome: string; objetivo: number; atual: number; }
export interface Investimento { id: string; nome: string; valor: number; prazoMeses: number; }
export interface PlanejamentoRecorrente { id: string; nome: string; frequencia: string; }
export interface UsuarioData {
  transacoes: Transacao[];
  metas: MetaFinanceira[];
  investimentos: Investimento[];
  planejamentos: PlanejamentoRecorrente[];
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private transacoesSubject = new BehaviorSubject<Transacao[]>([]);
  transacoes$ = this.transacoesSubject.asObservable();

  private metasSubject = new BehaviorSubject<MetaFinanceira[]>([]);
  metas$ = this.metasSubject.asObservable();

  private investimentosSubject = new BehaviorSubject<Investimento[]>([]);
  investimentos$ = this.investimentosSubject.asObservable();

  private planejamentosSubject = new BehaviorSubject<PlanejamentoRecorrente[]>([]);
  planejamentos$ = this.planejamentosSubject.asObservable();

  constructor(private api: UserDataApiService, private http: HttpClient) {}

  // =================== Local Loader ===================
  loadLocal(userId: string): UsuarioData {
    const transacoes: Transacao[] = JSON.parse(localStorage.getItem(`transacoes_${userId}`) || '[]');
    const metas: MetaFinanceira[] = JSON.parse(localStorage.getItem(`metas_${userId}`) || '[]');
    const investimentos: Investimento[] = JSON.parse(localStorage.getItem(`investimentos_${userId}`) || '[]');
    const planejamentos: PlanejamentoRecorrente[] = JSON.parse(localStorage.getItem(`planejamentos_${userId}`) || '[]');

    return { transacoes, metas, investimentos, planejamentos };
  }

  // =================== Transações ===================
  getTransacoes(userId: string) {
    this.api.getTransacoes(userId).pipe(
      catchError(() => of([]))
    ).subscribe(list => {
      this.transacoesSubject.next(list);
      localStorage.setItem(`transacoes_${userId}`, JSON.stringify(list));
    });
  }

  addTransacao(userId: string, transacao: Omit<Transacao, 'id'>) {
    this.api.criarTransacao(userId, transacao).pipe(
      catchError(() => of(null))
    ).subscribe(created => {
      if (created) {
        const current = this.transacoesSubject.getValue();
        const updated = [created, ...current];
        this.transacoesSubject.next(updated);
        localStorage.setItem(`transacoes_${userId}`, JSON.stringify(updated));
      }
    });
  }

  // =================== Metas ===================
  getMetas(userId: string) {
    this.api.getMetas(userId).pipe(
      catchError(() => of([]))
    ).subscribe(list => {
      this.metasSubject.next(list);
      localStorage.setItem(`metas_${userId}`, JSON.stringify(list));
    });
  }

  addMeta(userId: string, meta: Omit<MetaFinanceira, 'id'>) {
    this.api.criarMeta(userId, meta).pipe(
      catchError(() => of(null))
    ).subscribe(created => {
      if (created) {
        const current = this.metasSubject.getValue();
        const updated = [created, ...current];
        this.metasSubject.next(updated);
        localStorage.setItem(`metas_${userId}`, JSON.stringify(updated));
      }
    });
  }

  // =================== Investimentos ===================
  getInvestimentos(userId: string) {
    this.api.getInvestimentos(userId).pipe(
      catchError(() => of([]))
    ).subscribe(list => {
      this.investimentosSubject.next(list);
      localStorage.setItem(`investimentos_${userId}`, JSON.stringify(list));
    });
  }

  addInvestimento(userId: string, investimento: Omit<Investimento, 'id'>) {
    this.api.criarInvestimento(userId, investimento).pipe(
      catchError(() => of(null))
    ).subscribe(created => {
      if (created) {
        const current = this.investimentosSubject.getValue();
        const updated = [created, ...current];
        this.investimentosSubject.next(updated);
        localStorage.setItem(`investimentos_${userId}`, JSON.stringify(updated));
      }
    });
  }

  // =================== Planejamentos ===================
  getPlanejamentos(userId: string) {
    this.api.getPlanejamentos(userId).pipe(
      catchError(() => of([]))
    ).subscribe(list => {
      this.planejamentosSubject.next(list);
      localStorage.setItem(`planejamentos_${userId}`, JSON.stringify(list));
    });
  }

  addPlanejamento(userId: string, planejamento: Omit<PlanejamentoRecorrente, 'id'>) {
    this.api.criarPlanejamento(userId, planejamento).pipe(
      catchError(() => of(null))
    ).subscribe(created => {
      if (created) {
        const current = this.planejamentosSubject.getValue();
        const updated = [created, ...current];
        this.planejamentosSubject.next(updated);
        localStorage.setItem(`planejamentos_${userId}`, JSON.stringify(updated));
      }
    });
  }
}
