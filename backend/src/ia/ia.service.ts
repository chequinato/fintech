import { Injectable } from '@nestjs/common';

@Injectable()
export class IaService {
  async responder(pergunta: string): Promise<string> {
    const base = pergunta.trim() || 'sua situação financeira';

    // Simulação de IA: aqui depois você pluga a chamada real para uma API externa (OpenAI, etc.)
    return [
      `Analisando: ${base}.`,
      '',
      'Aqui vão alguns pontos para considerar:',
      '- Tenha uma reserva de emergência entre 3 a 6 meses dos seus custos fixos;',
      '- Registre todas as receitas e despesas (você pode usar as abas de Transações do sistema);',
      '- Separe metas claras (curto, médio e longo prazo) na aba de Metas;',
      '- Sempre que possível, automatize investimentos recorrentes (use a aba de Planejamento).',
      '',
      'Lembre-se: esta resposta é genérica. Ajuste sempre para a sua realidade de renda, dívidas e objetivos.',
    ].join('\n');
  }
}
