import { Component } from '@angular/core';
import { ImportsModule } from '../../../../imports';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-information',
  standalone: true,
  imports: [ImportsModule, FormsModule],
  templateUrl: './information.component.html',
  styleUrl: './information.component.scss'
})
export class InformationComponent {
 // Função para lidar com o upload de imagem
 userData = {
  name: '',
  email: '',
  role: '',
  birthdate: null,
  phone: '',
  address: ''
};

onSubmit() {
  // Função para manipular o envio do formulário, se necessário
  console.log('Dados enviados:', this.userData);
}
}
