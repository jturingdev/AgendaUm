import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Appointment } from '../../api/appointment';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {

  constructor(private http: HttpClient) { }

   // Método para obter uma lista reduzida de usuários
   getAppointmentsSmall(){
    return this.http.get<any>('assets/data/dashboard/appointment/appointments-small.json')
    .toPromise()
    .then(res => res.data as Appointment[])
    .then(data => data);
    
}

// Método para obter uma lista completa de usuários
getAppointments(){
    return this.http.get<any>('assets/data/dashboard/appointment/appointments.json')
    .toPromise()
    .then(res => res.data as Appointment[])
    .then(data => data);
    
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
    return this.http.get<any>('assets/data/dashboard/apointment/appointments-mixed.json')
    .toPromise()
    .then(res => res.data as Appointment[])
    .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
    return this.http.get<any>('assets/data/dashboard/appointment/appointments-ordes-small.json')
    .toPromise()
    .then(res => res.data as Appointment[])
    .then(data => data);
}




}
