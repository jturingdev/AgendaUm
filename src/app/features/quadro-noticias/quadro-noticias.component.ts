import { Component } from '@angular/core';
import { MaintenanceComponent } from "../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-quadro-noticias',
  standalone: true,
  imports: [MaintenanceComponent],
  templateUrl: './quadro-noticias.component.html',
  styleUrl: './quadro-noticias.component.scss'
})
export class QuadroNoticiasComponent {

}
