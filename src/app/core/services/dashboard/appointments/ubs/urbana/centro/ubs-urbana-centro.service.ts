import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UbsUrbanaCentro } from '../../../../../../api/dashboard/appointments/ubs/urbana/centro/ubs-urbana-centro';

@Injectable({
  providedIn: 'root'
})
export class UbsUrbanaCentroService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urbana/centro/ubs-urbana-centro-small.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaCentro[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urbana/centro/ubs-urbana-centro.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaCentro[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/ubs/urbana/centro/ubs-urbana-centro-mixed.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaCentro[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urbana/centro/ubs-urbana-centro-ordes-small.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaCentro[])
   .then(data => data);
}
}
