import { Component } from '@angular/core';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {

    // Funções para lidar com submissões dos formulários, mudanças, etc.
    updateProfile() {
      console.log('Perfil atualizado');
    }
  
    updateNotifications() {
      console.log('Notificações atualizadas');
    }
  
    updateSecurity() {
      console.log('Segurança atualizada');
    }
  
    updatePreferences() {
      console.log('Preferências atualizadas');
    }

}
