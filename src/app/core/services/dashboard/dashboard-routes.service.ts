import { Injectable } from '@angular/core';

interface RouteConfig {
  label: string;
  icon: string;
  link: string;
  permission: string;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardRoutesService {


  private userTypes: any[]; // Mantenha como privado
  private monitorTypes: any[]; // Mantenha como privado
    // Supondo que você tenha uma variável para o papel do usuário logado
  currentUserRole:  'admin' | 'recepcionista' | 'medico' | 'gestor' | 'enfermeiro' | 
  'farmaceutico' | 'contador' | 'estudante' | 'paciente' | 'pacientevip';

  constructor() {
    this.currentUserRole = this.getCurrentUserRole(); // Inicializa
    this.userTypes = this.getUserTypes(this.currentUserRole); // Inicializa aqui
    this.monitorTypes = this.getMonitorTypes(this.currentUserRole); // Inicializa aqui}
  }

  private updateUserTypes(): void {
    this.userTypes = this.getUserTypes(this.currentUserRole);
    this.monitorTypes = this.getMonitorTypes(this.currentUserRole);
  }

  private getCurrentUserRole(): 'admin' | 'recepcionista' | 'medico' | 'gestor' | 'enfermeiro' | 
  'farmaceutico' | 'contador' | 'estudante' | 'paciente' | 'pacientevip' {
    // Implementação que retorna o papel atual corretamente tipado
    return 'admin'; // exemplo estático, ajuste conforme sua lógica
  }




  getRoutesForRole(role: string): RouteConfig[] {
    console.log(this.routes);
    return this.routes[role] || [];
    
  }
    // Propriedades públicas para acesso
    get UserTypes(): any[] {
      return this.userTypes;
    }
  
    get MonitorTypes(): any[] {
      return this.monitorTypes;
    }
  

  private readonly routes: { [role: string]: RouteConfig[] } = {
    admin: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: 'admin', permission: 'access_dashboard' },
      { label: 'Departamentos', icon: 'pi pi-fw pi-sitemap', link: '/dashboard/departamentos', permission: 'departamentos' },
      { label: 'Agendamentos', icon: 'pi pi-fw pi-calendar', link: '/dashboard/admin_manage_appointments', permission: 'consultas' },
      { label: 'Usuários', icon: 'pi pi-fw pi-users', link: '/dashboard/users', permission: 'manage_users' },
      { label: 'Unidades Médicas', icon: 'pi pi-fw pi-hospital', link: '/dashboard/unidades-medicas',  permission: 'unidades_medicas' },
      { label: 'Monitorar Unidades', icon: 'pi pi-fw pi-eye', link: '/dashboard/monitorar-unidades', permission: 'monitorar_unidades' },
      { label: 'Financeiro', icon: 'pi pi-fw pi-wallet', link: '/dashboard/finance', permission: 'finance' },
      { label: 'Segurança', icon: 'pi pi-fw pi-shield', link: '/dashboard/security', permission: 'view_reports' },
      { label: 'Eventos', icon: 'pi pi-fw pi-calendar-plus', link: '/dashboard/events', permission: 'events' },
      { label: 'Relatórios', icon: 'pi pi-fw pi-chart-line', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Suporte', icon: 'pi pi-fw pi-support', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-cog', link: '/dashboard/settings-dashboard', permission: 'settings' },
  ],
  recepcionista: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: 'recepcionista', permission: 'access_dashboard' },
      { label: 'Departamentos', icon: 'pi pi-fw pi-sitemap', link: '/dashboard/departamentos', permission: 'departamentos' },
      { label: 'Agendamentos', icon: 'pi pi-fw pi-calendar', link: '/dashboard/consultas', permission: 'consultas' },
      { label: 'Usuários', icon: 'pi pi-fw pi-users', link: '/dashboard/users', permission: 'manage_users' },
      { label: 'Relatórios', icon: 'pi pi-fw pi-chart-line', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Eventos', icon: 'pi pi-fw pi-calendar-plus', link: '/dashboard/events', permission: 'events' },
      { label: 'Suporte', icon: 'pi pi-fw pi-support', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-cog', link: '/dashboard/settings-dashboard', permission: 'settings' },
  ],
    medico: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: 'medico', permission: 'access_dashboard' },
      { label: 'Departamentos', icon: 'pi pi-fw pi-users', link: '/dashboard/departamentos', permission: 'departamentos' },
      { label: 'Usuarios', icon: 'pi pi-fw pi-users', link: '/dashboard/users', permission: 'manage_users' },
      { label: 'Eventos', icon: 'pi pi-fw pi-users', link: '/dashboard/events', permission: 'events' },
      { label: 'Relatorios', icon: 'pi pi-fw pi-users', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Suporte', icon: 'pi pi-fw pi-users', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-users', link: '/dashboard/settings-dashboard', permission: 'settings' },
      // Outras rotas específicas para médico
    ],
    gestor: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: '/dashboard', permission: 'access_dashboard' },
      { label: 'Departamentos', icon: 'pi pi-fw pi-users', link: '/dashboard/departamentos', permission: 'departamentos' },
      { label: 'Usuarios', icon: 'pi pi-fw pi-users', link: '/dashboard/users', permission: 'manage_users' },
      { label: 'Monitorar Unidades', icon: 'pi pi-fw pi-users', link: '/dashboard/monitorar-unidades', permission: 'monitorar_unidades' },
      { label: 'Financeiro', icon: 'pi pi-fw pi-users', link: '/dashboard/finance', permission: 'finance' },
      { label: 'Eventos', icon: 'pi pi-fw pi-users', link: '/dashboard/events', permission: 'events' },
      { label: 'Relatorios', icon: 'pi pi-fw pi-users', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Suporte', icon: 'pi pi-fw pi-users', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-users', link: '/dashboard/settings-dashboard', permission: 'settings' },
      
    ],
    enfermeiro: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: '/dashboard', permission: 'access_dashboard' },
      { label: 'Monitorar Unidades', icon: 'pi pi-fw pi-users', link: '/dashboard/monitorar-unidades', permission: 'monitorar_unidades' },
      { label: 'Eventos', icon: 'pi pi-fw pi-users', link: '/dashboard/events', permission: 'events' },
      { label: 'Relatorios', icon: 'pi pi-fw pi-users', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Suporte', icon: 'pi pi-fw pi-users', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-users', link: '/dashboard/settings-dashboard', permission: 'pacientes' },
    
    ],
    farmaceutico: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: '/dashboard', permission: 'access_dashboard' },
      { label: 'Monitorar Unidades', icon: 'pi pi-fw pi-users', link: '/dashboard/monitorar-unidades', permission: 'monitorar_unidades' },
      { label: 'Eventos', icon: 'pi pi-fw pi-users', link: '/dashboard/events', permission: 'events' },
      { label: 'Relatorios', icon: 'pi pi-fw pi-users', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Suporte', icon: 'pi pi-fw pi-users', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-users', link: '/dashboard/settings-dashboard', permission: 'settings' },
      
    ],
    pacientevip: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: '/dashboard', permission: 'access_dashboard' },
      { label: 'Eventos', icon: 'pi pi-fw pi-users', link: '/dashboard/events', permission: 'events' },
      { label: 'Relatorios', icon: 'pi pi-fw pi-users', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Suporte', icon: 'pi pi-fw pi-users', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-users', link: '/dashboard/settings-dashboard', permission: 'settings' },
     
    ],
    estudante: [
      { label: 'Dashboard', icon: 'pi pi-fw pi-home', link: '/dashboard', permission: 'access_dashboard' },
      { label: 'Eventos', icon: 'pi pi-fw pi-users', link: '/dashboard/events', permission: 'events' },
      { label: 'Relatorios', icon: 'pi pi-fw pi-users', link: '/dashboard/relatorios', permission: 'view_reports' },
      { label: 'Suporte', icon: 'pi pi-fw pi-users', link: '/dashboard/suporte', permission: 'support' },
      { label: 'Configurações', icon: 'pi pi-fw pi-users', link: '/dashboard/settings-dashboard', permission: 'settings' },
      
    ],
    // Adicione as configurações de rotas para outros papéis aqui
    
  };

  
    private getUserTypes(role: 'admin' | 'recepcionista' | 'medico' | 'gestor' | 'enfermeiro' | 'farmaceutico' | 'contador' | 'estudante' | 'paciente' | 'pacientevip') {
      // Define um objeto que relaciona papéis com suas permissões
      const roleAccess: { [key in typeof role]: boolean } = {
        admin: true,
        recepcionista: true,
        medico: true,
        gestor: true,
        enfermeiro: true,
        farmaceutico: true,
        contador: false,
        estudante: false,
        paciente: false,
        pacientevip: false,
      };
    
      // Lista de todos os tipos de usuários
      const commonUserTypes = [
        { link: '/dashboard/pacientes', label: 'Pacientes', icon: 'pi pi-fw pi-user' },
        { link: '/dashboard/pacientevip', label: 'Pacientes VIP', icon: 'pi pi-fw pi-star' },
        { link: '/dashboard/gestor', label: 'Gestor', icon: 'pi pi-fw pi-briefcase' },
        { link: '/dashboard/medicos', label: 'Médicos', icon: 'pi pi-fw pi-user-md' },
        { link: '/dashboard/enfermeiro', label: 'Enfermeiros', icon: 'pi pi-fw pi-user' },
        { link: '/dashboard/farmaceutico', label: 'Farmacêuticos', icon: 'pi pi-fw pi-user' },
        { link: '/dashboard/recepcionista', label: 'Recepcionistas', icon: 'pi pi-fw pi-user' },
        { link: '/dashboard/contador', label: 'Contadores', icon: 'pi pi-fw pi-user' },
        { link: '/dashboard/estudante', label: 'Estudante', icon: 'pi pi-fw pi-user' },
      ];
    
      // Filtra os tipos de usuários com base no papel
      return roleAccess[role]
        ? commonUserTypes.map(userType => ({
            ...userType,
          //  link: `/${role}${userType.link}` // Adiciona o papel do usuário ao link
          }))
        : [];
    }
    
private getMonitorTypes(role: string) {
  const commonMonitorTypes = [
    { link: '/dashboard/urgency', label: 'Urgências', icon: 'pi pi-fw pi-alert' },
    { link: '/dashboard/historico-pagamentos', label: 'Histórico Pagamentos', icon: 'pi pi-fw pi-clock' },
    { link: '/dashboard/banco-sangue', label: 'Banco Sangue', icon: 'pi pi-fw pi-heart' },
    { link: '/dashboard/doadores', label: 'Doadores', icon: 'pi pi-fw pi-users' },
    { link: '/dashboard/medicamentos', label: 'Medicamentos', icon: 'pi pi-fw pi-cog' },
    { link: '/dashboard/informar-nascimento', label: 'Informar Nascimento', icon: 'pi pi-fw pi-plus' },
    { link: '/dashboard/informar-obito', label: 'Informar Óbito', icon: 'pi pi-fw pi-times' },
  ];

  return commonMonitorTypes.map(monitorType => ({
    ...monitorType,
    //link: `/${role}${monitorType.link}` // Adiciona o papel do usuário ao link
  }));
}


}
