import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { DataService, PlanejamentoRecorrente } from '../../services/data.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-planejamento-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold tracking-tight">Planejamento recorrente</h2>
          <p class="text-xs text-slate-400">Registre planos e ações periódicas</p>
        </div>
        <button
          class="inline-flex items-center rounded-md bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-medium"
          (click)="toggleForm()"
        >
          {{ mostrarForm ? 'Cancelar' : 'Novo planejamento' }}
        </button>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-40 space-y-3">
        <p class="text-xs text-slate-400 mb-1">Planejamentos</p>

        <div *ngIf="mostrarForm" class="border-t border-slate-800 pt-3 mt-1">
          <form [formGroup]="form" (ngSubmit)="salvar()" class="space-y-2 text-xs">
            <input
              type="text"
              placeholder="Nome do planejamento"
              formControlName="nome"
              class="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
            <input
              type="text"
              placeholder="Frequência (ex: mensal, toda sexta)"
              formControlName="frequencia"
              class="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
            />
            <button
              type="submit"
              class="inline-flex items-center rounded-md bg-sky-600 hover:bg-sky-500 px-3 py-1.5 text-xs font-medium mt-1"
              [disabled]="form.invalid"
            >
              Salvar planejamento
            </button>
          </form>
        </div>

        <div *ngIf="planejamentos.length; else vazio" class="space-y-2 text-xs text-slate-200">
          <div
            *ngFor="let p of planejamentos"
            class="rounded-md border border-slate-800 px-3 py-2 bg-slate-900/60"
          >
            <p class="text-sm font-semibold text-sky-300">{{ p.nome }}</p>
            <p class="text-[11px] text-slate-400">Frequência: {{ p.frequencia }}</p>
          </div>
        </div>
        <ng-template #vazio>
          <p class="text-[11px] text-slate-500">Nenhum planejamento cadastrado ainda.</p>
        </ng-template>
      </div>
    </div>
  `,
})
export class PlanejamentoPage implements OnInit {
  form!: FormGroup;
  planejamentos: PlanejamentoRecorrente[] = [];
  mostrarForm = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private dataService: DataService,
    private notificationService: NotificationService,
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      frequencia: ['', Validators.required],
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
      this.planejamentos = [];
      return;
    }
    this.planejamentos = this.dataService.getPlanejamentos(email);
  }

  toggleForm() {
    this.mostrarForm = !this.mostrarForm;
  }

  salvar() {
    if (this.form.invalid) return;
    const email = this.getEmail();
    if (!email) return;
    const { nome, frequencia } = this.form.value;
    this.planejamentos = this.dataService.addPlanejamento(email, {
      nome: nome as string,
      frequencia: frequencia as string,
    });
    this.form.reset({ nome: '', frequencia: '' });
    this.notificationService.add(email, `Planejamento criado: ${nome} (${frequencia})`, 'info');
    this.mostrarForm = false;
  }
}
