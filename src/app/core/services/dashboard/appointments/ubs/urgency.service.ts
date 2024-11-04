import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Urgency } from '../../../../api/dashboard/appointments/ubs/urgency';

@Injectable({
  providedIn: 'root'
})
export class UrgencyService {
   private apiUrl = 'http://localhost:3000/save-urgency';
  constructor(private http: HttpClient) { }
  

  // Método para obter uma lista reduzida de usuários
  getUrgencysSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urgency/ubs-urgencys-small.json')
   .toPromise()
   .then(res => res.data as Urgency[])
   .then(data => data);
   
}

// Método para obter uma lista completa de usuários
getUrgencys(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urgency/urgencys.json')
   .toPromise()
   .then(res => res.data as Urgency[])
   .then(data => data);
   
}

// Método para obter uma lista mista de usuários (ex: combina diferentes tipos de usuários)
getUrgencysMixed(){
   return this.http.get<any>('assets/data/dashboard/apointment/ubs/urgency/urgencys-mixed.json')
   .toPromise()
   .then(res => res.data as Urgency[])
   .then(data => data);
}

// Método para obter uma lista reduzida de usuários com pedidos/solicitações (se necessário)
getUrgencysWithRequestsSmall(){
   return this.http.get<any>('assets/data/dashboard/appointment/ubs/urgency/ubs-urgencys-ordes-small.json')
   .toPromise()
   .then(res => res.data as Urgency[])
   .then(data => data);
}
saveUrgency(urgency: any) {
   return this.http.post(this.apiUrl, urgency);
 }
}
