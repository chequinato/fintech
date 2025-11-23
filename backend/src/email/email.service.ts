import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);
  private readonly transporter: nodemailer.Transporter;
  private readonly from: string;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    this.from = process.env.ALERT_FROM_EMAIL ?? process.env.SMTP_USER ?? '';
  }

  async enviarAlertaGastosAltos(
    para: string,
    totalDespesas: number,
    totalReceitas: number,
  ): Promise<void> {
    if (!para || !this.from) {
      this.logger.warn('Configuração de e-mail incompleta, não foi possível enviar alerta de gastos altos.');
      return;
    }

    const assunto = 'Alerta: seus gastos estão altos';
    const texto = [
      'Olá,',
      '',
      'Identificamos que suas despesas neste período estão altas em relação às suas receitas.',
      `- Receitas: R$ ${totalReceitas.toFixed(2)}`,
      `- Despesas: R$ ${totalDespesas.toFixed(2)}`,
      '',
      'Revise suas transações, corte gastos desnecessários e ajuste seu planejamento para não comprometer seu orçamento.',
      '',
      'Este é um aviso automático gerado pelo seu painel financeiro.',
    ].join('\n');

    await this.enviarEmail(para, assunto, texto);
  }

  async enviarAlertaLucroAlto(
    para: string,
    lucro: number,
    totalReceitas: number,
  ): Promise<void> {
    if (!para || !this.from) {
      this.logger.warn('Configuração de e-mail incompleta, não foi possível enviar alerta de lucro alto.');
      return;
    }

    const assunto = 'Parabéns: seus lucros estão altos!';
    const texto = [
      'Olá,',
      '',
      'Boas notícias! Seu resultado financeiro neste período está positivo.',
      `- Receitas: R$ ${totalReceitas.toFixed(2)}`,
      `- Lucro (Receitas - Despesas): R$ ${lucro.toFixed(2)}`,
      '',
      'Aproveite para reforçar sua reserva de emergência ou aumentar os aportes em investimentos.',
      '',
      'Este é um aviso automático gerado pelo seu painel financeiro.',
    ].join('\n');

    await this.enviarEmail(para, assunto, texto);
  }

  private async enviarEmail(para: string, assunto: string, texto: string): Promise<void> {
    try {
      await this.transporter.sendMail({
        from: this.from,
        to: para,
        subject: assunto,
        text: texto,
      });
      this.logger.log(`E-mail enviado para ${para}: ${assunto}`);
    } catch (error) {
      this.logger.error(`Erro ao enviar e-mail para ${para}: ${assunto}`, error as any);
    }
  }
}
