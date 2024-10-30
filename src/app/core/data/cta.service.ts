import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CtaService {

  constructor() { }

  
}



export const estabelecimentosData = {
  estabelecimentos: [
      {
          codigo_cnes: 7676034,
          nome_fantasia: "UNIDADE BASICA DE SAUDE TRESIDELA II",
          codigo_municipio: 210360 // ID da cidade
      },
      {
          codigo_cnes: 7676035,
          nome_fantasia: "UNIDADE DE SAUDE CENTRAL",
          codigo_municipio: 210360 // ID da cidade
      },
      // Adicione mais unidades de saúde conforme necessário
  ]
};
