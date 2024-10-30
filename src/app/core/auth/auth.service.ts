import { Inject, PLATFORM_ID, Injectable } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { JwtHelperService } from '@auth0/angular-jwt';
import { Router } from '@angular/router';



@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private userRole: string | null = null;
  role: string | undefined;
  userType: string = '';
username: string = '';
password: string = '';
rememberMe: boolean = false;
visible:boolean = false;


  constructor(@Inject(PLATFORM_ID) private readonly platformId: object,
  private readonly router: Router, private readonly jwtHelper: JwtHelperService) {}

  private readonly user = {
    role: ['admin','gestor','recepcionista','medico','enfermeiro','farmaceutico','paciente','pacientevip','estudante']
    // Papel do usuário logado (admin, recepcionista, médico, etc.)
      // if (this.user.roles.includes('admin')) {
      // Lógica para o papel de admin
      //}
  };

login(username: string, password: string): Promise<string | null> {
  // Aqui você pode adicionar a lógica de autenticação real
  return new Promise((resolve, reject) => {
  if (username === 'adminUser' && password === 'admin123') {
    this.userRole = 'admin';
    localStorage.setItem('token', 'fake-jwt-token'); // Adicione este token simulado
  } else if (username === 'gestorUser' && password === 'gestor123') {
    this.userRole = 'gestor';
    localStorage.setItem('token', 'fake-jwt-token'); // Adicione este token simulado
  }  else {
    this.showDialog();
    this.userRole = ''; // Atribui uma string vazia em vez de null
  }
  if (this.userRole) {
    localStorage.setItem('token', 'fake-jwt-token'); // Simula o token de autenticação
    localStorage.setItem('userRole', this.userRole); // Armazena o papel do usuário
    this.router.navigate(['/dashboard']); // Redireciona para o dashboard
  } else {
    this.showDialog() // Exibe o modal de erro
  }

  return this.userRole;
});
}


onSubmit() {
  // Implementar lógica de login aqui
  console.log('Tipo de Usuário:', this.userType);
  console.log('Usuário:', this.username);
  console.log('Senha:', this.password);
  console.log('Lembrar-me:', this.rememberMe);
 

  // Chamando o método de login e tratando o resultado de forma assíncrona
  this.login(this.username, this.password).then((userRole: string | null) => {
      console.log('Enviando formulário de login com', this.username);

      if (userRole) {
          console.log('Usuário autenticado com papel:', userRole);
          // Redireciona para o dashboard baseado no papel do usuário
          this.router.navigate(['/dashboard']).then((success) => {
              console.log('Navegação bem-sucedida: ', success);
          }).catch((error: any) => {
              console.error('Erro na navegação: ', error);
          });
      } else {
          console.error('Credenciais inválidas');
          this.showDialog();
      }
  }).catch((error: any) => {
      console.error('Erro ao tentar autenticar: ', error);
      this.showDialog();
  });
}

showDialog() {
  this.visible = true;
}

private authenticate(username: string, password: string): string | null {
  // Lógica para autenticar o usuário (substituir por chamada de API)
  // Exemplo simplificado
  if (username === 'admin' && password === 'admin') {
    return 'admin'; // Exemplo de retorno do papel
  }
  return null; // Login falhou
}



    // Método para logout
    public logout() {
      this.userRole = null;
      localStorage.removeItem('user'); // Remove o usuário logado
      localStorage.removeItem('userRole'); // Remove o papel do usuário
      this.router.navigate(['/login']); // Redireciona para a página de login
    }

  hasRole(role: string): boolean {
    return this.getUserRole() === role;
  }

  // Verificar se o usuário está logado
  isLoggedIn(): boolean {
    // Verifica se está sendo executado no navegador
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      // Verifica se o token existe e se não está expirado
      return token ? !this.jwtHelper.isTokenExpired(token) : false;
    }
    // Retorna false caso não esteja no navegador
    return false;
  }

  getUserRole(): string | null {
    if (isPlatformBrowser(this.platformId)) {
      return localStorage.getItem('userRole') ?? null;
    }
    return this.role ?? 'default';
  }
  
  getRole(): string {
    if (isPlatformBrowser(this.platformId)) {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          const decodedToken = this.jwtHelper.decodeToken(token);
          return decodedToken?.role || '';
        } catch (error) {
          console.error('Erro ao decodificar o token:', error);
          return '';
        }
      }
    }
    return '';
  }
  isUserRole(role: string): boolean {
    return this.getUserRole() === role;
  }

  
  
}
