import { Component } from '@angular/core';
import { ToolbarBComponent } from "../../../components/toolbar/basic/toolbar-b.component";
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-doadores',
  standalone: true,
  imports: [ToolbarBComponent, MaintenanceComponent],
  templateUrl: './doadores.component.html',
  styleUrl: './doadores.component.scss'
})
export class DoadoresComponent {

}
