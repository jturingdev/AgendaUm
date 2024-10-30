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
import { CrudComponent } from "../../../data/crud/crud.component";

// Define um tipo que representa as chaves possíveis de unitData
type UnitType = 'upa' | 'hospital' | 'clinica' | 'posto';


export interface Consultas {
  date: string;
  type: string;
  user: string;
  status: string;
  progress: number;
}

const ELEMENT_DATA: Consultas[] = [
  { date: '01/10/2024', type: 'Consulta', user: 'Usuário A', status: 'Confirmado', progress: 70 },
  { date: '02/10/2024', type: 'Consulta', user: 'Usuário B', status: 'Pendente', progress: 30 },
];

@Component({
  selector: 'app-consultas',
  standalone: true,
  imports: [
    CommonModule,
    ImportsModule,
    InputTextModule,
    ToolbarBComponent,
    UbsComponent,
    CrudComponent
],
providers: [MessageService, AppointmentService],
  templateUrl: './consultas.component.html',
  styleUrls: ['./consultas.component.scss'],
})
export class ConsultasComponent implements OnInit {
  displayedColumns: string[] = ['date', 'type', 'user', 'status', 'progress', 'actions'];
  dataSource = ELEMENT_DATA;
  items: MenuItem[] | undefined;
  selectedUnitType: UnitType | null = null; // Tipo específico
  selectedUnit: string | null = null;
  unitOptions: string[] = [];
  add = false;
  view = false;
  edit = false;
  search = false;
  progress = false;
  date = false;
  confirm = false;
  table = false;
  delete = false;  
  selectedDate: Date | null = null;
  form!: FormGroup;
  formData: any;
  appointmentdata: any;
  consultaData: any[] = [];



constructor(private readonly fb: FormBuilder, ) {

}

  // Simulação de dados das unidades de saúde
  unitData: Record<UnitType, string[]> = {
    upa: ['UPA 1', 'UPA 2'],
    hospital: ['Hospital A', 'Hospital B'],
    clinica: ['Clínica X', 'Clínica Y'],
    posto: ['Posto de Saúde 1', 'Posto de Saúde 2']
  };

  ngOnInit() {
   
   // const data = this.formDataService.getFormData();
   // if (data) {
    //  this.consultaData.push(data); // Adiciona os dados salvos à tabela
   // }
   // this.formData = this.formDataService.getFormData();
   // this.appointmentdata = this.appointment.getAppointmentData();
    
    // Inicializa as variáveis, se necessário
    this.items = [
      {
          label: 'Update',
          icon: 'pi pi-refresh'
      },
      {
          label: 'Delete',
          icon: 'pi pi-times'
      }
  ];
    
  
  }
  unitTypes: { label: string, value: UnitType }[] = [
    { label: 'UPA', value: 'upa' },
    { label: 'Hospital', value: 'hospital' },
    { label: 'Clínica', value: 'clinica' },
    { label: 'Posto de Saúde', value: 'posto' }
  ];

  onUnitTypeChange() {
    // Limpa a seleção de unidade anterior
    this.selectedUnit = '';

    // Atualiza as opções de unidades com base no tipo selecionado, se estiver definido
    if (this.selectedUnitType) {
      this.unitOptions = this.unitData[this.selectedUnitType]; // Agora o TypeScript não dá erro aqui
    } else {
      this.unitOptions = [];
    }
  }

  editAgendamento(element: any) {
    // Lógica para editar agendamento
    console.log('Editar agendamento', element);
  }

  deleteAgendamento(element: any) {
    // Lógica para excluir agendamento
    console.log('Excluir agendamento', element);
  }

  searchAgendamentos(){

  }

  



}

export interface Consultas {
  date: string;
  type: string;
  user: string;
  status: string;
  progress: number;
}


