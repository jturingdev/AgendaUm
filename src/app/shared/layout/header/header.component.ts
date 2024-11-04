import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NavigationService } from '../navigation/navigation.service';
import { AuthService } from '../../../core/auth/auth.service';
import { ImportsModule } from '../../../imports';
import { SidebarHeaderComponent } from "../sidebar/sidebar-header.component";
import { MenuItem } from 'primeng/api';
import { Sidebar, SidebarModule } from 'primeng/sidebar';



@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, ImportsModule, SidebarModule],
  providers: [NavigationService],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit{
  items: MenuItem[] | undefined;
 
  constructor(private readonly authService: AuthService, private readonly router: Router, private readonly navigationService:  NavigationService) {
  }

  hideNav: boolean = false;
  showNavbar: boolean = true;

  goToDashboard(){
    this.navigationService.goToDashboard();
  }

  @ViewChild('sidebarRef') sidebarRef!: Sidebar;

  closeCallback(e: Event): void {
      this.sidebarRef.close(e);
  }
  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }

  sidebarVisible: boolean = false;

 


  ngOnInit() {
    this.router.events.subscribe(() => {
      // Verifique a rota atual e atualize a variável showNavbar
      const currentRoute = this.router.url;
      // Liste as rotas em que você deseja exibir o navbar
      const allowedRoutes = ['/','','*','**','/home','/login','/agendamento','/register','/settings', '/about', '/services', '/prices', '/contact'];

      // Se a rota atual estiver entre as rotas permitidas, exiba o navbar
      this.showNavbar = allowedRoutes.includes(currentRoute);
    });


      // Declaração das rotas para os links de navegação
      this.items = [
        { label: 'Home', routerLink: '/', class: 'nav-link', role: 'button' },
        { label: 'Serviços', routerLink: '/services', class: 'nav-link', role: 'button' },
        { label: 'Agendamentos', routerLink: '/agendamento', class: 'nav-link', role: 'button' },
        { label: 'Dashboard', onClick: this.goToDashboard.bind(this), class: 'nav-link', role: 'button' },
        { label: 'Preço', routerLink: '/prices', class: 'nav-link', role: 'button' },
        { label: 'Contato', routerLink: '/contact', class: 'nav-link', role: 'button' },
        { label: 'Sobre', routerLink: '/about', class: 'nav-link', role: 'button' }
    ];
  }

  onLogout(): void {
    this.authService.logout(); // Chama o método logout do AuthService
    // Aqui você pode adicionar lógica adicional após o logout, como redirecionar para a página de login
  }


}
