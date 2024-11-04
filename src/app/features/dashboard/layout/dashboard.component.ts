import { Component, OnInit, PLATFORM_ID, Inject, HostListener, ViewChild} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule} from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Sidebar, SidebarModule } from 'primeng/sidebar';
import { ImportsModule } from '../../../imports';
import { SidebarComponent } from "../components/sidebar/sidebar.component";
import { TopbarComponent } from './topbar-dashboard/topbar.component';
import { AuthService } from '../../../core/auth/auth.service';
import { NavigationService } from '../../../shared/layout/navigation/navigation.service';
import { DashboardRoutesService } from '../../../core/services/dashboard/dashboard-routes.service';

interface RouteConfig {
    label: string;
    icon: string;
    link: string;
    permission: string;
  }

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [ImportsModule, CommonModule, RouterModule,
    SidebarModule, FormsModule, SidebarComponent, TopbarComponent],
  providers: [],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit{

    role: string | undefined;
    sidebarDesktopVisible: boolean = true;
    routes: RouteConfig[] = []; // Definindo como RouteConfig[]
    userTypes: any[] = []; // Inicializa como array vazio
    monitorTypes: any[] = []; // Inicializa como array vazio
  
    constructor(private readonly router: Router, @Inject(PLATFORM_ID) private readonly platformId: Object, 
    private readonly authService: AuthService,private readonly navigationService: NavigationService, private readonly dashboardRoutesService: DashboardRoutesService) {
     
    }
    toggleSidebar(): void {
      this.sidebarDesktopVisible = !this.sidebarDesktopVisible;
    }
  
  
    @HostListener('window:scroll', [])
    onWindowScroll() {
      const navbar = document.querySelector('.navbar');
      if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
      }
    }
  
    getRouteLink(permission: string): string {
      const route = this.routes.find(r => r.permission === permission);
      return route ? route.link : '';
  }
  
  
    // Método para navegar para o link do dashboard
  navigate(link: string): void {
    this.router.navigate([link], { relativeTo: this.router.routerState.root });
  }
  
  // Exemplo de uso da função de navegação
  redirectToDashboard(): void {
    const dashboardLink = this.getDashboardLink();
    this.navigate(dashboardLink);
  }
  
    ngOnInit(): void {
      this.userTypes = this.dashboardRoutesService.UserTypes;
      this.monitorTypes = this.dashboardRoutesService.MonitorTypes;
      
      this.role = this.authService.getUserRole() ?? undefined;
      if (this.role) {
        // Carrega as rotas específicas para o papel do usuário
        this.routes = this.dashboardRoutesService.getRoutesForRole(this.role);
        // Adiciona a rota do dashboard específico do papel no início do array
        /*this.routes.unshift({
          label: 'Dashboard',
          icon: 'pi pi-home',
          link: this.getDashboardLink(),
          permission: `${this.role}/dashboard`
        });*/
      }
  
      console.log(this.routes);
    }
  
    getDashboardLink(): string {
      const dashboardRoutes = {
        admin: '/dashboard',
        recepcionista: 'recepcionista/dashboard',
        medico: 'medico/dashboard',
        gestor: 'gestor/dashboard',
        enfermeiro: 'enfermeiro/dashboard',
        farmaceutico: 'farmaceutico/dashboard',
        estudante: 'estudante/dashboard'
      };
    
      // Verifica se this.role é uma chave válida de dashboardRoutes
      if (this.role && (this.role in dashboardRoutes)) {
        return dashboardRoutes[this.role as keyof typeof dashboardRoutes];
      }
    
      return '/dashboard';
    }
  
    
    getLinkFor(permission: string): string {
      const route = this.routes.find((r: RouteConfig) => r.permission === permission);
      return route ? route.link : ''; // Retorna a rota padrão se não encontrar
    }
    
  
    hasPermission(permission: string): boolean {
      // Defina as permissões para cada papel
      type Role = 'admin' | 'recepcionista' | 'paciente' | 
      'medico' | 'gestor' | 'enfermeiro' | 'farmaceutico' | 'pacientevip' | 'estudante';
    
      const rolePermissions: Record<Role, string[]> = {
        admin: ['access_dashboard','settings', 'consultas','finance','events','view_reports','manage_users','departamentos',
          'support','monitorar_unidades','unidades_medicas'],
        
        recepcionista: ['access_dashboard', 'manage_users', 'consultas', 'events', 'view_reports', 'support', 
        'departamentos', 'settings'],
  
        gestor: ['access_dashboard','perfil','manage_users','monitorar_unidades','unidades_medicas',
          'consultas', 'finance', 'events', 'view_reports', 'suport', 'settings'],
        
        paciente: ['perfil', 'consultas', 'events', 'view_reports'],
        
        pacientevip: ['access_dashboard','perfil', 'events', 'view_reports', 'suport'],
        
        medico: ['access_dashboard','perfil','departamentos','consultas','manage_users', 'events', 'view_reports', 'support'],
        
        enfermeiro: ['access_dashboard','perfil', 'consultas', 'events', 'view_reports', 'support'],
  
        farmaceutico: ['access_dashboard','perfil', 'consultas', 'events', 'view_reports', 'monitorar_unidades', 'support'],
  
        estudante: ['access_dashboard','perfil', 'consultas', 'events', 'view_reports', 'support'],
      };
  
      
      
      // Obtenha o papel do usuário dinamicamente
      const userRole = this.authService.getUserRole(); // Suponha que getUserRole() retorne o papel do usuário atual como string
    
      // Verifique se o userRole é um dos papéis válidos (admin, recepcionista, paciente)
      if (userRole && (userRole === 'admin' || userRole === 'recepcionista' || userRole === 'paciente')) {
        // Acesse as permissões do papel do usuário de forma segura
        const permissions = rolePermissions[userRole as Role];
        // Verifique se a permissão está presente no array de permissões
        return permissions.includes(permission);
      }
    
      // Se o papel do usuário não for válido ou não estiver definido, retorne false
      return false;
    }
  
    isUsersPanelCollapsed = true;
    isMonitorPanelCollapsed = true;
  
    togglePanel(panel: string) {
      if (panel === 'users') {
        this.isUsersPanelCollapsed = !this.isUsersPanelCollapsed;
      } else if (panel === 'monitor') {
        this.isMonitorPanelCollapsed = !this.isMonitorPanelCollapsed;
      }
    }
  
    getUsersHeader() {
      return `<a [routerLink]="'/dashboard/users'" class="header-link">Usuários</a>`;
  }
  
  getMonitorHeader() {
      return `<a [routerLink]="'/dashboard/monitorar-unidades'" class="header-link">Monitorar Unidades</a>`;
  }

}
