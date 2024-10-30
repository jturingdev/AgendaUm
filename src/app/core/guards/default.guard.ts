import { CanActivateFn } from '@angular/router';
import { inject } from '@angular/core';

import { Router } from '@angular/router';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../auth/auth.service';

export const defaultGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  // Injeta as dependências necessárias (AuthService e Router)
  const authService = inject(AuthService);
  const router = inject(Router);
  
  // Recupera o role esperado da rota (passado como "data: { expectedRole: 'admin' }")
  const expectedRole = route.data['expectedRole'];

  // Verifica se o usuário tem o role esperado
  if (authService.getUserRole() === expectedRole) {
    return true; // Permite o acesso à rota
  } else {
    // Se não for, redireciona para a página de acesso negado
    router.navigate(['/unauthorized'], { replaceUrl: true });
    return false; // Bloqueia o acesso à rota
  }
};
