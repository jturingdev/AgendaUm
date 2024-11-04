import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImportsModule } from '../../../../../imports';
import { Product } from '../../../../../core/api/product';
import { ProductService } from '../../../../../core/services/product.service';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { FormBuilder, FormGroup, FormsModule } from '@angular/forms';
import { FormDataService } from '../../../../../core/data/form-data.service';
import { UrgencyService } from '../../../../../core/services/dashboard/appointments/ubs/urgency.service';
import { Urgency } from '../../../../../core/api/dashboard/appointments/ubs/urgency';


@Component({
  selector: 'app-urgency',
  standalone: true,
  imports: [CommonModule, ImportsModule, FormsModule],
  providers: [MessageService, ProductService],
  templateUrl: './urgency.component.html',
  styleUrl: './urgency.component.scss'
})
export class UrgencyComponent implements OnInit{
 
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
  urgencyDialog: boolean = false;
  
  deleteUrgencyDialog: boolean = false;
  
  deleteUrgencysDialog: boolean = false;
  
  urgencys: Urgency[] = [];
  
  urgency: Urgency = {};
  
  selectedUrgencys: Urgency[] = [];
  
  submitted: boolean = false;
  
  cols: any[] = [];
  selectedUnit: string | null = null;
  unitOptions: string[] = [];
  
  statuses: any[] = [];
  specialties: any[] = [];
  levels: any[] = [];
  cities: string[] = [];
  showSpecialties: boolean = false;
  showLevel: boolean = false;
  statesWithCities: { name: string; code: string; cities: string[] }[];
  
  rowsPerPageOptions = [5, 10, 20];
  filteredAgendamentos: any[] = []; // Armazena os agendamentos filtrados
  searchId: string = '0'; // ID para buscar no JSON
    form!: FormGroup;
  
  constructor(private urgencyService: UrgencyService, 
    private messageService: MessageService, private fb: FormBuilder, 
    private formdata: FormDataService) {
  
        const estados = this.formdata.getStatesWithCities();
      this.statesWithCities = this.formdata.statesWithCities;
     }
  
  ngOnInit() {
      this.urgencyService.getUrgencys().then(data => this.urgencys = data);
  
  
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
          this.levels = [
            { id: 'level1', name: 'Baixa' },
            { id: 'level2', name: 'Média' },
            { id: 'level3', name: 'Alta' }
            // Adicione mais especialidades conforme necessário
          ];

          const storedUrgencys = localStorage.getItem('urgencys');
          if (storedUrgencys) {
              this.urgencys = JSON.parse(storedUrgencys);
          } else {
              this.urgencys = []; // Inicializa como um array vazio se não houver dados
          }
  }

  
      updateCities(selectedState: any): void {
        this.form.get('selectedCity')?.setValue(null);
      
        const state = this.statesWithCities.find(s => s.code === selectedState.code);
        this.cities = state ? state.cities : [];
      }
  
  openNew() {
      this.urgency = {};
      this.submitted = false;
      this.urgencyDialog = true;
  }
  
  deleteSelectedUrgencys() {
      this.deleteUrgencysDialog = true;
  }
  
  editUrgency(urgency: Urgency) {
      this.urgency = { ...urgency };
      this.urgencyDialog = true;
  }
  onUrgencyTypeChange() {
    this.showSpecialties = this.urgency.type === 'encaminhamento';
  }

  onUrgencyLevelChange() {
    this.showLevel = this.urgency.type === 'encaminhamento';
  }
  
  deleteUrgency(urgency: Urgency) {
      this.deleteUrgencyDialog = true;
      this.urgency = { ...urgency };
  }
  
  confirmDeleteSelected() {
      this.deleteUrgencysDialog = false;
      this.urgencys = this.urgencys.filter(val => !this.selectedUrgencys.includes(val));
      this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consultas Apagadas', life: 3000 });
      this.selectedUrgencys = [];
  }
  
  confirmDelete() {
      this.deleteUrgencyDialog = false;
      this.urgencys = this.urgencys.filter(val => val.id !== this.urgency.id);
      this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consulta Apagada', life: 3000 });
      this.urgency = {};
  }
  
  hideDialog() {
      this.urgencyDialog = false;
      this.submitted = false;
  }

  addUrgency(newUrgency: Urgency) {
    // Exemplo de um agendamento com todos os campos, incluindo os novos campos.
    const urgency = {
        id: newUrgency.id || this.createId(),  // Gerar um ID caso não fornecido
        date: newUrgency.date,
        duration: newUrgency.duration,
        status: newUrgency.status,  // Status do agendamento
        patientName: newUrgency.patientName,
        doctorName: newUrgency.doctorName,
        notes: newUrgency.notes,
        urgencyLevel: newUrgency.urgencyLevel,  // Nível de urgência
        type: newUrgency.type,  // Tipo de agendamento (ex.: consulta, emergência, retorno)
        isUrgent: newUrgency.isUrgent  // Indica se é urgente ou não
    };
    return urgency;  // Retornar a urgência criada
}
  
  saveUrgency() {
    const urgencyToSave = this.addUrgency(this.urgency); // Cria a urgência
      this.submitted = true;
  
      if (this.urgency.patientName?.trim()) {
          if (this.urgency.id) {
              // @ts-ignore
              this.urgency.status = this.urgency.status.value ? this.urgency.status.value : this.urgency.status;
              this.urgency.urgencyLevel = this.urgency.urgencyLevel || 'low';
              this.urgencys[this.findIndexById(this.urgency.id)] = this.urgency;

              // Encontra o índice da urgência existente e atualiza
            const index = this.findIndexById(this.urgency.id);
            this.urgencys[index] = urgencyToSave; // Atualiza a urgência existente

              localStorage.setItem('urgencys', JSON.stringify(this.urgencys));
              this.messageService.add({ severity: 'success', summary: 'Successo', detail: 'Consulta Atualizada', life: 3000 });
          } else {
              this.urgency.id = this.createId();
              this.urgency.code = this.createId();
              // @ts-ignore
              this.urgency.status = this.urgency.status ? this.urgency.status.value : 'AGENDADA';
              // Adiciona a nova urgência ao array
            this.urgencys.push(urgencyToSave);
            
            // Salva as urgências no localStorage
            localStorage.setItem('urgencys', JSON.stringify(this.urgencys));
              // Salvar no localStorage
            
              this.urgencyService.saveUrgency(this.urgency).subscribe({
                next: () => {
                    this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Consulta Marcada', life: 3000 });
                },
                error: () => {
                    this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao salvar a consulta', life: 3000 });
                }
            });
          }
  
          this.urgencys = [...this.urgencys];
          this.urgencyDialog = false;
          this.urgency = {};
              // Adiciona o agendamento no array de dados ou salva no JSON

      }
  }
  
  findIndexById(id: string): number {
      let index = -1;
      for (let i = 0; i < this.urgencys.length; i++) {
          if (this.urgencys[i].id === id) {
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
        this.filteredAgendamentos = this.urgencys;
    } else {
        // Filtra os agendamentos com base no ID especificado
        this.filteredAgendamentos = this.urgencys.filter(data => data.id === this.searchId);
    }
  }
  
  private initForm() {
    this.form = this.fb.group({
    
    })
  }
}
