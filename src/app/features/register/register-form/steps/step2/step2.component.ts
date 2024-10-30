import { Component, Input, TemplateRef } from '@angular/core';
import { RegisterService } from '../../../../../core/services/register.service';
import { ImportsModule } from '../../../../../imports';

@Component({
  selector: 'app-step2',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './step2.component.html',
  styleUrl: './step2.component.scss'
})
export class Step2Component {
  @Input() headerTemplate!: TemplateRef<any>;
  @Input() contentTemplate!: TemplateRef<any>;

  active: number = 0;

  option1: boolean | undefined = false;

  option2: boolean | undefined = false;

  option3: boolean | undefined = false;

  option4: boolean | undefined = false;

  option5: boolean | undefined = false;

  option6: boolean | undefined = false;

  option7: boolean | undefined = false;

  option8: boolean | undefined = false;

  option9: boolean | undefined = false;

  option10: boolean | undefined = false;
  stepData: any = {};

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
