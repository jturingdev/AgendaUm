import { Component, ViewChild } from '@angular/core';
import { SearchComponent } from '../../components/search/search.component';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../shared/layout/navigation/navigation.service';
import { AuthService } from '../../../../core/auth/auth.service';
import { ImportsModule } from '../../../../imports';
import { Sidebar } from 'primeng/sidebar';


@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [SearchComponent, ImportsModule],
  providers: [NavigationService],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent extends NavigationService{
    sidebarMobileVisible: boolean = false;
    menuButton: any;
    menu: any;
    topbarMenuButton: any;
  
  constructor(private authService: AuthService, router: Router) {
    super(router); // Passa o router para o construtor da NavigationService
  }

  onLogout(): void {
    this.authService.logout(); // Chama o método logout do AuthService
    // Aqui você pode adicionar lógica adicional após o logout, como redirecionar para a página de login
  }

  toggleSidebar(): void {
    this.sidebarMobileVisible = !this.sidebarMobileVisible; // Alterna o estado da sidebar
  }

  @ViewChild('sidebarRef') sidebarRef!: Sidebar;

  closeCallback(e: Event): void {
      this.sidebarRef.close(e);
  }

}
