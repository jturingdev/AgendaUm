import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { JwtModule } from '@auth0/angular-jwt';

export function tokenGetter() {
  return typeof localStorage !== 'undefined' ? localStorage.getItem('token') : null;
}

@NgModule({
  imports: [ CommonModule,
    JwtModule.forRoot({
      config: {
        tokenGetter: () => {
          return localStorage.getItem('token');
        },
        allowedDomains: [''], // Substitua pelo domínio da sua API
        disallowedRoutes: [''], // Rotas que não devem ter o token incluído
      },
    }),
  ],
  providers: [],
  exports: [JwtModule], // Exporte o JwtModule para que ele possa ser usado em outros módulos
})
export class JwtConfigModule {}
