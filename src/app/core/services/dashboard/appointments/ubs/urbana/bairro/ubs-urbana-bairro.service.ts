import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { UbsUrbanaBairro } from '../../../../../../api/dashboard/appointments/ubs/urbana/bairro/ubs-urbana-bairro';

@Injectable({
  providedIn: 'root'
})
export class UbsUrbanaBairroService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urbana/bairro/ubs-urbana-bairro-small.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaBairro[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urbana/bairro/ubs-urbana-bairro.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaBairro[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/ubs/urbana/bairro/ubs-urbana-bairro-mixed.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaBairro[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urbana/bairro/ubs-urbana-bairro-ordes-small.json')
   .toPromise()
   .then(res => res.data as UbsUrbanaBairro[])
   .then(data => data);
}
}
