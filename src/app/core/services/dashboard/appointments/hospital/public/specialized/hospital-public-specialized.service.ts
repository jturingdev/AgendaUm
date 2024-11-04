import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { HospitalPublicSpecialized } from '../../../../../../api/dashboard/appointments/hospital/public/especializado/hospital-public-specialized';

@Injectable({
  providedIn: 'root'
})
export class HospitalPublicSpecializedService {

  constructor(private http: HttpClient) { }

  // Método para obter uma lista reduzida de usuários
  getAppointmentsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/public/especialized/hospital-public-specialized-small.json')
   .toPromise()
   .then(res => res.data as HospitalPublicSpecialized[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getAppointments(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/public/especialized/hospital-public-specialized.json')
   .toPromise()
   .then(res => res.data as HospitalPublicSpecialized[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getAppointmentsMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/hospital/public/especialized/hospital-public-specialized-mixed.json')
   .toPromise()
   .then(res => res.data as HospitalPublicSpecialized[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getAppointmentsWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/hospital/public/especialized/hospital-public-specialized-ordes-small.json')
   .toPromise()
   .then(res => res.data as HospitalPublicSpecialized[])
   .then(data => data);
}
}
