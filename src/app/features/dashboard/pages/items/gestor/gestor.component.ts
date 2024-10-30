import { Component } from '@angular/core';
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-gestor',
  standalone: true,
  imports: [MaintenanceComponent],
  templateUrl: './gestor.component.html',
  styleUrl: './gestor.component.scss'
})
export class GestorComponent {

}
