import { Component } from '@angular/core';
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-medicamentos',
  standalone: true,
  imports: [MaintenanceComponent],
  templateUrl: './medicamentos.component.html',
  styleUrl: './medicamentos.component.scss'
})
export class MedicamentosComponent {

}
