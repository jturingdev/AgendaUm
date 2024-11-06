import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  showFooter: boolean = false;
constructor(private router: Router){    this.router.events.subscribe((event) => {
  if (event instanceof NavigationEnd) {
    // Esconde o rodapé se a URL incluir qualquer uma dessas rotas
    this.showFooter = !(
      this.router.url.includes('/dashboard') ||
      this.router.url.includes('/error') ||
      this.router.url.includes('/unauthorized') ||
      this.router.url.includes('/register') ||
      this.router.url.includes('/login') ||
      this.router.url.includes('/profile') ||
      this.router.url.includes('/agendamento') ||
      this.router.url.includes('/profile/information') ||
      this.router.url.includes('/profile/appointments') ||
      this.router.url.includes('/dashboard/agendamento') ||
      this.router.url.includes('/dashboard/security') ||
      this.router.url.includes('/dashboard/users')
    );
  }
});}
}
