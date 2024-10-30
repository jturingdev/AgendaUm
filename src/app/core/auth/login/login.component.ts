import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormBuilder, FormGroup, FormsModule, NgModel, ReactiveFormsModule } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { ButtonModule } from 'primeng/button';
import { HttpClient } from '@angular/common/http';
import { AuthService } from '../auth.service';
import { ImportsModule } from '../../../imports';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, MatButtonModule, FormsModule, ReactiveFormsModule, ImportsModule, FormsModule, DialogModule, ButtonModule],
    providers: [AuthService, Router, HttpClient],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class LoginComponent implements OnInit{

constructor(private authService: AuthService, private router: Router, private fb: FormBuilder) {}

userType: string = '';
username: string = '';
login = '';
password: string = '';
rememberMe: boolean = false;
visible:boolean = false;
form!: FormGroup;

onSubmit() {
  if (this.form.valid) {
    const { userType, username, password, rememberMe } = this.form.value;

    console.log('Tipo de Usuário:', userType);
    console.log('Usuário:', username);
    console.log('Senha:', password);
    console.log('Lembrar-me:', rememberMe);

    this.authService
      .login(username, password)
      .then((userRole: string | null) => {
        if (userRole) {
          this.router.navigate(['/dashboard']);
        } else {
          this.showDialog();
        }
      })
      .catch((error: any) => {
        console.error('Erro ao tentar autenticar: ', error);
        this.showDialog();
      });
  } else {
    console.error('Formulário inválido.');
  }
}

ngOnInit(): void {
  this.form = this.fb.group({
    username: [''],
    password: [''],
    rememberMe: [false],
    login : [''],
    userType: [''],
  })
}


userTypes = [
  { label: 'Paciente', value: 'paciente' },
  { label: 'Gestor', value: 'gestor' },
  { label: 'Médico', value: 'medico' },
  { label: 'Enfermeiro', value: 'enfermeiro' },
  { label: 'Farmacêutico', value: 'farmaceutico' },
  { label: 'Paciente VIP', value: 'pacientevip' },
  { label: 'Recepcionista', value: 'recepcionista' },
  { label: 'Admin', value: 'admin' },
  { label: 'Estudante', value: 'estudante' }
];

  // Método para exibir o modal
  showDialog() {
    this.visible = true;
}

  // Método para fechar o modal
  onClose(): void {
    this.visible = false; // Torna o modal invisível
  }

  onForgotPassword() {
    // Implementar lógica para recuperação de senha
    console.log('Recuperar senha');
  }
 

  onLoginWithGoogle() {
    // Implementar lógica para login com Google
    console.log('Login com Google');
  }
  
}
