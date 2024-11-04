import { CommonModule } from "@angular/common";
import { Component, OnInit} from "@angular/core";
import { ToolbarBComponent } from "../../../components/toolbar/basic/toolbar-b.component";
import { ImportsModule } from "../../../../../imports";
import { InputTextModule } from "primeng/inputtext";
import { FormBuilder, FormGroup } from "@angular/forms";
import { MenuItem, MessageService } from "primeng/api";
import { AgendamentoComponent } from "../../../../../shared/pages/agendamento/agendamento.component";
import { AppointmentService } from "../../../../../core/services/dashboard/appointment.service";
import { Appointment } from "../../../../../core/api/appointment";
import { Table } from "primeng/table";
import { UbsComponent } from "../../../data/appointments/ubs/ubs.component";
import { UbsUrbanaCentroComponent } from "../../../data/appointments/ubs/urbana/centro/ubs-urbana-centro/ubs-urbana-centro.component";
import { ClinicalComponent } from "../../../data/appointments/clinical/clinical.component";
import { HospitalPublicGeralComponent } from "../../../data/appointments/hospital/public/geral/hospital-public-geral/hospital-public-geral.component";
import { HospitalPrivateGeralComponent } from "../../../data/appointments/hospital/private/geral/hospital-private-geral/hospital-private-geral.component";
import { UbsUrbanaBairroComponent } from "../../../data/appointments/ubs/urbana/bairro/ubs-urbana-bairro/ubs-urbana-bairro.component";
import { UbsRuralComponent } from "../../../data/appointments/ubs/rural/ubs-rural/ubs-rural.component";
import { UbsMovelComponent } from "../../../data/appointments/ubs/movel/ubs-movel/ubs-movel.component";
import { HospitalPrivateSpecializedComponent } from "../../../data/appointments/hospital/private/specialized/hospital-private-specialized/hospital-private-specialized.component";



@Component({
  selector: 'app-consultas',
  standalone: true,
  imports: [
    CommonModule,
    ImportsModule,
    InputTextModule,
    ToolbarBComponent,
    UbsComponent,

],

  templateUrl: './consultas.component.html',
  styleUrls: ['./consultas.component.scss'],
})
export class ConsultasComponent  {


  



}


