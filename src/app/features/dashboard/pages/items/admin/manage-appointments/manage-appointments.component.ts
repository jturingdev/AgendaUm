import { Component, OnInit } from '@angular/core';
import { ImportsModule } from '../../../../../../imports';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { UbsUrbanaCentroComponent } from '../../../../data/appointments/ubs/urbana/centro/ubs-urbana-centro/ubs-urbana-centro.component';
import { ClinicalComponent } from '../../../../data/appointments/clinical/clinical.component';
import { HospitalPublicGeralComponent } from '../../../../data/appointments/hospital/public/geral/hospital-public-geral/hospital-public-geral.component';
import { HospitalPrivateGeralComponent } from '../../../../data/appointments/hospital/private/geral/hospital-private-geral/hospital-private-geral.component';
import { UbsUrbanaBairroComponent } from '../../../../data/appointments/ubs/urbana/bairro/ubs-urbana-bairro/ubs-urbana-bairro.component';
import { UbsRuralComponent } from '../../../../data/appointments/ubs/rural/ubs-rural/ubs-rural.component';
import { UbsMovelComponent } from '../../../../data/appointments/ubs/movel/ubs-movel/ubs-movel.component';
import { HospitalPrivateSpecializedComponent } from '../../../../data/appointments/hospital/private/specialized/hospital-private-specialized/hospital-private-specialized.component';
import { CommonModule } from '@angular/common';
import { MenuItem, MessageService } from 'primeng/api';
import { AppointmentService } from '../../../../../../core/services/dashboard/appointment.service';
import { Table } from 'primeng/table';
import { Appointment } from '../../../../../../core/api/appointment';
import { FormDataService } from '../../../../../../core/data/form-data.service';


// Define um tipo que representa as chaves possíveis de unitData
type UnitType = 'upa' | 'hospital' | 'clinica' | 'posto';

export interface Consultas {
  date: string;
  type: string;
  user: string;
  status: string;
  progress: number;
}


@Component({
  selector: 'app-manage-appointments',
  standalone: true,
  imports: [ImportsModule, FormsModule, CommonModule,
    UbsUrbanaCentroComponent,
    ClinicalComponent,
    HospitalPublicGeralComponent,
    HospitalPrivateGeralComponent,
    UbsUrbanaBairroComponent,
    UbsRuralComponent,
    UbsMovelComponent,
    HospitalPrivateSpecializedComponent],
  providers: [MessageService, AppointmentService],
  templateUrl: './manage-appointments.component.html',
  styleUrl: './manage-appointments.component.scss'
})
export class ManageAppointmentsComponent implements OnInit {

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
appointmentDialog: boolean = false;

deleteAppointmentDialog: boolean = false;

deleteAppointmentsDialog: boolean = false;

appointments: Appointment[] = [];

appointment: Appointment = {};

selectedAppointments: Appointment[] = [];

submitted: boolean = false;

cols: any[] = [];
selectedUnitType: UnitType | null = null; // Tipo específico
selectedUnit: string | null = null;
unitOptions: string[] = [];

statuses: any[] = [];
specialties: any[] = [];
cities: string[] = [];
showSpecialties: boolean = false;
statesWithCities: { name: string; code: string; cities: string[] }[];

rowsPerPageOptions = [5, 10, 20];
filteredAgendamentos: any[] = []; // Armazena os agendamentos filtrados
searchId: string = '0'; // ID para buscar no JSON
  form!: FormGroup;

constructor(private appointmentService: AppointmentService, 
  private messageService: MessageService, private fb: FormBuilder, 
  private formdata: FormDataService) {

      const estados = this.formdata.getStatesWithCities();
    this.statesWithCities = this.formdata.statesWithCities;
   }

ngOnInit() {
    this.appointmentService.getAppointments().then(data => this.appointments = data);


    this.cols = [
      { field: 'date', header: 'Data' },
      { field: 'patientName', header: 'Paciente' },
      { field: 'doctorName', header: 'Médico' },
      { field: 'id', header: 'ID' },
      { field: 'patient', header: 'Paciente' },
      { field: 'reason', header: 'Tipo' },
      { field: 'doctor', header: 'Médico' },
      { field: 'status', header: 'Status' },
      { field: 'unit', header: 'Unidade Médica' }
  ];

        // Status das consultas
        this.statuses = [
          { label: 'Agendada', value: 'agendada' },
          { label: 'Concluída', value: 'concluida' },
          { label: 'Cancelada', value: 'cancelada' }
      ];
      this.specialties = [
          { id: 'specialty1', name: 'Cardiologia' },
          { id: 'specialty2', name: 'Pediatria' },
          { id: 'specialty3', name: 'Oftalmologia' }
          // Adicione mais especialidades conforme necessário
        ];
        this.initForm();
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
  // Simulação de dados das unidades de saúde
  unitData: Record<UnitType, string[]> = {
      upa: ['UPA 1', 'UPA 2'],
      hospital: ['Hospital A', 'Hospital B'],
      clinica: ['Clínica X', 'Clínica Y'],
      posto: ['Posto de Saúde 1', 'Posto de Saúde 2']
    };

    updateCities(selectedState: any): void {
      this.form.get('selectedCity')?.setValue(null);
    
      const state = this.statesWithCities.find(s => s.code === selectedState.code);
      this.cities = state ? state.cities : [];
    }

openNew() {
    this.appointment = {};
    this.submitted = false;
    this.appointmentDialog = true;
}

deleteSelectedAppointments() {
    this.deleteAppointmentsDialog = true;
}

editAppointment(appointment: Appointment) {
    this.appointment = { ...appointment };
    this.appointmentDialog = true;
}
onAppointmentTypeChange() {
  this.showSpecialties = this.appointment.type === 'encaminhamento';
}

deleteAppointment(appointment: Appointment) {
    this.deleteAppointmentDialog = true;
    this.appointment = { ...appointment };
}

confirmDeleteSelected() {
    this.deleteAppointmentsDialog = false;
    this.appointments = this.appointments.filter(val => !this.selectedAppointments.includes(val));
    this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consultas Apagadas', life: 3000 });
    this.selectedAppointments = [];
}

confirmDelete() {
    this.deleteAppointmentDialog = false;
    this.appointments = this.appointments.filter(val => val.id !== this.appointment.id);
    this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consulta Apagada', life: 3000 });
    this.appointment = {};
}

hideDialog() {
    this.appointmentDialog = false;
    this.submitted = false;
}

saveAppointment() {
    this.submitted = true;

    if (this.appointment.patientName?.trim()) {
        if (this.appointment.id) {
            // @ts-ignore
            this.appointment.status = this.appointment.status.value ? this.appointment.status.value : this.appointment.status;
            this.appointments[this.findIndexById(this.appointment.id)] = this.appointment;
            this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consulta Atualizada', life: 3000 });
        } else {
            this.appointment.id = this.createId();
            this.appointment.code = this.createId();
            // @ts-ignore
            this.appointment.status = this.appointment.status ? this.appointment.status.value : 'AGENDADA';
            this.appointments.push(this.appointment);
            this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consulta Marcada', life: 3000 });
        }

        this.appointments = [...this.appointments];
        this.appointmentDialog = false;
        this.appointment = {};
    }
}

findIndexById(id: string): number {
    let index = -1;
    for (let i = 0; i < this.appointments.length; i++) {
        if (this.appointments[i].id === id) {
            index = i;
            break;
        }
    }

    return index;
}

createId(): string {
    let id = '';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 5; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

// Método para buscar e exibir agendamentos com base no campo `id`
onGlobalFilter(table: Table, event: Event) {
  table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
  // Verifica se o ID foi fornecido
  if (!this.searchId) {
      // Caso não tenha sido fornecido, mostra todos os agendamentos
      this.filteredAgendamentos = this.appointments;
  } else {
      // Filtra os agendamentos com base no ID especificado
      this.filteredAgendamentos = this.appointments.filter(data => data.id === this.searchId);
  }
}

private initForm() {
  this.form = this.fb.group({
    selectedState: [null, Validators.required],
    selectedCity: [null, Validators.required],
    selectedSpecialty: [null, Validators.required],
    selectedLevel: [null, Validators.required],
    selectedUnit: [null, Validators.required],
    selectedDate: [null, Validators.required],
    selectedType: [null, Validators.required],
    selectedStatus: [null, Validators.required],
    search : [''],
  
  })
}

}

export interface Consultas {
  date: string;
  type: string;
  user: string;
  status: string;
  progress: number;
}

