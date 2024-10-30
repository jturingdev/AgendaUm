import { Component, HostListener, OnInit } from '@angular/core';
import { ImportsModule } from '../../../imports';
import { MenuItem } from 'primeng/api';
import { AppointmentsComponent } from './appointments/appointments.component';
import { MessagesComponent } from './messages/messages.component';
import { InformationComponent } from './information/information.component';
import { TopbarProfileComponent } from "../../components/topbar-profile/topbar-profile.component";

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [ImportsModule, TopbarProfileComponent],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit{
  currentComponent: any; // Para armazenar o componente atual a ser exibido
  sidebarVisible: boolean = true;
    
  ngOnInit(): void {
    
  }
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      // Lógica para lidar com o upload e visualização da imagem
      console.log('Imagem selecionada:', file);
    }
  }


  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible; // Alterna o estado da sidebar
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
  }

   

  tieredItems: MenuItem[] = [];

  
  // Método para exibir o componente correspondente

}
