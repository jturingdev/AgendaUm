import { Component, Input, TemplateRef } from '@angular/core';
import { RegisterService } from '../../../../../core/services/register.service';
import { ImportsModule } from '../../../../../imports';

@Component({
  selector: 'app-step4',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './step4.component.html',
  styleUrl: './step4.component.scss'
})
export class Step4Component {
  active: number = 4;
  stepData: any = {};
  @Input() headerTemplate!: TemplateRef<any>;
  @Input() contentTemplate!: TemplateRef<any>;

  constructor(private registrationService: RegisterService) {
    // Carrega os dados armazenados para este passo, se existirem
    this.stepData = this.registrationService.getStepData(1) || {};
  }

  // Função chamada quando o usuário avança para o próximo passo
  nextStep() {
    // Salva os dados atuais no serviço
    this.registrationService.setStepData(1, this.stepData);
    // Avança para o próximo passo
    // Código para avançar, por exemplo, mudar o valor de uma variável ou chamar uma função no componente pai
  }
}
