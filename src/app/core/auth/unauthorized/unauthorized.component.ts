import { Component } from '@angular/core';

import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ImportsModule } from '../../../imports';
import { AuthService } from '../auth.service';


@Component({
  selector: 'app-unauthorized',
  standalone: true,
  imports: [ImportsModule, RouterModule, CommonModule],
  templateUrl: './unauthorized.component.html',
  styleUrl: './unauthorized.component.scss',
    template: `<h1>Acesso Negado</h1><p>Você não tem permissão para acessar esta página.</p>`
})
export class UnauthorizedComponent {
  constructor(private authService: AuthService, private router: Router){
    
  }

  goToLogin() {
    this.router.navigateByUrl('/login', {replaceUrl: true}).then(success => {
      if (!success) {
        console.error('Navigation to login failed!');
        // Adicione lógica adicional aqui para tratar o erro se necessário
        this.router.navigate(['/'], {replaceUrl: true});
      }
    });
  }
  
}
