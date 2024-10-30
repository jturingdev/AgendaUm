import { Component } from '@angular/core';
import { ToolbarBComponent } from "../../../components/toolbar/basic/toolbar-b.component";
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-contador',
  standalone: true,
  imports: [ToolbarBComponent, MaintenanceComponent],
  templateUrl: './contador.component.html',
  styleUrl: './contador.component.scss'
})
export class ContadorComponent {

}
