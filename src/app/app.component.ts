import { Component, OnInit} from '@angular/core';
import { NavigationEnd, Router, RouterModule,} from '@angular/router';
import { CommonModule} from '@angular/common';
import { ImportsModule } from './imports';
import { PrimeNGConfig } from 'primeng/api';
import { DashboardComponent } from './features/dashboard/layout/dashboard.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { HeaderComponent } from './shared/layout/header/header.component';
import { HomeComponent } from './shared/pages/home/home.component';
import { AuthService } from './core/auth/auth.service';
import { AppConfig } from './core/services/app.layout.service';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FooterComponent, HeaderComponent, HomeComponent,
    RouterModule, DashboardComponent, ImportsModule, CommonModule
  ],
    providers: [Router],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})

export class AppComponent implements OnInit{
  title = 'AgendaUm';

  showFooter: boolean = false;

  ngOnInit(): void {
    this.primengConfig.ripple = true;       //enables core ripple functionality

    //optional configuration with the default configuration
    const config: AppConfig = {
        ripple: false,                      //toggles ripple on and off
        inputStyle: 'outlined',             //default style for input elements
        menuMode: 'static',                 //layout mode of the menu, valid values are "static" and "overlay"
        colorScheme: 'light',               //color scheme of the template, valid values are "light" and "dark"
        theme: 'lara-light-indigo',         //default component theme for PrimeNG
        scale: 14                           //size of the body font size to scale the whole application
    };

    this.primengConfig.ripple = config.ripple;
}

  constructor(private authService: AuthService, private primengConfig: PrimeNGConfig, private router: Router) {
    this.router.events.subscribe((event) => {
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
    });
  }

  /*
  ngOnInit() {
    const userRole = this.authService.getUserRole();
    if (userRole) {
      if (userRole === 'admin') {
        this.router.navigate(['/admin']);
      } else if (userRole === 'medico') {
        this.router.navigate(['/medicos']);
      } else if (userRole === 'paciente') {
        this.router.navigate(['/pacientes']);
      } else if (userRole === 'pacientevip') {
        this.router.navigate(['/pacientevip']);
      } else if (userRole === 'recepcionista') {
        this.router.navigate(['/recepcionista']);
      } else if (userRole === 'enfermeiro') {
        this.router.navigate(['/enfermeiro']);
      } else if (userRole === 'farmaceutico') {
        this.router.navigate(['/farmaceutico']);
      } else if (userRole === 'gestor') {
        this.router.navigate(['/gestor']);
      } else if (userRole === 'estudante') {
        this.router.navigate(['/estudante']);
      }
      // Adicione outras verificações de papel conforme necessário
    }

  }*/
}
