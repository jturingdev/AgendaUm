import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UbsMovel } from '../../../../../api/dashboard/appointments/ubs/movel/ubs-movel';

@Injectable({
  providedIn: 'root'
})
export class UbsMovelService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/movel/ubs-movel-small.json')
   .toPromise()
   .then(res => res.data as UbsMovel[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/movel/ubs-movel.json')
   .toPromise()
   .then(res => res.data as UbsMovel[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/ubs/movel/ubs-mixed.json')
   .toPromise()
   .then(res => res.data as UbsMovel[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/movel/ubs-movel-ordes-small.json')
   .toPromise()
   .then(res => res.data as UbsMovel[])
   .then(data => data);
}
}
