import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MetaFinanceira, Investimento, Transacao, PlanejamentoRecorrente } from './data.service';

@Injectable({ providedIn: 'root' })
export class UserDataApiService {
  private readonly apiBase = 'http://localhost:3001';

  constructor(private http: HttpClient) {}

  // ---------- METAS ----------
  getMetas(userId: string): Observable<MetaFinanceira[]> {
    return this.http.get<MetaFinanceira[]>(`${this.apiBase}/goals/${userId}`);
  }

  criarMeta(userId: string, meta: Omit<MetaFinanceira, 'id'>): Observable<MetaFinanceira> {
    return this.http.post<MetaFinanceira>(`${this.apiBase}/goals/${userId}`, meta);
  }

  // ---------- INVESTIMENTOS ----------
  getInvestimentos(userId: string): Observable<Investimento[]> {
    return this.http.get<Investimento[]>(`${this.apiBase}/investments/${userId}`);
  }

  criarInvestimento(userId: string, investimento: Omit<Investimento, 'id'>): Observable<Investimento> {
    return this.http.post<Investimento>(`${this.apiBase}/investments/${userId}`, investimento);
  }

  // ---------- TRANSACOES ----------
  getTransacoes(userId: string): Observable<Transacao[]> {
    return this.http.get<Transacao[]>(`${this.apiBase}/transactions/${userId}`);
  }

  criarTransacao(userId: string, transacao: Omit<Transacao, 'id'>): Observable<Transacao> {
    return this.http.post<Transacao>(`${this.apiBase}/transactions/${userId}`, transacao);
  }

  // ---------- PLANEJAMENTOS ----------
  getPlanejamentos(userId: string): Observable<PlanejamentoRecorrente[]> {
    return this.http.get<PlanejamentoRecorrente[]>(`${this.apiBase}/plans/${userId}`);
  }

  criarPlanejamento(userId: string, planejamento: Omit<PlanejamentoRecorrente, 'id'>): Observable<PlanejamentoRecorrente> {
    return this.http.post<PlanejamentoRecorrente>(`${this.apiBase}/plans/${userId}`, planejamento);
  }
}
