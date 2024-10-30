import { Component } from '@angular/core';
import { MaintenanceComponent } from "../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [MaintenanceComponent],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss'
})
export class EventsComponent {

}
