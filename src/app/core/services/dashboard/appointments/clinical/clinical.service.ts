import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Clinical } from '../../../../api/dashboard/appointments/clinical/clinical';

@Injectable({
  providedIn: 'root'
})
export class ClinicalService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/clinica/appointments-small.json')
   .toPromise()
   .then(res => res.data as Clinical[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/clinica/clinica.json')
   .toPromise()
   .then(res => res.data as Clinical[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/clinica/clinica-mixed.json')
   .toPromise()
   .then(res => res.data as Clinical[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/clinica/clinica-ordes-small.json')
   .toPromise()
   .then(res => res.data as Clinical[])
   .then(data => data);
}
}
