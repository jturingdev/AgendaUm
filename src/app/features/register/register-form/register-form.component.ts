import { ChangeDetectorRef, Component, EventEmitter, OnInit, Output,  } from '@angular/core';
import { ImportsModule } from '../../../imports';
import { RegisterService } from '../../../core/services/register.service';
import { Step1Component } from "./steps/step1/step1.component";
import { Step2Component } from "./steps/step2/step2.component";
import { Step3Component } from "./steps/step3/step3.component";
import { Step4Component } from "./steps/step4/step4.component";
import { AbstractControl, FormArray, FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NodeService } from '../../../core/services/node.service';
import { CascadeselectComponent } from './cascadeselect/cascadeselect.component';
import { MessageService, SelectItem,} from 'primeng/api';
import { FormDataService } from '../../../core/data/form-data.service';
import { InputNumberModule } from 'primeng/inputnumber';
import { IndexeddbService } from '../../../core/services/indexeddb.service';
import { InputMaskModule } from 'primeng/inputmask';
import { Router } from '@angular/router';
import { CitiesService } from '../../../core/data/form/cities.service';
import { StatesService } from '../../../core/data/form/states.service';

interface Tipo {
  name: string;
  code: string;
}

interface City {
  name: string;
  code: string;
}

interface Options {
  name: string;
  code: string;
}

@Component({
  selector: 'app-register-form',
  standalone: true,
  imports: [ImportsModule, InputMaskModule, InputNumberModule, Step1Component, ReactiveFormsModule, Step2Component, Step3Component, Step4Component, CascadeselectComponent],
  providers: [RegisterService, NodeService, ReactiveFormsModule, CascadeselectComponent, FormDataService, MessageService, IndexeddbService],
  templateUrl: './register-form.component.html',
  styles: [
    `
    .p-stepper {
        flex-basis: 50rem;
    } 
    `
],
  styleUrl: './register-form.component.scss'
  
})
export class RegisterFormComponent implements OnInit{
  stepData: any = {};
  active: number = 0;
  name: string  = '';
  email: string  = '';
  password: string  = '';
  confirmPassword: string  = '';
  codeauth : number  = 0;
  tipos: Tipo[] | undefined;
  selectedtipo: Tipo | undefined;
  valRadio: string = '';
  valSelect1: string = "";
  valSelect2: string = "";
  unidades: any[] = [];
  complex: any[] = [];
  selectedUnit: string | undefined;
  selectedOption: string | undefined;
  selectedSubUnit: string | undefined;
  selectedSubSubUnit: string | undefined;
  selectedState: any = null;
  selectedCity: any = null;
  cities: City[] | undefined;
  selectedData: any;
  value : any;
  nome_unidade: string = '';
  coderegister: number | null | undefined = null;
  address: string = '';
  zip: string | undefined;
  phone: string | undefined;
  leitos: number = 0;
  emailbussiness: string = '';
  consultorios: number = 0;
  salas : number = 0;
  medicos : number = 0;
  enfermeiros : number = 0;
  fisioterapeutas : number = 0;
  nutricionistas : number = 0;
  farmaceutico : number = 0;
  ambulancias : number = 0;
  laboratorios : number = 0;
  alvara: number = 0;
  inscricao: number = 0;
  certificado: number = 0;
  planemergencia : number = 0;
  planos : number = 0;
  options: Options[] | undefined;
  cadeirantes : number = 0;
  taxocupation : number = 0;
  timeattendence : number = 0;
  timeinout : number = 0;
  nameuser : string = '';
  taxinfec : number = 0;
  form!: FormGroup;
  deficientes : number = 0;
  currentStep: any;
  selectedDepartments: string[] = [];
  selectedSpecialties: string[] = [];
  selectedEquipaments: string[] = [];
  equipamentsOptions: { label: string; value: string }[];
  temporaryData: any = {};
  visible: boolean = false;
  date3: Date | undefined;
  date4: Date | undefined;

  

  constructor(private registrationService: RegisterService,
  private indexedDbService: IndexeddbService, 
  private cdr: ChangeDetectorRef, 
  private fb: FormBuilder, 
  private formDataService: FormDataService, 
  private nodeService: NodeService,
  private citie : CitiesService,
  private state: StatesService,
  private messageService: MessageService,
  private router: Router) {
    // Carrega os dados armazenados para este passo, se existirem
    this.stepData = this.registrationService.getStepData(1) || {};
    this.formDataService.tipos;
    this.formDataService.selectedtipo;
    this.formDataService.unidades;
    this.initForm();
    this.equipamentsOptions = [
      { label: 'Estetoscópio', value: 'stethoscope' },
      { label: 'Esfigmomanômetro', value: 'sphygmomanometer' },
      { label: 'Termômetro', value: 'thermometer' },
      { label: 'Glicosímetro', value: 'glucometer' },
      { label: 'Nebulizador', value: 'nebulizer' },
      { label: 'Desfibrilador', value: 'defibrillator' },
      { label: 'Seringa', value: 'syringe' },
      { label: 'Escalpelo', value: 'scalpel' },
      { label: 'Bandagens', value: 'bandages' },
      { label: 'Kit de Primeiros Socorros', value: 'firstAidKit' },
      { label: 'Máquina de Raios-X', value: 'xrayMachine' },
      { label: 'Ultrassom', value: 'ultrasound' },
      { label: 'Monitor de Pressão Arterial', value: 'bloodPressureMonitor' },
      { label: 'Bomba de Infusão', value: 'infusionPump' },
      { label: 'Monitor de Paciente', value: 'patientMonitor' },
      { label: 'Cilindro de Oxigênio', value: 'oxygenCylinder' },
      { label: 'Cadeira de Rodas', value: 'wheelchair' },
      { label: 'Macas', value: 'stretchers' },
      { label: 'Máquina de ECG', value: 'ecgMachine' },
      { label: 'Aspirador', value: 'suctionMachine' },
      { label: 'Cama Hospitalar', value: 'hospitalBed' },
      { label: 'Armário Médico', value: 'medicalCabinet' }
    ];
  }
  
  @Output() nextCallback: EventEmitter<void> = new EventEmitter<void>();

ngOnInit() {
  this.loadInitialData();
  this.options = [
    { name: 'Sim', code: 's' },
    { name: 'Não', code: 'n' },
];
console.log(this.form);
console.log('Tipos:', this.tipos);
console.log('Unidades:', this.unidades);
console.log('Formulário:', this.form);
this.addHorario(); // Adiciona um horário padrão ao iniciar

this.form = this.fb.group({
  horarios: this.fb.array([this.createHorario()]), // Cria um horário padrão
  feriados: this.fb.array([]) // Array de feriados vazio inicialmente
});
this.form.get('plantaoSection.plantaoTermino')!.setValidators([
  Validators.required,
  this.validatePlantaoTermino.bind(this)
]);
this.form.get('plantaoSection.plantaoTermino')!.updateValueAndValidity();


}

onSelect(event: any) {
  this.selectedData = event.value;
  this.formDataService.setSelectedData(this.selectedData);
}

goToNextStep() {
  if (this.form.valid) {
    this.currentStep++;
    this.cdr.detectChanges(); // Força a detecção de mudanças
  }
}

  // Método para persistência temporária
  // Persistência temporária usando IndexedDB
  saveTemporarily() {
    if (this.form.valid) {
      this.temporaryData = { ...this.form.value }; // Salva os dados do formulário temporariamente
      console.log('Dados temporários salvos:', this.temporaryData);
      this.indexedDbService.saveTemporaryData(this.form.value);
    } else {
      this.markFormAsTouched();
      console.warn('Formulário inválido. Corrija os erros antes de salvar.');
    }
  }

  // Método para persistência em banco de dados
  // Persistência no banco de dados
  saveToDatabase() {
    if (this.form.valid) {
      // Suponha que você tenha um serviço para gerenciar chamadas ao banco de dados
      // this.yourService.saveData(this.form.value).subscribe(response => {
      //   console.log('Dados salvos no banco de dados:', response);
      // });
    } else {
      this.markFormAsTouched();
      console.warn('Formulário inválido. Corrija os erros antes de salvar.');
    }
  }

    // Método para verificar se um campo é inválido e se foi tocado ou alterado
    isFieldInvalid(fieldName: string): boolean {
      const control = this.form.get(fieldName);
      return control ? control.invalid && (control.dirty || control.touched) : false;
    }

      // Marca todos os campos do formulário como "touched" para exibir erros
  private markFormAsTouched() {
    Object.keys(this.form.controls).forEach(field => {
      const control = this.form.get(field);
      if (control) {
        control.markAsTouched({ onlySelf: true });
      }
    });
  }

  // Submissão final do formulário
  onSubmit() {
    if (this.form.valid) {
      console.log(this.form.value);

      // Persistir dados temporariamente, se necessário
      this.indexedDbService.saveTemporaryData(this.form.value);

      // Atribuir automaticamente o papel de gestor ao usuário
      this.assignRole('gestor');

      // Salvar no banco de dados após a confirmação
      this.saveToDatabase();

      // Após salvar no banco, redirecionar para a página do dashboard
      this.router.navigate(['/dashboard']);
      
      // Emitir evento de conclusão, se necessário
      this.nextCallback.emit();
    } else {
      this.markFormAsTouched();
      console.warn('Formulário inválido. Corrija os erros antes de enviar.');
    }
  }

  // Método para atribuir o papel ao usuário
  assignRole(role: string) {
    // Atribuição de papel (ajuste conforme a lógica do seu sistema)
    this.form.patchValue({ userRole: role });
    console.log('Papel atribuído:', role);
  }

private loadInitialData() {
  this.formDataService.loadData().subscribe(data => {
    this.formDataService.tipos = data.tipos;
   // this.formDataService.selectedtipo = data.selectedtipo;
    this.formDataService.unidades = data.unidades;
    this.formDataService.complex = data.complex;
    this.citie.cities =  data.cities;
    this.selectedtipo = this.formDataService.selectedtipo;
    this.selectedUnit = this.formDataService.selectedUnit;
  });
}

/*************  ✨ Codeium Command ⭐  *************/
  /**
   * Exibe o diálogo de confirmação antes de enviar o formulário.
   */
/******  a9493953-1e36-4606-bdc0-c6a92f12ad2e  *******/
showDialog() {
  this.visible = true;
}
  

toggleSubUnit() {
  const selectedUnit = this.form.get('selectedUnit')?.value; // Alterado para 'selectedUnit'
  const options = this.subUnitOptions[selectedUnit]?.subUnit;
  console.log (selectedUnit, options);

  if (!options || options.length === 0) {
    this.form.get('selectedSubUnit')?.setValue(undefined); // Limpa sub-unidade também
    this.form.get('selectedsubSubUnit')?.setValue(undefined); // Limpa sub-subunidade também
  } else {
    const currentSubUnit = this.form.get('selectedSubUnit')?.value; // Alterado para 'selectedSubUnit'
    const newSubUnit = currentSubUnit && options.some(option => option.value === currentSubUnit) 
      ? currentSubUnit 
      : options[0].value;

    this.form.get('selectedSubUnit')?.setValue(newSubUnit); // Atualiza sub-unidade
    this.toggleSubSubUnit(); // Chama para atualizar as sub-subunidades
  }
}

// Método para alternar a visibilidade das sub-subunidades
toggleSubSubUnit() {
  const selectedSubUnit = this.form.get('selectedSubUnit')?.value; // Alterado para 'selectedSubUnit'
  const selectedUnit = this.form.get('selectedUnit')?.value; // Adicionado para referência
  const subSubOptions = this.subUnitOptions[selectedUnit]?.subSubUnit?.[selectedSubUnit];
  console.log ( selectedSubUnit, selectedUnit, subSubOptions);

  if (!subSubOptions || subSubOptions.length === 0) {
    this.form.get('selectedsubSubUnit')?.setValue(undefined); // Limpa sub-subunidade se não houver opções
  } else {
    const currentSubSubUnit = this.form.get('selectedsubSubUnit')?.value; // Alterado para 'selectedsubSubUnit'
    const newSubSubUnit = currentSubSubUnit && subSubOptions.some(option => option.value === currentSubSubUnit) 
      ? currentSubSubUnit 
      : subSubOptions[0].value;

    this.form.get('selectedsubSubUnit')?.setValue(newSubSubUnit); // Atualiza sub-subunidade
  }
}

especialidadesDisponiveis = [
  { label: 'Pediatria', value: 'pediatria' },
  { label: 'Clínica Geral', value: 'clinica_geral' },
  { label: 'Dermatologia', value: 'dermatologia' },
  { label: 'Ginecologia', value: 'ginecologia' },
  // Adicione mais especialidades conforme necessário
];


// Configurações do SelectButton para unidades
unitButtons: SelectItem[] = [
  { label: 'Hospital', value: 'hospital' },
  { label: 'UNIDADE BÁSICA DE SAÚDE', value: 'postoSaude' },
  { label: 'Clínica', value: 'clinica' },
  { label: 'UPA', value: 'upa' },
];

// Configurações do SelectButton para subunidades e sub-subunidades
subUnitOptions: { 
  [key: string]: { 
    subUnit: SelectItem[], 
    subSubUnit?: { [key: string]: SelectItem[] } 
  } 
} = {
  hospital: {
    subUnit: [
      { label: 'Geral', value: 'geral' },
      { label: 'Especializado', value: 'especializado' },
    ],
    subSubUnit: {
      especializado: [
        { label: 'Cardiológico', value: 'especializado_cardiologico' },
        { label: 'Neurológico', value: 'especializado_neurologico' },
        { label: 'Gastrologico', value: 'especializado_gastrologico' },
        { label: 'Traumatologico', value: 'especializado_traumatologico' },
        { label: 'Ortopedico', value: 'especializado_ortopedico' },
        { label: 'Cirurgico', value: 'especializado_cirurgico' },
        { label: 'Oftalmologico', value: 'especializado_oftalmologico' },
        { label: 'Dermatologico', value: 'especializado_dermatologico' },
        { label: 'Ginecologico', value: 'especializado_ginecologico' },
        { label: 'Otorrinolaringologico', value: 'especializado_otorrinolaringologico' },
        { label: 'Pediatria', value: 'especializado_pediatria' },
        { label: 'Pneumologico', value: 'especializado_pneumologico' },
        { label: 'Oncologico', value: 'especializado_oncologico' },
        { label: 'Nutrologico', value: 'especializado_nutrologico' },
        { label: 'Reumatologico', value: 'especializado_reumatologico' },
        { label: 'Endocrinologico', value: 'especializado_endocrinologico' },
        { label: 'Hematologico', value: 'especializado_hematologico' },
        { label: 'Fisioterapico', value: 'especializado_fisioterapico' },
        { label: 'Urologico', value: 'especializado_urologico' },
      ]
    }
  },
  postoSaude: {
    subUnit: [
      { label: 'Urbano', value: 'posto_a' },
      { label: 'Rural', value: 'posto_b' },
      { label: 'Móvel', value: 'posto_c' },
    ],
    subSubUnit: {
      posto_a: [
        { label: 'Central', value: 'posto_a_central' },
        { label: 'Bairro', value: 'posto_a_bairro' },
        { label: 'Especializado', value: 'posto_a_especializado' },
      ],
      posto_b: [
        { label: 'Comunidade', value: 'posto_b_comunidade' },
        { label: 'Familiar', value: 'posto_b_familiar' },
        { label: 'Indígena', value: 'posto_b_indigena' },
      ],
      posto_c: [
        { label: 'Móvel Urbano', value: 'posto_c_movel_urbano' },
        { label: 'Móvel Rural', value: 'posto_c_movel_rural' },
      ]
    }
  },
  clinica: {
    subUnit: [
      { label: 'Clínica A', value: 'clinica_a' },
      { label: 'Clínica B', value: 'clinica_b' },
    ],
    subSubUnit: {
      clinica_a: [
        { label: 'Dermatológica', value: 'clinica_a_dermatologica' },
        { label: 'Pediátrica', value: 'clinica_a_pediatrica' },
      ],
      clinica_b: [
        { label: 'Odontológica', value: 'clinica_b_odontologica' },
        { label: 'Oftalmológica', value: 'clinica_b_oftalmologica' },
      ]
    }
  },
  upa: {
    subUnit: [],
    // UPA não tem subunidades ou sub-subunidades
  },
};


states: any[] = [
  { name: 'Acre', code: 'AC' },
  { name: 'Alagoas', code: 'AL' },
  { name: 'Amapá', code: 'AP' },
  { name: 'Amazonas', code: 'AM' },
  { name: 'Bahia', code: 'BA' },
  { name: 'Ceará', code: 'CE' },
  { name: 'Distrito Federal', code: 'DF' },
  { name: 'Espírito Santo', code: 'ES' },
  { name: 'Goiás', code: 'GO' },
  { name: 'Maranhão', code: 'MA' },
  { name: 'Mato Grosso', code: 'MT' },
  { name: 'Mato Grosso do Sul', code: 'MS' },
  { name: 'Minas Gerais', code: 'MG' },
  { name: 'Pará', code: 'PA' },
  { name: 'Paraíba', code: 'PB' },
  { name: 'Paraná', code: 'PR' },
  { name: 'Pernambuco', code: 'PE' },
  { name: 'Piauí', code: 'PI' },
  { name: 'Rio de Janeiro', code: 'RJ' },
  { name: 'Rio Grande do Norte', code: 'RN' },
  { name: 'Rio Grande do Sul', code: 'RS' },
  { name: 'Rondônia', code: 'RO' },
  { name: 'Roraima', code: 'RR' },
  { name: 'Santa Catarina', code: 'SC' },
  { name: 'São Paulo', code: 'SP' },
  { name: 'Sergipe', code: 'SE' },
  { name: 'Tocantins', code: 'TO' }
];

departments = [
  { label: 'Emergência', value: 'emergency' },
  { label: 'UTI (Unidade de Terapia Intensiva)', value: 'intensiveCare' },
  { label: 'Radiologia', value: 'radiology' },
  { label: 'Fisioterapia', value: 'physicalTherapy' },
  { label: 'Nutrição e Dietética', value: 'nutrition' },
  { label: 'Farmácia', value: 'pharmacy' },
  { label: 'Laboratório de Análises Clínicas', value: 'laboratory' },
  { label: 'Cirurgia Geral', value: 'surgery' }
];

specialties = [
  { label: 'Pediatria', value: 'pediatrics' },
  { label: 'Ortopedia', value: 'orthopedics' },
  { label: 'Cardiologia', value: 'cardiology' },
  { label: 'Neurologia', value: 'neurology' },
  { label: 'Oncologia', value: 'oncology' },
  { label: 'Ginecologia e Obstetrícia', value: 'gynecology' },
  { label: 'Dermatologia', value: 'dermatology' },
  { label: 'Oftalmologia', value: 'ophthalmology' },
  { label: 'Odontologia', value: 'dentistry' },
  { label: 'Psiquiatria', value: 'psychiatry' },
  { label: 'Traumatologia', value: 'trauma' },
  { label: 'Nefrologia', value: 'nephrology' },
  { label: 'Gastroenterologia', value: 'gastroenterology' },
  { label: 'Endocrinologia', value: 'endocrinology' },
  { label: 'Urologia', value: 'urology' },
  { label: 'Reumatologia', value: 'rheumatology' },
  { label: 'Pneumologia', value: 'pulmonology' },
  { label: 'Hematologia', value: 'hematology' },
  { label: 'Doenças Infecciosas', value: 'infectiousDiseases' },
  { label: 'Otorrinolaringologia', value: 'otolaryngology' },
  { label: 'Gerenciamento da Dor', value: 'painManagement' },
  { label: 'Alergologia e Imunologia', value: 'allergology' },
  { label: 'Geriatria', value: 'geriatrics' },
  { label: 'Cirurgia Plástica', value: 'plasticSurgery' }
];

equipaments = [
  { label: 'Estetoscópio', value: 'stethoscope' },
  { label: 'Esfigmomanômetro', value: 'sphygmomanometer' },
  { label: 'Termômetro', value: 'thermometer' },
  { label: 'Glicosímetro', value: 'glucometer' },
  { label: 'Nebulizador', value: 'nebulizer' },
  { label: 'Desfibrilador', value: 'defibrillator' },
  { label: 'Seringa', value: 'syringe' },
  { label: 'Escalpelo', value: 'scalpel' },
  { label: 'Bandagens', value: 'bandages' },
  { label: 'Kit de Primeiros Socorros', value: 'firstAidKit' },
  { label: 'Máquina de Raios-X', value: 'xrayMachine' },
  { label: 'Ultrassom', value: 'ultrasound' },
  { label: 'Monitor de Pressão Arterial', value: 'bloodPressureMonitor' },
  { label: 'Bomba de Infusão', value: 'infusionPump' },
  { label: 'Monitor de Paciente', value: 'patientMonitor' },
  { label: 'Cilindro de Oxigênio', value: 'oxygenCylinder' },
  { label: 'Cadeira de Rodas', value: 'wheelchair' },
  { label: 'Macas', value: 'stretchers' },
  { label: 'Máquina de ECG', value: 'ecgMachine' },
  { label: 'Aspirador', value: 'suctionMachine' },
  { label: 'Cama Hospitalar', value: 'hospitalBed' },
  { label: 'Armário Médico', value: 'medicalCabinet' }
];

    emergency: boolean | undefined = false;
    intensiveCare: boolean | undefined = false;
    pediatrics: boolean | undefined = false;
    orthopedics: boolean | undefined = false;
    cardiology: boolean | undefined = false;
    neurology: boolean | undefined = false;
    oncology: boolean | undefined = false;
    gynecology: boolean | undefined = false;
    dermatology: boolean | undefined = false;
    ophthalmology: boolean | undefined = false;
    dentistry: boolean | undefined = false;
    psychiatry: boolean | undefined = false;
    radiology: boolean | undefined = false;
    physicalTherapy: boolean | undefined = false;
    nutrition: boolean | undefined = false;
    pharmacy: boolean | undefined = false;
    laboratory: boolean | undefined = false;
    surgery: boolean | undefined = false;
    trauma: boolean | undefined = false;
    nephrology: boolean | undefined = false;
    gastroenterology: boolean | undefined = false;
    endocrinology: boolean | undefined = false;
    urology: boolean | undefined = false;
    rheumatology: boolean | undefined = false;
    pulmonology: boolean | undefined = false;
    hematology: boolean | undefined = false;
    infectiousDiseases: boolean | undefined = false;
    otolaryngology: boolean | undefined = false;
    painManagement: boolean | undefined = false;
    allergology: boolean | undefined = false;
    geriatrics: boolean | undefined = false;
    plasticSurgery: boolean | undefined = false;
    
     // Variáveis para os equipamentos da unidade de saúde
  stethoscope: boolean = false; // Estetoscópio
  sphygmomanometer: boolean = false; // Esfigmomanômetro
  thermometer: boolean = false; // Termômetro
  glucometer: boolean = false; // Glicosímetro
  nebulizer: boolean = false; // Nebulizador
  defibrillator: boolean = false; // Desfibrilador
  syringe: boolean = false; // Seringa
  scalpel: boolean = false; // Escalpelo
  bandages: boolean = false; // Bandagens
  firstAidKit: boolean = false; // Kit de Primeiros Socorros
  xrayMachine: boolean = false; // Máquina de Raios-X
  ultrasound: boolean = false; // Ultrassom
  bloodPressureMonitor: boolean = false; // Monitor de Pressão Arterial
  infusionPump: boolean = false; // Bomba de Infusão
  patientMonitor: boolean = false; // Monitor de Paciente
  oxygenCylinder: boolean = false; // Cilindro de Oxigênio
  wheelchair: boolean = false; // Cadeira de Rodas
  stretchers: boolean = false; // Macas
  ecgMachine: boolean = false; // Máquina de ECG
  suctionMachine: boolean = false; // Aspirador
  hospitalBed: boolean = false; // Cama Hospitalar
  medicalCabinet: boolean = false; // Armário Médico

  private initForm() {
    this.form = this.fb.group({
      selectedNodes: new FormControl(),
      selectedUnit: new FormControl( null, Validators.required),
      text: new FormControl<string | null>(null),
      selectedCity: new FormControl<City | null>(null),
      value: new FormControl(),
      selectedOption: new FormControl( null, Validators.required),
      nome_unidade: [ '', [Validators.required, Validators.minLength(8)]],
      coderegister: new FormControl('', Validators.required),
      zip : new FormControl('', Validators.required, ),
      emailbussiness : new FormControl('', [Validators.required, Validators.email]),
      phone: ['', [Validators.required, Validators.pattern('^\\+?[1-9]\\d{1,14}$')]],
      address : new FormControl('', Validators.required),
      salas : new FormControl('', Validators.required),
      consultorios : new FormControl( '', Validators.required),
      leitos : new FormControl( '', Validators.required),
      medicos : new FormControl( '', Validators.required),
      enfermeiros : new FormControl( '', Validators.required),
      fisioterapeutas : new FormControl( ),
      farmaceutico : new FormControl(),
      nutricionistas : new FormControl(),
      ambulancias : new FormControl(),
      laboratorios : new FormControl(),
      alvara : new FormControl(),
      inscricao : new FormControl(),
      certificado : new FormControl(),
      planemergencia : new FormControl(),
      planos : new FormControl(),
      cadeirantes : new FormControl(),
      deficientes : new FormControl(),
      selectedState: new FormControl( null, Validators.required),
      selectedSubUnit: new FormControl( null, Validators.required),
      selectedsubSubUnit: new FormControl( null, Validators.required),
      timeattendence : new FormControl(),
      timeinout : new FormControl(),
      taxinfec : new FormControl(),
      taxkidation : new FormControl(),
      codeauth : new FormControl( '', Validators.required),
      confirmPassword : new FormControl( '', Validators.required),
      password: ['', [Validators.required, Validators.minLength(8)]],
      email : new FormControl( '', Validators.required),  
      nameuser : new FormControl( '', Validators.required),
      selectedDepartments : new FormControl( null, Validators.required),
      selectedSpecialties : new FormControl( null, Validators.required),
      selectedEquipaments : new FormControl( null, Validators.required),
      equipamentsOptions : new FormControl( null, Validators.required),
      username : new FormControl( '', Validators.required),

      equipaments: [[]],
      emergency: [false],
      intensiveCare: [false],
      radiology: [false],
      physicalTherapy: [false],
      nutrition: [false],
      pharmacy: [false],
      laboratory: [false],
      surgery: [false],
      pediatrics: [false],
      orthopedics: [false],
      cardiology: [false],
      neurology: [false],
      oncology: [false],
      gynecology: [false],
      dermatology: [false],
      ophthalmology: [false],
      dentistry: [false],
      psychiatry: [false],
      trauma: [false],
      nephrology: [false],
      gastroenterology: [false],
      endocrinology: [false],
      urology: [false],
      rheumatology: [false],
      pulmonology: [false],
      hematology: [false],
      infectiousDiseases: [false],
      otolaryngology: [false],
      painManagement: [false],
      allergology: [false],
      geriatrics: [false],
      plasticSurgery: [false],// FormControl para as especialidades
      horarios: this.fb.array([]), 
      feriados: this.fb.array([]),
      especialidades: this.fb.array([]),
     
      // adicione outros controles aqui
    });
  }
  diasSemana = [
    { label: 'Domingo', value: 'Domingo' },
    { label: 'Segunda-feira', value: 'Segunda-feira' },
    { label: 'Terça-feira', value: 'Terça-feira' },
    { label: 'Quarta-feira', value: 'Quarta-feira' },
    { label: 'Quinta-feira', value: 'Quinta-feira' },
    { label: 'Sexta-feira', value: 'Sexta-feira' },
    { label: 'Sábado', value: 'Sábado' }
  ];
  

// Getters para acesso facilitado aos arrays de horários e feriados
get horarios(): FormArray {
  return this.form.get('horarios') as FormArray; // Retorna o FormArray 'horarios' do formulário
}

get feriados(): FormArray {
  return this.form.get('feriados') as FormArray; // Retorna o FormArray 'feriados' do formulário
}

// Métodos para gerenciar horários

/**
 * Adiciona um novo horário ao FormArray de horários.
 * Cada horário contém detalhes sobre o dia da semana, horário de abertura,
 * horário de fechamento, se atende 24h, especialidades e turno.
 */
// Métodos para adicionar novos horários, feriados e especialidades
addHorario() {
  const horario = this.createHorario(); // Garante que uma nova instância é criada
  this.horarios.push(horario);
}

/**
 * Remove um horário do FormArray de horários, se houver mais de um horário presente.
 * @param index - Índice do horário a ser removido.
 */
removeHorario(index: number): void {
  if (this.horarios.length > 1) {
    this.horarios.removeAt(index); // Remove o horário no índice especificado
  }
}


/**
 * Cria um novo grupo de formulário para um horário.
 * @returns FormGroup - O grupo de formulário criado.
 */

createHorario(): FormGroup {
  return this.fb.group({
    diaSemana: [''],
    horaAbertura: [''],
    horaFechamento: [''],
    atendimento24h: [false],
    plantaoSection: this.fb.group({
      plantaoInicio: [''],
      plantaoTermino: ['']
    }),
    especialidades: this.fb.array([this.createEspecialidade()]), // Inicializa com uma especialidade
    turno: ['']
  });
}

/**
 * Cria um novo grupo de formulário para uma especialidade.
 * @returns FormGroup - O grupo de formulário criado para a especialidade.
 */
createEspecialidade(): FormGroup {
  return this.fb.group({
    especialidade: ['', Validators.required], // Campo obrigatório para a especialidade
    turno: ['', Validators.required] // Campo obrigatório para o turno
  });
}
validatePlantaoTermino(control: AbstractControl): { [key: string]: boolean } | null {
  const inicio = this.form.get('plantaoSection.plantaoInicio')?.value;
  const termino = control.value;

  if (inicio && termino && new Date(termino) <= new Date(inicio)) {
    return { 'terminoInvalido': true }; // Retorna erro se o término não for válido
  }
  return null; // Se a validação passar
}


/**
 * Recupera o FormArray de especialidades de um horário específico.
 * @param index - Índice do horário desejado.
 * @returns FormArray - O FormArray de especialidades associado ao horário.
 */
getEspecialidades(index: number): FormArray {
  return (this.horarios.at(index) as FormGroup).get('especialidades') as FormArray; // Retorna o FormArray 'especialidades' do horário
}

/**
 * Adiciona uma nova especialidade ao horário especificado, 
 * limitando a um máximo de 10 especialidades.
 * @param horarioIndex - Índice do horário ao qual a especialidade será adicionada.
 */
addEspecialidade(horarioIndex: number): void {
  const especialidadesArray = this.getEspecialidades(horarioIndex); // Obtém o FormArray de especialidades do horário
  if (especialidadesArray.length < 10) { // Limita o número de especialidades a 10
    especialidadesArray.push(this.createEspecialidade()); // Adiciona uma nova especialidade
  }
}

/**
 * Remove uma especialidade de um horário específico.
 * @param horarioIndex - Índice do horário do qual a especialidade será removida.
 * @param especialidadeIndex - Índice da especialidade a ser removida.
 */
removeEspecialidade(horarioIndex: number, especialidadeIndex: number): void {
  const especialidadesArray = this.getEspecialidades(horarioIndex);
  if (especialidadesArray.length > 1) { // Garantir que haja sempre uma especialidade
    especialidadesArray.removeAt(especialidadeIndex);
  }
}

// Adiciona um novo feriado ao FormArray de feriados
addFeriado(): void {
  this.feriados.push(this.fb.control('')); // Adiciona um novo controle vazio para o feriado
}

/**
 * Manipula a mudança do dia da semana, permitindo ações específicas 
 * que podem estar ligadas às especialidades do horário.
 * @param index - Índice do horário que teve o dia da semana alterado.
 */
onDiaSemanaChange(index: number): void {
  // Lógica para vincular especialidades aos horários pode ser implementada aqui
}

/**
 * Manipula a mudança na configuração de atendimento 24h.
 * Se ativado, define os horários de abertura e fechamento automaticamente.
 * @param index - Índice do horário que teve a configuração alterada.
 */
atendimento24hChange(index: number): void {
  const horario = this.horarios.at(index); // Obtém o horário correspondente ao índice
  if (horario.get('atendimento24h')?.value) {
    // Se atendimento 24H estiver ativado, define horários de abertura e fechamento
    horario.get('horaAbertura')?.setValue('00:00'); // Define hora de abertura para 00:00
    horario.get('horaFechamento')?.setValue('23:00'); // Define hora de fechamento para 23:00
  } else {
    // Se não estiver ativado, limpa os valores de horário
    horario.get('horaAbertura')?.setValue(''); // Limpa a hora de abertura
    horario.get('horaFechamento')?.setValue(''); // Limpa a hora de fechamento
  }
}

/**
 * Manipula a mudança na especialidade de um horário específico.
 * Registra a especialidade selecionada e pode incluir lógica adicional conforme necessário.
 * @param horarioIndex - Índice do horário que contém a especialidade.
 * @param especialidadeIndex - Índice da especialidade que foi alterada.
 */
onEspecialidadeChange(horarioIndex: number, especialidadeIndex: number): void {
  const especialidadeControl = this.getEspecialidades(horarioIndex).at(especialidadeIndex).get('especialidade'); // Obtém o controle da especialidade
  console.log('Especialidade selecionada:', especialidadeControl?.value); // Exibe a especialidade selecionada no console
  // Aqui você pode adicionar lógica específica para a especialidade, se necessário
  console.log('Especialidades disponíveis:', this.especialidadesDisponiveis); // Exibe as especialidades disponíveis
}

  

  turnos = [
    { label: 'Manhã', value: 'manha' },
    { label: 'Tarde', value: 'tarde' },
    { label: 'Ambos', value: 'ambos' }
  ];
  
}
