import { Component } from '@angular/core';
import { ImportsModule } from '../../../../imports';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent {

  sidebarVisible: boolean = true;
    el: any;

  toggleSidebar(): void {
    this.sidebarVisible = !this.sidebarVisible; // Alterna o estado da sidebar
  }

  userTypes = [
    { link: '/admin/pacientes', label: 'Pacientes', icon: 'pi pi-fw pi-user' },
    { link: '/admin/pacientevip', label: 'Pacientes VIP', icon: 'pi pi-fw pi-star' },
    { link: '/admin/gestor', label: 'Gestor', icon: 'pi pi-fw pi-briefcase' },
    { link: '/admin/medicos', label: 'Médicos', icon: 'pi pi-fw pi-user-md' },
    { link: '/admin/enfermeiro', label: 'Enfermeiros', icon: 'pi pi-fw pi-user' },
    { link: '/admin/farmaceutico', label: 'Farmacêuticos', icon: 'pi pi-fw pi-user' },
    { link: '/admin/recepcionista', label: 'Recepcionistas', icon: 'pi pi-fw pi-user' },
    { link: '/admin/contador', label: 'Contadores', icon: 'pi pi-fw pi-user' },
    { link: '/admin/estudante', label: 'Estudante', icon: 'pi pi-fw pi-user' },
  ];

  monitorTypes = [
    { link: '/admin/historico-pagamentos', label: 'Histórico Pagamentos', icon: 'pi pi-fw pi-clock' },
    { link: '/admin/banco-sangue', label: 'Banco Sangue', icon: 'pi pi-fw pi-heart' },
    { link: '/admin/doadores', label: 'Doadores', icon: 'pi pi-fw pi-users' },
    { link: '/admin/medicamentos', label: 'Medicamentos', icon: 'pi pi-fw pi-cog' },
    { link: '/admin/nascimento', label: 'Informar Nascimento', icon: 'pi pi-fw pi-plus' },
    { link: '/admin/obito', label: 'Informar Óbito', icon: 'pi pi-fw pi-times' },
  ];

}
