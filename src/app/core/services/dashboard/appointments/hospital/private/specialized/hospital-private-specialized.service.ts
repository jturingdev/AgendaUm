import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HospitalPrivateSpecialized } from '../../../../../../api/dashboard/appointments/hospital/private/especializado/hospital-private-specialized';

@Injectable({
  providedIn: 'root'
})
export class HospitalPrivateSpecializedService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/private/especialized/hospital-private-speclialized-small.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateSpecialized[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/private/especialized/hospital-private-specialized.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateSpecialized[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/hospital/private/especialized/hospital-private-specialized-mixed.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateSpecialized[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/private/especializado/hospital-private-specialized-ordes-small.json')
   .toPromise()
   .then(res => res.data as HospitalPrivateSpecialized[])
   .then(data => data);
}
}
