import { Injectable } from '@angular/core';
import { SelectItem, SelectItemGroup } from 'primeng/api';


@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  private step1: any = {};

  private registrationData: any = {
    step1: {},
    step2: {},
    step3: {},
    step4: {}
  };

  setStep1Data(data: any) {
    this.setStep1Data = data;
  }

  getStep1Data() {
    return this.setStep1Data;
  }

  // Função para obter os dados de um passo específico
  getStepData(step: number): any {
    return this.registrationData[`step${step}`];
  }

  // Função para salvar ou atualizar os dados de um passo específico
  setStepData(step: number, data: any): void {
    this.registrationData[`step${step}`] = { ...data };
  }

  // Função para obter todos os dados combinados
  getAllData(): any {
    return this.registrationData;
  }

  // Função para resetar os dados do cadastro (opcional)
  resetData(): void {
    this.registrationData = {
      step1: {},
      step2: {},
      step3: {},
      step4: {}
    };
  }

  constructor() { 
  }
}
