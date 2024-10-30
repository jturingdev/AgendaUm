import { Component } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ImportsModule } from '../../../imports';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [ImportsModule],
  providers: [MessageService],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.scss'
})
export class NotificationComponent {

  constructor(private messageService: MessageService){}

  
  showError() {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Message Content' });
  }
  
  showSuccess() {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Message Content' });
  }
  
  showInfo() {
    this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Message Content' });
  }
  
  showWarn() {
    this.messageService.add({ severity: 'warn', summary: 'Warn', detail: 'Message Content' });
  }

}
