import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HospitalPublicGeral } from '../../../../../../api/dashboard/appointments/hospital/public/geral/hospital-public-geral';

@Injectable({
  providedIn: 'root'
})
export class HospitalPublicGeralService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/public/geral/hospital-public-geral-small.json')
   .toPromise()
   .then(res => res.data as HospitalPublicGeral[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/public/geral/hospital-public-geral.json')
   .toPromise()
   .then(res => res.data as HospitalPublicGeral[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/hospital/public/geral/hospital-public-mixed.json')
   .toPromise()
   .then(res => res.data as HospitalPublicGeral[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/public/geral/hospital-public-ordes-small.json')
   .toPromise()
   .then(res => res.data as HospitalPublicGeral[])
   .then(data => data);
}
}
