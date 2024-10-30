import { Injectable, Input } from '@angular/core';
import { Router} from '@angular/router';

enum Routes {
  Home = '',
  Services = '/services',
  Agendamento = '/agendamento',
  Dashboard = '/dashboard',
  Prices = '/prices',
  Contact = '/contact',
  About = '/about',
  Login = '/login',
  Register = '/register',
  Profile = '/profile',
  Settings = '/settings'
}


@Injectable({
  providedIn: 'root'
})
export class NavigationService {

  @Input() menuItems!: any[];

  constructor(private readonly router: Router) {}


  goToHome() {
    this.navigateTo(Routes.Home);
  }

  goToServices() {
    this.navigateTo(Routes.Services);
  }

  goToAgendamento() {
    this.navigateTo(Routes.Agendamento);
  }

  goToPrice() {
    this.navigateTo(Routes.Prices);
  }

  goToContact() {
    this.navigateTo(Routes.Contact);
  }

  goToAbout() {
    this.navigateTo(Routes.About);
  }

  goToLogin() {
    this.navigateTo(Routes.Login);
  }

  goToRegister() {
    this.navigateTo(Routes.Register);
  }

  goToProfile() {
    this.navigateTo(Routes.Profile);
  }

  goToSettings() {
    this.navigateTo(Routes.Settings);
  }

  
  // Verificações de URL
  isOnHomepage(): boolean {
    return this.router.url === '';
  }

  isOnAgendamentoPage(): boolean {
    return this.router.url.startsWith('/agendamentos');
  }

  // Verificações de login e papéis
  isUserLoggedIn(): boolean {
    return !!localStorage.getItem('user'); // Verifica se o usuário está logado
  }

  public getUserRole(): string | null {
    return localStorage.getItem('userRole'); // Recupera o papel do usuário
  }

  isUserRole(role: string): boolean {
    return this.getUserRole() === role; // Verifica se o usuário possui o papel especificado
  }


  // Opções gerais da página principal acessíveis por todos
  getGeneralOptions() {
    return [
      { label: 'Home', route: '' },
      { label: 'Services', route: '/services' },
      { label: 'Agendamento', route: '/agendamento' },
      { label: 'Dashboard', route: '/dashboard' }, // O redirecionamento será tratado no método goToDashboard()
      { label: 'Prices', route: '/prices' },
      { label: 'Contact', route: '/contact' },
      { label: 'About', route: '/about' },
      { label: 'profile', route: '/profile' },
      { label: 'settings', route: '/settings' },
      { label: 'Login', route: '/login' },
      { label: 'Register', route: '/register' },
    ];
  }

   // Método principal para redirecionar ao dashboard específico com base no papel
goToDashboard() {
  const userRole = this.getUserRole() ?? 'default'; // Obtenha o papel do usuário
  this.navigateTo(userRole);
}

// Método para redirecionar ao dashboard específico com base no papel
private navigateTo(role: string) {
  const roleRoutes: { [key: string]: string } = {
    admin: '/dashboard/',
    medico: '/dashboard/',
    enfermeiro: '/dashboard/',
    recepcionista: '/dashboard/',
    paciente: '/dashboard/',
    pacientevip: '/dashboard/',
    gestor: '/dashboard/',
    farmaceutico: '/dashboard/',
    contador: '/dashboard/',
    estudante: '/dashboard/',
  };

  // Asegura que o valor de userRole é uma chave válida ou define um valor padrão
  const route = roleRoutes[role] || '/login'; // Fallback para home
  
  // Navega para a rota correspondente ao papel do usuário
  this.router.navigate([route]).catch(err => {
    console.error('Navigation error:', err);
    // Lógica para tratar o erro pode ser adicionada aqui
  });
}
  

    // Opções específicas do dashboard para todos os papéis
    getDashboardOptions() {
      return [
        { label: 'Painel', route: '/dashboard' },
        { label: 'Departamentos', route: '/departamentos' },
        { label: 'Consultas', route: '/consultas' },
        { label: 'Usuários', route: '/users' },
        { label: 'Unidades Médicas', route: '/unidades-medicas' },
        { label: 'Monitorar Unidades', route: '/monitorar-unidades' },
        { label: 'Financeiro', route: '/financeiro' },
        { label: 'Quadro de Eventos', route: '/quadro-eventos' },
        { label: 'Relatórios', route: '/relatorios' },
        { label: 'Suporte', route: '/suporte' },
        { label: 'profile', route: '/profile' },
        { label: 'settings', route: '/settings' },
      ];
    }

 // Montagem do menu com base no papel do usuário
 getMenuItems() {
  const commonMenu = [
    { label: 'Home', route: '' },
    { label: 'Services', route: '/services' },
    { label: 'Agendamento', route: '/agendamento' },
    { label: 'Dashboard', route: '/dashboard' },
    { label: 'Prices', route: '/prices' },
    { label: 'Contact', route: '/contact' },
    { label: 'About', route: '/about' },
    { label: 'profile', route: '/profile' },
    { label: 'settings', route: '/settings' },
    { label: 'login', route: '/login' },
    { label: 'register', route: '/register' },
    
  ];

  const dashboardMenu = [
    { label: 'Painel', route: '/dashboard' },
    { label: 'Departamentos', route: '/dashboard/departamentos' },
    { label: 'Consultas', route: '/dashboard/consultas' },
    { label: 'Usuários', route: '/dashboard/users' },
    { label: 'Unidades Médicas', route: '/dashboard/unidades' },
    { label: 'Monitorar Unidades', route: '/dashboard/monitorar-unidades' },
    { label: 'Financeiro', route: '/dashboard/finance' },
    { label: 'Quadro de Eventos', route: '/dashboard/eventos' },
    { label: 'Relatórios', route: '/dashboard/relatorios' },
    { label: 'Suporte', route: '/dashboard/suporte' },
    { label: 'Settings', route: '/dashboard/settings' },
  ];

  // Verifica qual o papel do usuário para personalizar o menu
  if (this.isUserRole('admin')) {
    return [...commonMenu, ...dashboardMenu];
  } else if (this.isUserRole('medico') || this.isUserRole('enfermeiro')) {
    return [
      ...commonMenu,
      { label: 'Consultas', route: '/consultas' },
      { label: 'Relatórios', route: '/relatorios' },
      ...dashboardMenu,
    ];
  } else if (this.isUserRole('paciente') || this.isUserRole('pacientevip')) {
    return [
      ...commonMenu,
      { label: 'Meu Perfil', route: '/profile' },
      { label: 'Agendar Consulta', route: '/agendamento' },
      ...dashboardMenu,
    ];
  } else if (this.isUserRole('recepcionista') || this.isUserRole('farmaceutico') || this.isUserRole('contador') || this.isUserRole('gestor') || this.isUserRole('estudante')) {
    return [
      ...commonMenu,
      ...dashboardMenu,
    ];
  } else {
    // Usuário padrão ou sem papel específico
    return [...commonMenu];
  }
}


}
