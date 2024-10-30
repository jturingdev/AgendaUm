import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { AppointmentService } from '../../../../../core/services/dashboard/appointment.service';
import { ImportsModule } from '../../../../../imports';
import { Table } from 'primeng/table';
import { Appointment } from '../../../../../core/api/appointment';

@Component({
  selector: 'app-ubs',
  standalone: true,
  imports: [ImportsModule],
  providers: [ MessageService, AppointmentService],
  templateUrl: './ubs.component.html',
  styleUrl: './ubs.component.scss'
})
export class UbsComponent {

  constructor(private appointmentService: AppointmentService, private messageService: MessageService) { }

  appointments: Appointment[] = [];
  selectedAppointments: Appointment[] = [];
  appointmentDialog: boolean = false;
  deleteAppointmentsDialog: boolean = false;
  deleteAppointmentDialog: boolean = false;
  appointment: Appointment = {};

submitted: boolean = false;
cols: any[] = [];
statuses: any[] = [];
rowsPerPageOptions = [5, 10, 20];
showSpecialties: boolean = false;

ngOnInit() {
  this.appointmentService.getAppointments().then(data => this.appointments = data);

  // Colunas da tabela de consultas
  this.cols = [
      { field: 'date', header: 'Data' },
      { field: 'patient', header: 'Paciente' },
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
  }
  // Exemplo de dados para especialidades
specialties: { id: string; name: string }[] = [
  { id: 'specialty1', name: 'Cardiologia' },
  { id: 'specialty2', name: 'Pediatria' },
  { id: 'specialty3', name: 'Oftalmologia' }
  // Adicione mais especialidades conforme necessário
];



openNewAppointment() {
  this.appointment = {};
  this.submitted = false;
  this.appointmentDialog = true;
}

// Quando você definir `selectedAppointment`, selecione um único item:
selectAppointment(appointment: Appointment) {
  this.appointment = appointment; // Agora armazena a consulta selecionada
  this.deleteAppointmentDialog = true; // Abre o diálogo de confirmação
}

    // Método chamado quando o tipo de agendamento é alterado
    onAppointmentTypeChange() {
      this.showSpecialties = this.appointment.type === 'encaminhamento';
  }


deleteSelectedAppointments() {
  this.deleteAppointmentsDialog = true;
}

editAppointment(appointment: Appointment) {
  this.appointment = { ...appointment };
  this.appointmentDialog = true;
}

deleteAppointment(appointment: Appointment) {
  this.deleteAppointmentDialog = true;
  this.appointment = { ...appointment };
}

confirmDeleteSelected() {
  this.deleteAppointmentsDialog = false;
  this.appointments = this.appointments.filter(val => !this.selectedAppointments.includes(val));
  this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Consultas Deletadas', life: 3000 });
  this.selectedAppointments = [];
}

confirmDelete() {
  this.deleteAppointmentDialog = false;
  this.appointments = this.appointments.filter(val => val.id !== this.appointment.id);
  this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Consulta Deletada', life: 3000 });
  this.appointment = {};
}

hideDialog() {
  this.appointmentDialog = false;
  this.submitted = false;
}
/*
saveAppointment() {
  this.submitted = true;

  if (this.appointment.patient?.trim() && this.appointment.doctor?.trim()) {
      if (this.appointment.id) {
          this.appointments[this.findIndexById(this.appointment.id)] = this.appointment;
          this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Consulta Atualizada', life: 3000 });
      } else {
          this.appointment.id = this.createId();
          this.appointment.status = { label: 'Agendada', value: 'agendada' }; 
          this.appointments.push(this.appointment);
          this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Consulta Criada', life: 3000 });
      }

      this.appointments = [...this.appointments];
      this.appointmentDialog = false;
      this.appointment = {};
  }
}
*/
saveAppointment() {
  this.submitted = true;

  if (this.appointment.patient?.trim() && this.appointment.doctor?.trim()) {
      if (this.appointment.id) {
          // @ts-ignore
          this.appointment.status = this.appointment.status.value ? this.appointment.status.value : this.appointment.status;
          this.appointments[this.findIndexById(this.appointment.id)] = this.appointment;
          this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consulta atualizada', life: 3000 });
      } else {
          this.appointment.id = this.createId();
          this.appointment.code = this.createId();
          // @ts-ignore
          this.appointment.status = this.appointment.status ? this.appointment.status.value : 'Agendada';
          this.appointments.push(this.appointment);
          this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consulta Criada', life: 3000 });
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
    // return this.appointments.findIndex(app => app.id === id);
  }


createId(): string {
    let id = '';
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    for (let i = 0; i < 5; i++) {
        id += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return id;
}

onGlobalFilter(table: Table, event: Event) {
    table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
}
}
