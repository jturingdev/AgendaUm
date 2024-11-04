import { Component, HostListener, OnInit } from '@angular/core';
import { ImportsModule } from '../../../../imports';


interface Event {
  status: string;
  date: string;
  description: string;
  color: string;
  icon: string;
}

interface Unit {
  name: string;
  events: Event[];
  details: string[];
}
@Component({
  selector: 'app-detalhes-consultas',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './detalhes-consultas.component.html',
  styleUrl: './detalhes-consultas.component.scss'
})
export class DetalhesConsultasComponent implements OnInit{

  isMobile: boolean = false;

  ngOnInit() {
    this.checkScreenSize();
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event) {
    this.checkScreenSize();
  }

  private checkScreenSize() {
    this.isMobile = window.innerWidth <= 768; // Definindo como mobile se a largura for 768px ou menos
  }

  showDetailsHospital() {
    // Lógica para mostrar detalhes do agendamento no hospital
  }

  showDetailsUBS() {
    // Lógica para mostrar detalhes do agendamento na UBS
  }

  showDetailsClinica() {
    // Lógica para mostrar detalhes do agendamento na clínica
  }

  showDetailsUPA() {
    // Lógica para mostrar detalhes do agendamento na UPA
  }
  

  units: Unit[] = [
    {
        name: 'Hospital',
        events: [
            { status: 'Marcar', date: '2024-10-01', description: 'Consulta marcada', color: '#42a5f5', icon: 'pi pi-check' },
            { status: 'Avaliado', date: '2024-10-02', description: 'Avaliação realizada', color: '#66bb6a', icon: 'pi pi-eye' },
            { status: 'Avaliação Confirmada', date: '2024-10-03', description: 'Avaliação confirmada', color: '#ffa726', icon: 'pi pi-thumbs-up' },
            { status: 'Encaminhado', date: '2024-10-04', description: 'Encaminhamento realizado', color: '#ef5350', icon: 'pi pi-arrow-right' },
            { status: 'Agendado', date: '2024-10-05', description: 'Agendamento realizado', color: '#ab47bc', icon: 'pi pi-calendar' },
            { status: 'Confirmado', date: '2024-10-06', description: 'Consulta confirmada', color: '#7e57c2', icon: 'pi pi-check-circle' },
            { status: 'Concluída', date: '2024-10-07', description: 'Consulta concluída', color: '#66bb6a', icon: 'pi pi-check-circle' }
        ],
        details: [
            'Informações adicionais sobre o agendamento no hospital...',
            'Instruções para a consulta...'
        ]
    },
    {
        name: 'Unidade Básica de Saúde',
        events: [
            { status: 'Marcada', date: '2024-10-01', description: 'Consulta marcada', color: '#42a5f5', icon: 'pi pi-check' },
            { status: 'Avaliação', date: '2024-10-02', description: 'Avaliação realizada', color: '#66bb6a', icon: 'pi pi-eye' },
            { status: 'Encaminhamento Identificado', date: '2024-10-03', description: 'Encaminhamento identificado', color: '#ffa726', icon: 'pi pi-info' },
            { status: 'Encaminhamento Agendado', date: '2024-10-04', description: 'Encaminhamento agendado', color: '#ef5350', icon: 'pi pi-calendar' },
            { status: 'Confirmado', date: '2024-10-05', description: 'Consulta confirmada', color: '#7e57c2', icon: 'pi pi-check-circle' },
            { status: 'Concluída', date: '2024-10-06', description: 'Consulta concluída', color: '#66bb6a', icon: 'pi pi-check-circle' }
        ],
        details: [
            'Informações adicionais sobre o agendamento na UBS...',
            'Instruções para a consulta...'
        ]
    },
    {
        name: 'Clínica',
        events: [
            { status: 'Marcada', date: '2024-10-01', description: 'Consulta marcada', color: '#42a5f5', icon: 'pi pi-check' },
            { status: 'Confirmado', date: '2024-10-02', description: 'Consulta confirmada', color: '#66bb6a', icon: 'pi pi-check-circle' },
            { status: 'Avaliação Confirmada', date: '2024-10-03', description: 'Avaliação confirmada', color: '#ffa726', icon: 'pi pi-thumbs-up' },
            { status: 'Encaminhada', date: '2024-10-04', description: 'Encaminhamento realizado', color: '#ef5350', icon: 'pi pi-arrow-right' },
            { status: 'Agendada', date: '2024-10-05', description: 'Agendamento realizado', color: '#ab47bc', icon: 'pi pi-calendar' },
            { status: 'Encaminhamento Confirmado', date: '2024-10-06', description: 'Encaminhamento confirmado', color: '#7e57c2', icon: 'pi pi-check-circle' },
            { status: 'Concluída', date: '2024-10-07', description: 'Consulta concluída', color: '#66bb6a', icon: 'pi pi-check-circle' }
        ],
        details: [
            'Informações adicionais sobre o agendamento na clínica...',
            'Instruções para a consulta...'
        ]
    },
    {
        name: 'UPA',
        events: [
            { status: 'Atendido', date: '2024-10-01', description: 'Paciente atendido', color: '#66bb6a', icon: 'pi pi-user' },
            { status: 'Avaliado', date: '2024-10-02', description: 'Avaliação realizada', color: '#ffa726', icon: 'pi pi-eye' },
            { status: 'Confirmado', date: '2024-10-03', description: 'Consulta confirmada', color: '#42a5f5', icon: 'pi pi-check' },
            { status: 'Sala Amarela', date: '2024-10-04', description: 'Paciente na sala amarela', color: '#ef5350', icon: 'pi pi-exclamation-triangle' }
        ],
        details: [
            'Informações adicionais sobre o agendamento na UPA...',
            'Instruções para a consulta...'
        ]
    }
];
hospitalEvents = [
  { status: 'Marcada', date: '2024-10-30', description: 'Consulta marcada', details: 'Detalhes da consulta...', color: '#007bff', icon: 'pi pi-check', detailsVisible: false },
  { status: 'Avaliado', date: '2024-10-31', description: 'Consulta avaliada', details: 'Detalhes da avaliação...', color: '#28a745', icon: 'pi pi-calendar', detailsVisible: false },
  // ... outros eventos
];

ubsEvents = [
  { status: 'Marcada', date: '2024-10-30', description: 'Consulta marcada', details: 'Detalhes da consulta...', color: '#007bff', icon: 'pi pi-check', detailsVisible: false },
  { status: 'Avaliação Agendada', date: '2024-10-31', description: 'Avaliação agendada', details: 'Detalhes da avaliação...', color: '#28a745', icon: 'pi pi-calendar', detailsVisible: false },
  // ... outros eventos
];

clinicEvents = [
  { status: 'Confirmada', date: '2024-10-30', description: 'Consulta confirmada', details: 'Detalhes da consulta...', color: '#007bff', icon: 'pi pi-check', detailsVisible: false },
  { status: 'Avaliação Confirmada', date: '2024-10-31', description: 'Avaliação confirmada', details: 'Detalhes da avaliação...', color: '#28a745', icon: 'pi pi-calendar', detailsVisible: false },
  // ... outros eventos
];

upaEvents = [
  { status: 'Atendido', date: '2024-10-30', description: 'Paciente atendido', details: 'Detalhes do atendimento...', color: '#007bff', icon: 'pi pi-check', detailsVisible: false },
  { status: 'Avaliado', date: '2024-10-31', description: 'Paciente avaliado', details: 'Detalhes da avaliação...', color: '#28a745', icon: 'pi pi-calendar', detailsVisible: false },
  // ... outros eventos
];
}
