import { Component, OnInit } from '@angular/core';
import { ToolbarBComponent } from '../../../components/toolbar/basic/toolbar-b.component';
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";
import { ImportsModule } from '../../../../../imports';
import { MessageService } from 'primeng/api';
import { Appointment } from '../../../../../core/api/appointment';
import { Table } from 'primeng/table';
import { AppointmentService } from '../../../../../core/services/dashboard/appointment.service';



@Component({
  selector: 'app-departamento',
  standalone: true,
  imports: [ToolbarBComponent, ImportsModule],
  providers: [MessageService, AppointmentService],
  templateUrl: './departamento.component.html',
  styleUrl: './departamento.component.scss'
})
export class DepartamentoComponent{
   
}
