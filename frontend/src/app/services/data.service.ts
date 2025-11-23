import { Injectable } from '@angular/core';

export interface Transacao {
  id: string;
  tipo: 'receita' | 'despesa';
  descricao: string;
  valor: number;
  data: string; // ISO
}

export interface MetaFinanceira {
  id: string;
  nome: string;
  objetivo: number;
  atual: number;
}

export interface Investimento {
  id: string;
  nome: string;
  valor: number;
  prazoMeses: number;
}

export interface PlanejamentoRecorrente {
  id: string;
  nome: string;
  frequencia: string;
}

export interface UsuarioData {
  transacoes: Transacao[];
  metas: MetaFinanceira[];
  investimentos: Investimento[];
  planejamentos: PlanejamentoRecorrente[];
}

@Injectable({ providedIn: 'root' })
export class DataService {
  private buildKey(email: string) {
    return `fintech_data_${email}`;
  }

  private load(email: string): UsuarioData {
    if (typeof localStorage === 'undefined') {
      return { transacoes: [], metas: [], investimentos: [], planejamentos: [] };
    }
    const raw = localStorage.getItem(this.buildKey(email));
    if (!raw) return { transacoes: [], metas: [], investimentos: [], planejamentos: [] };
    try {
      const parsed = JSON.parse(raw) as UsuarioData;
      return {
        transacoes: parsed.transacoes ?? [],
        metas: parsed.metas ?? [],
        investimentos: parsed.investimentos ?? [],
        planejamentos: parsed.planejamentos ?? [],
      };
    } catch {
      return { transacoes: [], metas: [], investimentos: [], planejamentos: [] };
    }
  }

  private save(email: string, data: UsuarioData) {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(this.buildKey(email), JSON.stringify(data));
  }

  getTransacoes(email: string): Transacao[] {
    return this.load(email).transacoes;
  }

  addTransacao(email: string, transacao: Omit<Transacao, 'id'>): Transacao[] {
    const data = this.load(email);
    const nova: Transacao = { ...transacao, id: crypto.randomUUID() };
    data.transacoes = [nova, ...data.transacoes];
    this.save(email, data);
    return data.transacoes;
  }

  getMetas(email: string): MetaFinanceira[] {
    return this.load(email).metas;
  }

  addMeta(email: string, meta: Omit<MetaFinanceira, 'id'>): MetaFinanceira[] {
    const data = this.load(email);
    const nova: MetaFinanceira = { ...meta, id: crypto.randomUUID() };
    data.metas = [nova, ...data.metas];
    this.save(email, data);
    return data.metas;
  }

  getInvestimentos(email: string): Investimento[] {
    return this.load(email).investimentos;
  }

  addInvestimento(email: string, investimento: Omit<Investimento, 'id'>): Investimento[] {
    const data = this.load(email);
    const novo: Investimento = { ...investimento, id: crypto.randomUUID() };
    data.investimentos = [novo, ...data.investimentos];
    this.save(email, data);
    return data.investimentos;
  }

  getPlanejamentos(email: string): PlanejamentoRecorrente[] {
    return this.load(email).planejamentos;
  }

  addPlanejamento(email: string, planejamento: Omit<PlanejamentoRecorrente, 'id'>): PlanejamentoRecorrente[] {
    const data = this.load(email);
    const novo: PlanejamentoRecorrente = { ...planejamento, id: crypto.randomUUID() };
    data.planejamentos = [novo, ...data.planejamentos];
    this.save(email, data);
    return data.planejamentos;
  }
}
