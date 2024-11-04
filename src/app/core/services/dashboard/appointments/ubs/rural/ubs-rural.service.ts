import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UbsRural } from '../../../../../api/dashboard/appointments/ubs/rural/ubs-rural';

@Injectable({
  providedIn: 'root'
})
export class UbsRuralService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/rural/ubs-rural-small.json')
   .toPromise()
   .then(res => res.data as UbsRural[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/rural/ubs-rural.json')
   .toPromise()
   .then(res => res.data as UbsRural[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/ubs/rural/ubs-mixed.json')
   .toPromise()
   .then(res => res.data as UbsRural[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/rural/ubs-rural-ordes-small.json')
   .toPromise()
   .then(res => res.data as UbsRural[])
   .then(data => data);
}
}
