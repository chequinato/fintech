import { Injectable, signal } from '@angular/core';

export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface NotificationItem {
  id: string;
  type: NotificationType;
  message: string;
  createdAt: string; // ISO
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private buildKey(email: string) {
    return `fintech_notifications_${email}`;
  }

  // toasts rápidos na tela
  readonly toasts = signal<NotificationItem[]>([]);

  private loadHistory(email: string): NotificationItem[] {
    if (typeof localStorage === 'undefined') return [];
    const raw = localStorage.getItem(this.buildKey(email));
    if (!raw) return [];
    try {
      return JSON.parse(raw) as NotificationItem[];
    } catch {
      return [];
    }
  }

  private saveHistory(email: string, items: NotificationItem[]) {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(this.buildKey(email), JSON.stringify(items));
  }

  getHistory(email: string): NotificationItem[] {
    return this.loadHistory(email);
  }

  add(email: string, message: string, type: NotificationType = 'info') {
    const item: NotificationItem = {
      id: crypto.randomUUID(),
      type,
      message,
      createdAt: new Date().toISOString(),
    };

    // atualiza histórico persistido
    const history = this.loadHistory(email);
    const updatedHistory = [item, ...history];
    this.saveHistory(email, updatedHistory);

    // adiciona toast rápido
    const current = this.toasts();
    this.toasts.set([item, ...current]);

    // remove toast depois de alguns segundos
    setTimeout(() => {
      this.toasts.update((items) => items.filter((n) => n.id !== item.id));
    }, 3000);
  }
}
