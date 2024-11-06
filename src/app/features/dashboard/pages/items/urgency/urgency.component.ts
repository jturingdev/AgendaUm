import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ImportsModule } from '../../../../../imports';
import { Product } from '../../../../../core/api/product';
import { ProductService } from '../../../../../core/services/product.service';
import { MessageService } from 'primeng/api';
import { Table } from 'primeng/table';
import { FormBuilder, FormGroup, FormsModule, Validators } from '@angular/forms';
import { FormDataService } from '../../../../../core/data/form-data.service';
import { UrgencyService } from '../../../../../core/services/dashboard/appointments/ubs/urgency.service';
import { Urgency } from '../../../../../core/api/dashboard/appointments/ubs/urgency';
import { IndexeddbService } from '../../../../../core/services/indexeddb.service';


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
    private messageService: MessageService, private fb: FormBuilder, private db: IndexeddbService,
    private formdata: FormDataService) {
  
        const estados = this.formdata.getStatesWithCities();
      this.statesWithCities = this.formdata.statesWithCities;
     }
  
  async ngOnInit() {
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
          this.initForm();

          try {
            const storedUrgencys = await this.db.getUrgencysFromDB();
            this.urgencys = storedUrgencys.length ? storedUrgencys : []; // Inicializa como array vazio, se não houver dados
        } catch (error) {
            console.error('Erro ao carregar urgencys do IndexedDB:', error);
            this.urgencys = [];
        }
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
    this.showLevel = this.urgency.level === 'baixa' || this.urgency.level === 'media' || this.urgency.level === 'alta';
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
        urgencyType: newUrgency.urgencyType,  // Tipo de urgência
        type: newUrgency.type,  // Tipo de agendamento (ex.: consulta, emergência, retorno)
        isUrgent: newUrgency.isUrgent  // Indica se é urgente ou não
    };
    return urgency;  // Retornar a urgência criada
}
  
async saveUrgency() {
  const urgencyToSave = this.addUrgency(this.urgency); // Cria a urgência
  this.submitted = true;

  if (this.urgency.patientName?.trim()) {
    if (this.urgency.id) {
      
      // Atualizar uma urgência existente
      const index = this.findIndexById(this.urgency.id);
      if (index !== -1) {


        this.urgency.urgencyLevel = this.urgency.urgencyLevel || 'low';
        this.urgencys[index] = urgencyToSave; // Atualiza no array local
        
        // Atualizar no IndexedDB
        try {
          await this.db.saveUrgencysToDB(this.urgencys);
          this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Consulta Atualizada', life: 3000 });
        } catch (error) {
          console.error('Erro ao atualizar consulta no IndexedDB:', error);
          this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao atualizar a consulta', life: 3000 });
        }
      }
    } else {
      // Adicionar nova urgência
      this.urgency.id = this.createId();
      this.urgency.code = this.createId();
      urgencyToSave.urgencyLevel = this.form.get('urgencyLevel')?.value;
      urgencyToSave.urgencyType = this.form.get('urgencyType')?.value;

      //this.urgency.status = this.urgency.status ? this.urgency.status.value: 'AGENDADA';
    
      
      urgencyToSave.id = this.urgency.id;

      this.urgencys.push(urgencyToSave); // Adiciona ao array local

      // Salvar a nova urgência no IndexedDB
      try {
        await this.db.saveUrgencysToDB(this.urgencys);
        this.messageService.add({ severity: 'success', summary: 'Sucesso', detail: 'Consulta Marcada', life: 3000 });
      } catch (error) {
        console.error('Erro ao salvar nova consulta no IndexedDB:', error);
        this.messageService.add({ severity: 'error', summary: 'Erro', detail: 'Erro ao salvar a consulta', life: 3000 });
      }
    }

    this.urgencys = [...this.urgencys]; // Atualiza a tabela de urgências
    this.urgencyDialog = false;
    this.urgency = {};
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
    search : [''],  
    selectedDate: [null, Validators.required],
    selectedUnit : [null, Validators.required],
    code : [null, Validators.required],
    patientName : [null, Validators.required],
    doctorName : [null, Validators.required],
    addselectedDate : [null, Validators.required],
    descricao : [null, Validators.required],
    addurgencyStatus : [null, Validators.required],
    addTypeavaliacao : [null, Validators.required],
    addTypeencaminhamento : [null, Validators.required],
    addLevelbaixa : [null, Validators.required],
    addLevelmedia  : [null, Validators.required],
    addLevelalta  : [null, Validators.required],
    addSpecialty : [null, Validators.required],
    urgencyLevel: ['', Validators.required],
    urgencyType: ['', Validators.required],

    })
  }
}

