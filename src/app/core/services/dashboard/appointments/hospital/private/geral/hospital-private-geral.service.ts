import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HospitalPrivateGeral } from '../../../../../../api/dashboard/appointments/hospital/private/geral/hospital-private-geral';

@Injectable({
  providedIn: 'root'
})
export class HospitalPrivateGeralService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/private/geral/hospital-private-geral-small.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateGeral[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/private/geral/hospital-private-geral.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateGeral[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/hospital/private/geral/hospital-private-geral-mixed.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateGeral[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/private/geral/hospital-private-ordes-small.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateGeral[])
   .then(data => data);
}
}
