import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {


  onSubmit(form: any) {
    console.log('Form Submitted!', form.value);
    // Aqui você pode implementar a lógica para enviar os dados do formulário a um servidor
    form.reset(); // Reseta o formulário após o envio
  }
}
