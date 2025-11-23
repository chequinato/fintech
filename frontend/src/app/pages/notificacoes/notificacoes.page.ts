import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { NotificationItem, NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-notificacoes-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-4">
      <h2 class="text-xl font-semibold tracking-tight">Notificações</h2>
      <p class="text-xs text-slate-400">Histórico de ações e alertas em tempo real</p>

      <div class="bg-slate-900 border border-slate-800 rounded-xl p-4 min-h-40">
        <p class="text-xs text-slate-400 mb-2">Histórico</p>
        <div *ngIf="notificacoes.length; else vazio" class="space-y-2 text-xs text-slate-200">
          <div
            *ngFor="let n of notificacoes"
            class="flex items-start gap-2 rounded-md border border-slate-800 px-3 py-2 bg-slate-900/60"
          >
            <span
              class="material-icons text-base mt-[1px]"
              [ngClass]="{
                'text-emerald-400': n.type === 'success',
                'text-sky-400': n.type === 'info',
                'text-amber-400': n.type === 'warning',
                'text-red-400': n.type === 'error'
              }"
            >
              {{ n.type === 'success' ? 'check_circle' : n.type === 'warning' ? 'warning' : n.type === 'error' ? 'error' : 'info' }}
            </span>
            <div class="flex-1">
              <p class="text-slate-50">{{ n.message }}</p>
              <p class="text-[10px] text-slate-500">{{ n.createdAt | date:'dd/MM/yyyy HH:mm' }}</p>
            </div>
          </div>
        </div>
        <ng-template #vazio>
          <p class="text-[11px] text-slate-500">Nenhuma notificação ainda. Crie transações, metas ou investimentos para ver aqui.</p>
        </ng-template>
      </div>
    </div>
  `,
})
export class NotificacoesPage implements OnInit {
  notificacoes: NotificationItem[] = [];

  constructor(
    private authService: AuthService,
    private notificationService: NotificationService,
  ) {}

  ngOnInit() {
    const email = this.authService.getEmail();
    if (!email) return;
    this.notificacoes = this.notificationService.getHistory(email);
  }
}
