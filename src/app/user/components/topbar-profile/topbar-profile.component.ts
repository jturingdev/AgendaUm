import { Component, ViewChild } from '@angular/core';

import { AuthService } from '../../../core/auth/auth.service';
import { SearchComponent } from '../../../features/dashboard/components/search/search.component';
import { NavigationService } from '../../../shared/layout/navigation/navigation.service';
import { Router } from '@angular/router';
import { ImportsModule } from '../../../imports';
import { Sidebar } from 'primeng/sidebar';

@Component({
  selector: 'app-topbar-profile',
  standalone: true,
  imports: [SearchComponent, ImportsModule],
  providers: [NavigationService],
  templateUrl: './topbar-profile.component.html',
  styleUrl: './topbar-profile.component.scss'
})
export class TopbarProfileComponent extends NavigationService{
  sidebarVisible: boolean = false;
    menuButton: any;
    menu: any;
    topbarMenuButton: any;
  
  constructor(private authService: AuthService, router: Router) {
    super(router); // Passa o router para o construtor da NavigationService
  }

  @ViewChild('sidebarRef') sidebarRef!: Sidebar;

  closeCallback(e: Event): void {
      this.sidebarRef.close(e);
  }
  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible;
  }


  onLogout(): void {
    this.authService.logout(); // Chama o método logout do AuthService
    // Aqui você pode adicionar lógica adicional após o logout, como redirecionar para a página de login
  }

}
