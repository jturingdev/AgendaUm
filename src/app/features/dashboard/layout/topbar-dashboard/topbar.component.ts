import { Component } from '@angular/core';
import { SearchComponent } from '../../components/search/search.component';
import { Router } from '@angular/router';
import { NavigationService } from '../../../../shared/layout/navigation/navigation.service';
import { AuthService } from '../../../../core/auth/auth.service';



@Component({
  selector: 'app-topbar',
  standalone: true,
  imports: [SearchComponent],
  providers: [NavigationService],
  templateUrl: './topbar.component.html',
  styleUrl: './topbar.component.scss'
})
export class TopbarComponent extends NavigationService{
  sidebarVisible: boolean = true;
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
    this.sidebarVisible = !this.sidebarVisible; // Alterna o estado da sidebar
  }
}
