import { Component } from '@angular/core';
import { ToolbarBComponent } from "../../../components/toolbar/basic/toolbar-b.component";
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-banco-sangue',
  standalone: true,
  imports: [ToolbarBComponent, MaintenanceComponent],
  templateUrl: './banco-sangue.component.html',
  styleUrl: './banco-sangue.component.scss'
})
export class BancoSangueComponent {

}
