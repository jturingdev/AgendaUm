import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { NavigationService } from '../navigation/navigation.service';
import { AuthService } from '../../../core/auth/auth.service';



@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  providers: [NavigationService],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnInit{

 
  constructor(private readonly authService: AuthService, private readonly router: Router, private readonly navigationService:  NavigationService) {
  }

  hideNav: boolean = false;
  showNavbar: boolean = true;

  goToDashboard(){
    this.navigationService.goToDashboard();
  }


  ngOnInit() {
    this.router.events.subscribe(() => {
      // Verifique a rota atual e atualize a variável showNavbar
      const currentRoute = this.router.url;
      // Liste as rotas em que você deseja exibir o navbar
      const allowedRoutes = ['/','','*','**','/home','/login','/agendamento','/register','/settings', '/profile', '/about', '/services', '/prices', '/contact'];

      // Se a rota atual estiver entre as rotas permitidas, exiba o navbar
      this.showNavbar = allowedRoutes.includes(currentRoute);
    });
  }

  onLogout(): void {
    this.authService.logout(); // Chama o método logout do AuthService
    // Aqui você pode adicionar lógica adicional após o logout, como redirecionar para a página de login
  }


}
