import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { DataService, MetaFinanceira } from '../../services/data.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-metas-page',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="space-y-4">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-xl font-semibold tracking-tight">Metas financeiras</h2>
          <p class="text-xs text-slate-400">Defina e acompanhe seus objetivos</p>
        </div>
        <button
          class="inline-flex items-center rounded-md bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-medium"
          (click)="toggleForm()"
        >
          {{ mostrarForm ? 'Cancelar' : 'Nova meta' }}
        </button>
      </div>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-4 min-h-40">
        <p class="text-xs text-slate-400 mb-2">Suas metas</p>

        <div *ngIf="mostrarForm" class="border-t border-slate-800 pt-3 mt-1">
          <form [formGroup]="form" (ngSubmit)="salvar()" class="space-y-2 text-xs">
            <input
              type="text"
              placeholder="Nome da meta"
              formControlName="nome"
              class="w-full rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            />
            <div class="grid grid-cols-2 gap-2">
              <input
                type="number"
                placeholder="Objetivo (R$)"
                formControlName="objetivo"
                class="rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
              <input
                type="number"
                placeholder="Atual (R$)"
                formControlName="atual"
                class="rounded-md bg-slate-950 border border-slate-700 px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
              />
            </div>
            <button
              type="submit"
              class="inline-flex items-center rounded-md bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-xs font-medium mt-1"
              [disabled]="form.invalid"
            >
              Salvar meta
            </button>
          </form>
        </div>

        <div *ngIf="metas.length; else vazio" class="grid gap-2 md:grid-cols-2 text-xs text-slate-200">
          <div
            *ngFor="let m of metas"
            class="rounded-md border border-slate-800 px-3 py-2 bg-slate-900/60 space-y-1"
          >
            <p class="text-sm font-semibold text-sky-300">{{ m.nome }}</p>
            <p class="text-[11px] text-slate-400">Objetivo: R$ {{ m.objetivo | number:'1.2-2' }}</p>
            <p class="text-[11px] text-slate-400">Atual: R$ {{ m.atual | number:'1.2-2' }}</p>
            <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                class="h-full bg-emerald-500"
                [style.width.%]="(m.atual / m.objetivo) * 100 | number:'1.0-0'"
              ></div>
            </div>
          </div>
        </div>
        <ng-template #vazio>
          <p class="text-[11px] text-slate-500">Nenhuma meta cadastrada ainda.</p>
        </ng-template>
      </div>
    </div>
  `,
})
export class MetasPage implements OnInit {
  form!: FormGroup;
  metas: MetaFinanceira[] = [];
  mostrarForm = false;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private dataService: DataService,
    private notificationService: NotificationService,
  ) {
    this.form = this.fb.group({
      nome: ['', Validators.required],
      objetivo: [0, [Validators.required, Validators.min(0.01)]],
      atual: [0, [Validators.required, Validators.min(0)]],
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
      this.metas = [];
      return;
    }
    this.metas = this.dataService.getMetas(email);
  }

  toggleForm() {
    this.mostrarForm = !this.mostrarForm;
  }

  salvar() {
    if (this.form.invalid) return;
    const email = this.getEmail();
    if (!email) return;
    const { nome, objetivo, atual } = this.form.value;
    this.metas = this.dataService.addMeta(email, {
      nome: nome as string,
      objetivo: Number(objetivo),
      atual: Number(atual),
    });
    this.form.reset({ nome: '', objetivo: 0, atual: 0 });
    this.notificationService.add(email, `Meta criada: ${nome} (R$ ${Number(atual).toFixed(2)} / R$ ${Number(objetivo).toFixed(2)})`, 'info');
    this.mostrarForm = false;
  }
}
