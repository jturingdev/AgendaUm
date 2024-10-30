import { Component, OnInit } from '@angular/core';
import { FullCalendarModule } from '@fullcalendar/angular';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import { CalendarOptions, DateInput, EventInput } from '@fullcalendar/core';
import { ImportsModule } from '../../../../imports';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [FullCalendarModule,ImportsModule],
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.scss']  // Corrigido de styleUrl para styleUrls
})
export class AppointmentsComponent implements OnInit {
  calendarOptions!: CalendarOptions;
  items: MenuItem[] = [];
  ngOnInit() {
    this.calendarOptions = {
      plugins: [dayGridPlugin, interactionPlugin],
      initialView: 'dayGridMonth',
      headerToolbar: {
        left: 'prev,next today',
        center: 'title',
        right: 'dayGridMonth,timeGridWeek,timeGridDay',
      },
      events: this.getEvents(), // Certifique-se que esta função retorna eventos válidos
      editable: true,
      selectable: true,
      dateClick: this.handleDateClick.bind(this),
    };
    this.items = [
      { label: 'Update', icon: 'pi pi-reload', },
      { label: 'Delete', icon: 'pi pi-cancel', }
  ];
  }

  getEvents(): Array<EventInput> {
    return [
      {
        title: 'Consulta 1',
        start: '2024-10-29', // Certifique-se que a data está no formato correto
      },
      {
        title: 'Consulta 2',
        start: '2024-10-30',
      },
    ];
  }

  handleDateClick(arg: { dateStr: string }) {
    alert('Data clicada: ' + arg.dateStr);
    // Outras ações ao clicar na data
  }

  // Métodos de filtragem
}
