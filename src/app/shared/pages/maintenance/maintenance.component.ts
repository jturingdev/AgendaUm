import { Component } from '@angular/core';
import { ImportsModule } from '../../../imports';

@Component({
  selector: 'app-maintenance',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './maintenance.component.html',
  styleUrl: './maintenance.component.scss'
})
export class MaintenanceComponent {
  header: string = 'Manutenção em Andamento';

}
