import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../services/notification.service';

@Component({
  selector: 'app-notifications-overlay',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed top-3 right-3 z-50 space-y-2 w-64" *ngIf="toasts().length">
      <div
        *ngFor="let n of toasts()"
        class="rounded-lg border px-3 py-2 text-xs shadow-lg bg-slate-900/90 border-slate-700 flex items-start gap-2"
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
        </div>
      </div>
    </div>
  `,
})
export class NotificationsOverlayComponent {
  readonly toasts = computed(() => this.notificationService.toasts());

  constructor(private notificationService: NotificationService) {}
}
