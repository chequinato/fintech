import { Component } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="min-h-screen flex bg-slate-950 text-slate-50">
      <!-- Sidebar -->
      <aside class="w-64 bg-slate-900 border-r border-slate-800 hidden md:flex flex-col">
        <div class="px-6 py-4 border-b border-slate-800">
          <h1 class="text-xl font-bold tracking-tight">Fintech Pessoal</h1>
          <p class="text-xs text-slate-400">Seu painel financeiro inteligente</p>
        </div>
        <nav class="flex-1 px-3 py-4 space-y-1 text-sm">
          <a routerLink="/app/dashboard" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">dashboard</span>
            <span>Dashboard</span>
          </a>
          <a routerLink="/app/transacoes" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">swap_vert</span>
            <span>Transações</span>
          </a>
          <a routerLink="/app/metas" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">flag</span>
            <span>Metas Financeiras</span>
          </a>
          <a routerLink="/app/investimentos" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">trending_up</span>
            <span>Investimentos</span>
          </a>
          <a routerLink="/app/planejamento" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">event_repeat</span>
            <span>Planejamento Recorrente</span>
          </a>
          <a routerLink="/app/ia" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">smart_toy</span>
            <span>IA Financeira</span>
          </a>
          <a routerLink="/app/notificacoes" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">notifications</span>
            <span>Notificações</span>
          </a>
          <a routerLink="/app/perfil" routerLinkActive="bg-slate-800 text-sky-400" class="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-slate-800 transition">
            <span class="material-icons text-base">person</span>
            <span>Perfil</span>
          </a>
        </nav>
      </aside>

      <!-- Conteúdo principal -->
      <div class="flex-1 flex flex-col">
        <!-- Topbar -->
        <header class="h-14 flex items-center justify-between px-4 border-b border-slate-800 bg-slate-900/80 backdrop-blur">
          <div class="flex items-center gap-2">
            <button class="md:hidden inline-flex items-center justify-center rounded-md border border-slate-700 px-2 py-1 text-slate-200 text-xs">
              Menu
            </button>
            <span class="text-sm text-slate-400">Resumo financeiro, metas, investimentos e IA integrada</span>
          </div>
          <div class="flex items-center gap-3 text-xs">
            <span class="hidden sm:inline text-slate-400">Olá, Usuário</span>
            <button
              class="inline-flex items-center rounded-md border border-slate-700 px-2 py-1 text-[11px] text-slate-200 hover:bg-slate-800"
              (click)="logout()"
            >
              Sair
            </button>
            <div class="h-8 w-8 rounded-full bg-gradient-to-br from-sky-500 to-emerald-400 flex items-center justify-center text-xs font-semibold">
              U
            </div>
          </div>
        </header>

        <main class="flex-1 p-4 md:p-6 bg-slate-950 overflow-auto">
          <router-outlet />
        </main>
      </div>
    </div>
  `,
})
export class MainLayoutComponent {
  constructor(private router: Router, private authService: AuthService) {}

  logout() {
    // limpa estado local de usuário logado e volta para o login
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}
