import { Routes } from '@angular/router';
import { LoginPage } from './pages/auth/login.page';
import { RegisterPage } from './pages/auth/register.page';
import { MainLayoutComponent } from './layout/main-layout.component';
import { DashboardPage } from './pages/dashboard/dashboard.page';
import { TransacoesPage } from './pages/transacoes/transacoes.page';
import { MetasPage } from './pages/metas/metas.page';
import { InvestimentosPage } from './pages/investimentos/investimentos.page';
import { PlanejamentoPage } from './pages/planejamento/planejamento.page';
import { IaPage } from './pages/ia/ia.page';
import { NotificacoesPage } from './pages/notificacoes/notificacoes.page';
import { PerfilPage } from './pages/perfil/perfil.page';

export const routes: Routes = [
  // primeira rota: sempre redireciona para a tela de login
  { path: '', pathMatch: 'full', redirectTo: 'auth/login' },

  {
    path: 'auth',
    children: [
      { path: 'login', component: LoginPage },
      { path: 'cadastro', component: RegisterPage },
      { path: '', pathMatch: 'full', redirectTo: 'login' },
    ],
  },
  {
    path: 'app',
    component: MainLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardPage },
      { path: 'transacoes', component: TransacoesPage },
      { path: 'metas', component: MetasPage },
      { path: 'investimentos', component: InvestimentosPage },
      { path: 'planejamento', component: PlanejamentoPage },
      { path: 'ia', component: IaPage },
      { path: 'notificacoes', component: NotificacoesPage },
      { path: 'perfil', component: PerfilPage },
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
    ],
  },
  { path: '**', redirectTo: 'auth/login' },
];
