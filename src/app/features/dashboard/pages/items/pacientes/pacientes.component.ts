import { Component } from '@angular/core';
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-pacientes',
  standalone: true,
  imports: [MaintenanceComponent],
  templateUrl: './pacientes.component.html',
  styleUrl: './pacientes.component.scss'
})
export class PacientesComponent {

}
