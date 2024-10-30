import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { ImportsModule } from '../../imports';
import { Step1Component } from "./register-form/steps/step1/step1.component";
import { Step2Component } from "./register-form/steps/step2/step2.component";
import { Step3Component } from "./register-form/steps/step3/step3.component";
import { RegisterFormComponent } from "./register-form/register-form.component";


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule,
    ImportsModule,
    FormsModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule, RegisterFormComponent],
    providers: [],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {
  registerForm: FormGroup;
  userTypes = ['admin', 'medico', 'paciente'];

  userRoles = [
    { label: 'Admin', value: 'admin' },
    { label: 'Recepcionista', value: 'recepcionista' },
    { label: 'Médico', value: 'medico' },
    { label: 'Paciente', value: 'paciente' },
    // Outros papéis aqui...
  ];
  selectedRole: string = '';

  constructor(private fb: FormBuilder) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      // Adicione outros campos comuns
    });
  }
  ngOnInit(): void {
  
  }


  onRoleChange(event: any) {
    // Atualize os campos baseados no papel selecionado
    if (event.value === 'medico') {
      this.registerForm.addControl('crm', new FormControl('', Validators.required));
    } else {
      this.registerForm.removeControl('crm');
    }
    // Repita para outros papéis
  }

  currentStep = 1;
  formData = {};

  showStepComponent = false;

  startRegistration() {
    this.showStepComponent = true;
  }

  goToStep(step: number) {
    this.currentStep = step;
  }

  submit() {
    // Lógica para submeter os dados do cadastro
  }


  onSubmit() {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
      console.log('Formulário enviado');
      // Lógica de envio aqui
    }
  }

  onReset() {
    // Lógica para resetar o formulário
    console.log('Formulário resetado');
  }
}
