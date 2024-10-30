import { Component } from '@angular/core';
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-medicos',
  standalone: true,
  imports: [MaintenanceComponent],
  templateUrl: './medicos.component.html',
  styleUrl: './medicos.component.scss'
})
export class MedicosComponent {

}
