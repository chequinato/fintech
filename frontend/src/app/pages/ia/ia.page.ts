import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IaService } from '../../services/ia.service';

interface MensagemIa {
  autor: 'usuario' | 'ia';
  texto: string;
  data: Date;
}

@Component({
  selector: 'app-ia-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-4 max-w-3xl">
      <h2 class="text-xl font-semibold tracking-tight">IA Financeira</h2>
      <p class="text-xs text-slate-400">Converse com uma IA para tirar dúvidas sobre finanças pessoais.</p>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-60 flex flex-col">
        <div class="flex-1 space-y-2 text-xs text-slate-200 mb-3 overflow-y-auto max-h-80 pr-1">
          <div class="bg-slate-800/80 rounded-lg px-3 py-2 w-max max-w-[80%]">
            <p>Pergunte algo como: "Como montar uma reserva de emergência?"</p>
          </div>

          <ng-container *ngFor="let m of mensagens">
            <div
              class="rounded-lg px-3 py-2 w-max max-w-[80%]"
              [ngClass]="m.autor === 'usuario'
                ? 'bg-sky-900/60 border border-sky-700 ml-auto'
                : 'bg-slate-800/80 border border-slate-700'"
            >
              <p class="whitespace-pre-line">{{ m.texto }}</p>
            </div>
          </ng-container>

          <div *ngIf="carregando" class="text-[11px] text-slate-400">IA pensando...</div>
        </div>
        <form class="flex gap-2 mt-auto" (ngSubmit)="enviar()">
          <input
            type="text"
            [(ngModel)]="pergunta"
            name="pergunta"
            placeholder="Digite sua dúvida financeira..."
            class="flex-1 rounded-md bg-slate-950 border border-slate-700 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
          />
          <button
            type="submit"
            class="inline-flex items-center rounded-md bg-sky-600 hover:bg-sky-500 px-3 py-2 text-xs font-medium"
            [disabled]="!pergunta || carregando"
          >
            Enviar
          </button>
        </form>
      </div>
    </div>
  `,
})
export class IaPage {
  pergunta = '';
  mensagens: MensagemIa[] = [];
  carregando = false;

  constructor(private iaService: IaService) {}

  enviar() {
    const texto = this.pergunta.trim();
    if (!texto) return;

    const msgUsuario: MensagemIa = { autor: 'usuario', texto, data: new Date() };
    this.mensagens.push(msgUsuario);
    this.pergunta = '';
    this.carregando = true;

    this.iaService.perguntar(texto).subscribe({
      next: (res) => {
        const msgIa: MensagemIa = { autor: 'ia', texto: res.resposta, data: new Date() };
        this.mensagens.push(msgIa);
        this.carregando = false;
      },
      error: () => {
        const msgIa: MensagemIa = {
          autor: 'ia',
          texto: 'Não consegui processar sua pergunta agora. Tente novamente em alguns instantes.',
          data: new Date(),
        };
        this.mensagens.push(msgIa);
        this.carregando = false;
      },
    });
  }
}
