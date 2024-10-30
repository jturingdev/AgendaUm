import { animate, style, transition, trigger } from '@angular/animations';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatError } from '@angular/material/form-field';
import { Calendar, CalendarModule } from 'primeng/calendar';
import { InputNumberModule } from 'primeng/inputnumber';
import { ImportsModule } from '../../../imports';
import { MessageService, SelectItem } from 'primeng/api';
import { IndexeddbService } from '../../../core/services/indexeddb.service';
import { MapComponent } from "./map/map.component";
import { Map } from 'ol';
import { CitiesService } from '../../../core/data/form/cities.service';
import { StatesService } from '../../../core/data/form/states.service';
import { FormDataService } from '../../../core/data/form-data.service';
import { EstabelecimentosDataService} from '../../../core/data/estabelecimentos-data.service';
import { estabelecimentosData } from '../../../core/data/estabelecimentos';
import { Router } from '@angular/router';

interface TreeNode {
  label: string;
  data?: any;
  children?: TreeNode[];
  expanded?: boolean;
  checked?: boolean;
}

interface City {
  name: string;
  code: string;
}

interface State {
  name: string;
  code: string
}

interface Professions {
  name: string;
  value: number;
}
type DayOfWeek = 'dom' | 'seg' | 'ter' | 'qua' | 'qui' | 'sex' | 'sab';
@Component({
  selector: 'app-agendamento',
  standalone: true,
  imports: [FormsModule,ReactiveFormsModule, CommonModule, CalendarModule, InputNumberModule, ImportsModule, MapComponent],
  providers: [MessageService],
  templateUrl: './agendamento.component.html',
  styleUrl: './agendamento.component.scss',
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('500ms ease-in', style({ opacity: 1 })),
      ]),
      transition(':leave', [
        animate('500ms ease-out', style({ opacity: 0 })),
      ]),
    ]),
  ],
})
export class AgendamentoComponent implements OnInit{

  showCodigoAntigo: boolean = false;
  isNewPatient: boolean = true; // Controla se o paciente é novo ou antigo
  datetime24h: Date[] | undefined;
  time: Date[] | undefined;
  consultationReason: string = '';
  active: number = 0;
  name: string = '';
  email: string ='';
  message: string = '';
  age: number = 0;
  cpf: string = '';
  rg: string = '';
  phone: string = '';
  address: string = '';
  birthDate: Date | undefined;
  ficha: string = '';
  department: string = '';
  doctor: string = '';
  unitType: string = '';
  healthUnit: string = '';
  gender: string = '';
  susCard: string = '';
  password: string = '';
  city: string = '';
  maritalStatus: string = '';
  unitTypeList: string[] = [];
  healthUnitList: string[] = [];
  genderList: string[] = [];
  maritalStatusList: string[] = [];
  professionList: string[] = [];  
  back: boolean = true;
  next: boolean = true;
  selectedData: any;
  previous: boolean = true;
  selectedPayment: any = null;
  valSelect2: string = "";
  complex: any[] = [];
  selectedUnit: string | undefined;
  selectedOption: number;
  selectedSubUnit: string | undefined;
  selectedSubSubUnit: string | undefined;
  form!: FormGroup;
  especialidade: string = '';
  options: any;
  overlays: any[] = [];
  currentLocation: { lat: number; lng: number } | null = null;
  selectedState: string | undefined;
  selectedStateAppointment: string | undefined;
  selectedCity: string | undefined;
  selectedCityAppointment: string | undefined;
  //map!: Map;
  selectedRadius: number = 500; // Valor inicial do raio em metros
  userLocation!: { lon: number; lat: number };
  citie_appointment: any[] = [];
  state: any[] = [];
  state_appointment: any[] = [];
  cities: string[] = [];
  statesWithCities: { name: string; code: string; cities: string[] }[];
  establishments: any[] = []; // Para armazenar as unidades de saúde
  doctors: any[] = [];
  public selectedDate: Date | null = null;
  isAvailable: boolean = false;
  generatedPassword: string | null = null;
  minDate: Date = new Date();
  disabledDates: Date[] = []; // Adicione datas indisponíveis aqui
  availableDays = ['seg', 'ter', 'qua', 'qui', 'sex',]; // Exemplo
  workingHours = { start: 8, end: 18 }; // Horas de trabalho
  private appointmentdata: any = {};
  currentStep = 1;
  specialties: { name: string }[] = [];;
  profession: Professions[] | undefined;
  selectedProfession: Professions | undefined;
  maxDate: Date = new Date();
  valSelect1: string = "";
  selectedEvaluation: number | null = 0;
  selectedReferral: number=0;
  uploadedFiles: File[] = [];
  Options: { name: string; value: number }[] = [];
  AttendenceOptions: { name: string; value: number }[] = [];


  constructor(private readonly fb: FormBuilder, 
    private citie: CitiesService, private states: StatesService,private router: Router,
    private readonly  indexedDbService: IndexeddbService,  private messageService: MessageService,
    private formdata: FormDataService, private unidades : EstabelecimentosDataService,
    private readonly cdr: ChangeDetectorRef, ) {
    this.initForm();

        // Observa mudanças no dropdown de novo paciente/antigo paciente
        this.form.get('isNewPatient')?.valueChanges.subscribe(value => {
          if (!value) {
            this.form.get('codigoPacienteAntigo')?.setValidators([Validators.required]);
          } else {
            this.form.get('codigoPacienteAntigo')?.clearValidators();
          }
          this.form.get('codigoPacienteAntigo')?.updateValueAndValidity();
        });
      this.getUserLocation();
      const estados = this.formdata.getStatesWithCities();
      this.statesWithCities = this.formdata.statesWithCities;
      this.selectedOption = 0;
      

      this.Options = [
        { name: 'Sim', value: 1 },
        { name: 'Não', value: 0 }
      ];
      this.AttendenceOptions = [
        { name: 'Pediatrico' , value: 1 },
        { name: 'Adulto', value: 2 },
        { name: 'Ambos', value: 3 },
         
      ];
      

      this.specialties = [
        { name: 'Cardiologia',},
        { name: 'Pediatria'},
        { name: 'Neurologia'},
        { name: 'Urologia'},
        { name: 'Gastroenterologia'},
        { name: 'Oftalmologia'},
        { name: 'Ortopedia'},
        { name: 'Fisioterapia'}
          ];
  }


  ngOnInit(): void {
    // Inicializa as opções de estabelecimentos de saúde (unidades de saúde)
    this.establishments = this.formdata.getHealthUnits();
    console.log('Estabelecimentos:', this.establishments);

    // Configurações do mapa (opções iniciais)
    this.options = {
      center: { lat: -15.7801, lng: -47.9292 },
      zoom: 12
    };

    // Definindo a data máxima para 18 anos atrás a partir da data atual
    const currentDate = new Date();
    this.maxDate = new Date(currentDate.getFullYear() - 18, currentDate.getMonth(), currentDate.getDate());

    // Obtendo a localização do usuário
    this.getUserLocation();

    // Configurando valores e validadores iniciais do formulário
    this.form.get('isNewPatient')?.setValue(false);
    this.form.get('codigoPacienteAntigo')?.clearValidators();
    this.form.get('codigoPacienteAntigo')?.updateValueAndValidity();
    
    console.log(this.form);

    // Valores iniciais para variáveis auxiliares
    this.uploadedFiles = [];
    this.selectedEvaluation = null;
    this.selectedReferral = 0;

    // Inicialização de profissões
    this.profession = [
      { name: 'Médico', value: 1 },
      { name: 'Professor', value: 2 },
      { name: 'Engenheiro', value: 3 },
      { name: 'Advogado', value: 4 },
      { name: 'Arquiteto', value: 5 },
      { name: 'Farmacêutico', value: 6 },
      { name: 'Veterinário', value: 7 },
      { name: 'Dentista', value: 8 },
      { name: 'Enfermeiro', value: 9 },
      { name: 'Fisioterapeuta', value: 10 },
      { name: 'Nutricionista', value: 11 },
      { name: 'Psicólogo', value: 12 },
      { name: 'Terapeuta Ocupacional', value: 13 },
      { name: 'Fonoaudiólogo', value: 14 },
      { name: 'Bioquímico', value: 15 },
      { name: 'Biólogo', value: 16 },
      { name: 'Químico', value: 17 },
      { name: 'Estudante', value: 18 },
      { name: 'Outros', value: 19 },
    ];

    // Inicia os listeners do formulário
    this.setupFormListeners();
    this.handleFormChanges();

    // Escuta mudanças em selectedState para atualizar cidades
    this.form.get('selectedState')?.valueChanges.subscribe(selectedState => {
      this.updateCities(selectedState);
    });

    // Observa mudanças em selectedCity para filtrar unidades de saúde
    this.form.get('selectedCity')?.valueChanges.subscribe(selectedCity => {
      this.filterHealthUnits(selectedCity, this.form.get('selectedUnit')?.value);
    });

    // Observa mudanças em selectedUnit para filtrar unidades de saúde
    this.form.get('selectedUnit')?.valueChanges.subscribe(selectedUnit => {
      this.filterHealthUnits(this.form.get('selectedCity')?.value, selectedUnit);
    });

    // Escuta mudanças em selectedEvaluation para habilitar/desabilitar encaminhamento
    this.form.get('selectedEvaluation')?.valueChanges.subscribe(value => {
      this.handleEvaluationChange(value);
    });

    // Escuta mudanças em selectedReferral para habilitar/desabilitar campos relacionados
    this.form.get('selectedReferral')?.valueChanges.subscribe(value => {
      this.handleReferralChange(value);
    });
}

 
    // Função para validar a disponibilidade
// Função para validar a disponibilidade
validateAppointment() {
  console.log("Iniciando validação de agendamento...");
  console.log('Data selecionada:', this.selectedDate);

  // Verificar se `selectedDate` foi definida
  if (!this.selectedDate) {
    console.warn("Nenhuma data foi selecionada.");
    this.isAvailable = false;
    this.generatedPassword = '';
    return;
  }

  try {

    // Obtenha o dia da semana usando getDay() que retorna um número (0-6)
    const dayIndex = this.selectedDate.getDay(); // 0 = domingo, 1 = segunda, etc.
    const day = this.availableDays[dayIndex]; // Pega o dia correspondente
    const dayOfWeek = this.selectedDate.toLocaleString('pt-BR', { weekday: 'long' });
    console.log('Dia da semana:', dayOfWeek);

    const hourString = this.selectedDate.toLocaleString('pt-BR', { 
      timeZone: 'America/Sao_Paulo', 
      hour: 'numeric', 
      hour12: false 
    });
    if (!day || !hourString) {
      console.error("Erro: Dados de dia ou hora não foram definidos corretamente.");
      this.isAvailable = false;
      this.generatedPassword = '';
      return;
    }
    const hour = parseInt(hourString, 10);
    

    // Confirmar que `hour` foi corretamente interpretado como um número
    if (isNaN(hour)) {
      console.error("Erro ao converter a hora para número:", hourString);
      this.isAvailable = false;
      this.generatedPassword = '';
      return;
    }

    console.log('Data selecionada:', this.selectedDate);
    console.log('Dia da semana:', day);
    console.log('Hora:', hour);
    console.log('Dias disponíveis:', this.availableDays);

    // Validar disponibilidade com base no dia da semana e no horário de funcionamento
    const isDayAvailable = this.availableDays.includes(day);
    const isTimeAvailable = hour >= this.workingHours.start && hour < this.workingHours.end;

    console.log('Dia disponível:', isDayAvailable);
    console.log('Hora disponível:', isTimeAvailable);
    
    console.log('isAvailable antes da validação:', this.isAvailable);
    // Definir `isAvailable` e, se disponível, gerar a senha
    this.isAvailable = isDayAvailable && isTimeAvailable;
    console.log('isAvailable após a validação:', this.isAvailable);
    if (this.isAvailable) {
      console.log("Horário disponível. Gerando senha...");
      this.generatePassword();
    } else {
      console.warn("Data ou hora indisponível.");
      this.generatedPassword = '';
    }
  } catch (error) {
    console.error("Erro durante a validação do agendamento:", error);
    this.isAvailable = false;
    this.generatedPassword = '';
  }
}
setAppointmentmData(data: any): void {
  this.appointmentdata = data;
}


getAppointmentData(): any {
  return this.appointmentdata;
}

      // Função para gerar uma senha (simulação)
      generatePassword() {
        const dayOfWeek = this.getDayOfWeek(this.selectedDate);
        
        // Verifica se a senha pode ser gerada com base na contagem do dia selecionado
        if (dayOfWeek && this.currentPasswordCount[dayOfWeek] < this.maxPasswordsPerDay[dayOfWeek]) {
          this.currentPasswordCount[dayOfWeek]++;
          const passwordNumber = this.currentPasswordCount[dayOfWeek];
          this.generatedPassword = `PASS${passwordNumber.toString().padStart(3, '0')}`; // Exemplo de senha no formato PASS001
          console.log("Senha gerada:", this.generatedPassword);
          this.isAvailable = true;
        } else {
          console.warn("Limite de senhas atingido para o dia selecionado.");
          this.generatedPassword = null;
          this.isAvailable = false;
        }
      }
    
      getDayOfWeek(date: Date | null): DayOfWeek | null {
        if (!date) return null; // Retorna null se a data não estiver definida
        const dayIndex = date.getDay(); // 0 = domingo, 1 = segunda, etc.
        const days: DayOfWeek[] = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
        return days[dayIndex] || null; // Retorna o dia da semana ou null se inválido
      }


      maxPasswordsPerDay: Record<DayOfWeek, number> = {
        dom: 5,
        seg: 3,
        ter: 4,
        qua: 2,
        qui: 6,
        sex: 1,
        sab: 3,
      };
    
      currentPasswordCount: Record<DayOfWeek, number> = {
        dom: 0,
        seg: 0,
        ter: 0,
        qua: 0,
        qui: 0,
        sex: 0,
        sab: 0,
      };

  testAppointment() {
    this.selectedDate = new Date('2024-10-26T10:00:00'); // Data fixa para teste
    this.validateAppointment();
    console.log('Test Appointment:', this.isAvailable, this.generatedPassword);
}
onDateSelected() {
  console.log("Selected Date:", this.selectedDate); // Verifica se a data foi corretamente definida
  this.validateAppointment();
}
onDateSelect(event: Date) {
  this.selectedDate = event; // Atualiza selectedDate ao selecionar uma nova data
  console.log("Data selecionada no evento onDateSelect:", this.selectedDate);
  this.validateAppointment(); // Valida a disponibilidade após a seleção
}

  // Método para filtrar unidades de saúde com base na cidade e tipo de unidade selecionado

  filterHealthUnits(selectedCity: string, selectedUnit: string) {
     // Obtenha o código do município com base no nome da cidade
  const cityCode = this.formdata.getCityCode(selectedCity);
  console.log(cityCode); // Isso deve imprimir o código da cidade ou undefined se a cidade não estiver mapeada.

  
  if (!cityCode || !selectedUnit) return; // Verifique se há um código de cidade válido
    // Verifica se selectedCity e selectedUnit estão definidos
    if (!selectedCity || !selectedUnit) return;
  
    console.log('Cidade selecionada:', selectedCity);
    console.log('Unidade selecionada (antes da conversão):', selectedUnit);
  
    const unitTypeNumber = Number(selectedUnit); // Converter para número
  
    // Verifica se a conversão foi bem-sucedida
    if (isNaN(unitTypeNumber)) {
      console.warn('Unidade selecionada não é um número válido:', selectedUnit);
      return;
    }
  
      // Filtre usando o código do município e o tipo de unidade
  this.establishments = this.formdata.getHealthUnits().filter(unit => {
    return unit.codigo_municipio === cityCode && unit.codigo_tipo_unidade === unitTypeNumber;
  });
    console.log('Unidade selecionada (valor e tipo após conversão):', unitTypeNumber, typeof unitTypeNumber);

    console.log('Estabelecimentos filtrados:', this.establishments);
    
  
    // Opcional: Se nenhum estabelecimento for encontrado, você pode redefinir ou mostrar todos
    if (this.establishments.length === 0) {
      console.warn('Nenhum estabelecimento corresponde aos filtros selecionados.');
      // this.establishments = this.formdata.getHealthUnits(); // Redefine para todos os estabelecimentos, se desejado
    }
  }
  


updateCities(selectedState: any): void {
  this.form.get('selectedCity')?.setValue(null);
  this.form.get('selectedEstablishment')?.setValue(null); // Limpa a seleção anterior de unidades

  const state = this.statesWithCities.find(s => s.code === selectedState.code);
  this.cities = state ? state.cities : [];
}

validateForm() {
  if (!this.form.valid) {
    // Percorra os controles para marcar erros
    Object.keys(this.form.controls).forEach(key => {
      const control = this.form.get(key);
      if (control && control.invalid) {
        control.markAsTouched();
      }
    });
  }
}

updateEstablishments(selectedCity: any): void {
  this.form.get('selectedEstablishment')?.setValue(null); // Limpa a seleção anterior de unidades

  // Filtra as unidades de saúde com base na cidade selecionada
  this.establishments = estabelecimentosData.estabelecimentos.filter(est => est.codigo_municipio === selectedCity.codigo);
      // Lógica para atualizar estabelecimentos com base na cidade selecionada
      this.establishments = estabelecimentosData.estabelecimentos.filter(est => {
        return est.codigo_municipio === this.formdata.getCityCode(selectedCity);
      });
}


onPacienteTipoChange(event: Event) {
  const selectElement = event.target as HTMLSelectElement;
  this.showCodigoAntigo = selectElement.value === 'antigo'; // Altera a visibilidade do campo
}

onSubmitAndBook() {
  console.log(this.form.value); // Verifique o valor do formulário
  console.log('Botão de envio clicado');
    console.log(this.form.errors); // Verifique se há erros
  // Primeiro, verifica se o formulário é válido
  if (this.form.valid) {
      console.log('Form Submitted!', this.form.value);
      
      // Armazena os dados do formulário
      this.formdata.setFormData(this.form.value);
      
      // Valida e agenda a consulta
      this.validateAppointment(); // Certifique-se de validar a data antes de agendar

      // Logando as informações para depuração
      console.log('isAvailable:', this.isAvailable);
      console.log('selectedDate:', this.selectedDate);
      console.log('generatedPassword:', this.generatedPassword);

      // Verifica se a consulta pode ser agendada
      if (this.isAvailable && this.selectedDate) {
        this.showSuccess(`Consulta agendada para ${this.selectedDate.toLocaleString('pt-BR', { timeZone: 'America/Sao_Paulo' })} com a senha ${this.generatedPassword}`);

          
          this.router.navigate(['/dashboard/consultas']);
          this.form.reset(); // Reseta o formulário após o envio
          //this.formdata.clear(); // Limpa os dados do formulário armazenados
          for (const control in this.form.controls) {
            if (this.form.controls[control].invalid) {
              console.error(`Campo ${control} é inválido: `, this.form.controls[control].errors);
            }
          }
      } else {
        this.showError('Por favor, escolha uma data e hora disponíveis para agendar a consulta.');
      }
  } else {
      console.error('Form is invalid');
      this.showError('O formulário não é válido. Por favor, preencha todos os campos corretamente.');
    }
    Object.keys(this.form.controls).forEach(field => {
      const control = this.form.get(field);
      if (control && control.invalid) {
          console.log(`Campo inválido: ${field}, Erro:`, control.errors);
      }
  });
  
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

  // Configurações do SelectButton para unidades
unitButtons: SelectItem[] = [
  { label: 'HOSPITAL', value: 5},
  { label: 'UNIDADE BASICA DE SAUDE', value: 2 },
  { label: 'CLINICA', value: 36 },
  { label: 'UPA', value: 42 },
];

// Configurações do SelectButton para subunidades e sub-subunidades
subUnitOptions: { 
  [key: number]: { 
    subUnit: SelectItem[], 
    subSubUnit?: { [key: string]: SelectItem[] } 
  } 
} = {
  5: {
    subUnit: [
      { label: 'Público', value: 'publico' },
      { label: 'Privado', value: 'privado' },
    ],
    subSubUnit: {
      privado: [
      { label: 'Plano de Saúde?', value: 'privado_plano' },
      ]
    },
  },
  2: {
    subUnit: [],
    subSubUnit: {}
  },
  36: {
    subUnit: [
      { label: 'Plano de Saúde?', value: 'clinica_plano' }
    ],
    subSubUnit: {}
  },
  42: {
    subUnit: [],
  },
};

// Método para verificar o plano de saúde
checkHealthPlan() {
  const selectedUnit = this.form.get('selectedUnit')?.value;
  const selectedSubUnit = this.form.get('selectedSubUnit')?.value;
  const selectedSubSubUnit = this.form.get('selectedsubSubUnit')?.value;

  // Verifica se deve exibir o campo de plano de saúde
  if (
    (selectedUnit === 5 && selectedSubSubUnit === ('privado_plano')) ||
    (selectedUnit === 36 && selectedSubUnit === 'clinica_plano')
  ) {
    // Certifique-se de que o campo 'healthPlanNumber' está disponível para preenchimento
    //this.form.get('healthPlanNumber')?.setValidators([Validators.required]);
    //this.form.get('healthPlanNumber')?.updateValueAndValidity();
  } else {
    // Remove validação se a opção não estiver selecionada
    this.form.get('healthPlanNumber')?.clearValidators();
    this.form.get('healthPlanNumber')?.updateValueAndValidity();
    this.form.get('healthPlanNumber')?.setValue(null); // Limpa o campo
  }
}

private initForm() {
  this.form = this.fb.group({
    name: ['', Validators.required],
    age: ['', Validators.required, Validators.min(18)],
    selectDate : ['', Validators.required],
    selectedEstablishments : ['', Validators.required],
    selectedProfession: ['', Validators.required],
    consultationReason: [''],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/)]],
    rg: ['', Validators.required],
    phone: ['', [Validators.required, Validators.pattern(/^\(\d{2}\) \d{5}-\d{4}$/)]],
    address: ['', Validators.required],
    birthDate: ['', Validators.required],
    ficha: ['', Validators.required],
    selectedUnit: [null, Validators.required], // Use array para consistência
    selectedState: [null, Validators.required],
    selectedCity: [null, Validators.required],
   // selectedStateAppointment: [null, Validators.required],
   // selectedCityAppointment: [null, Validators.required],
   // states_appointment: [null, Validators.required],
   // city_appointment: [null, Validators.required],
    selectedOption: [null, Validators.required],
    email: ['', [Validators.required, Validators.email]], // Validação de email
   // unitType: ['', Validators.required],
    gender: ['', Validators.required],
    selectedSubUnit: [''],
    selectedAtendimento : [''],
    selectedFile : [''],
    selectedsubSubUnit: [''],
    healthPlanNumber : [''],
    maritalStatus: ['', Validators.required],
    susCard: ['', Validators.required],

    selectedEvaluation: [0, Validators.required],
      selectedReferral: [{ value: 0, disabled: true }, Validators.required],
      selectedSpecialties: [{ value: '', disabled: true }, Validators.required],
      encaminhamentonumber: [{ value: '', disabled: true }]
  });
}


// Função para obter a localização do usuário
getUserLocation(): void {
  if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        // Aqui você pode usar a latitude e longitude conforme necessário
        console.log(`Localização do usuário: Latitude: ${latitude}, Longitude: ${longitude}`);
      },
      (error) => {
        console.error("Erro ao obter a localização: ", error);
        // Aqui você pode lidar com o erro, como mostrar uma mensagem ao usuário
      }
    );
  } else {
    console.error("Geolocalização não é suportada neste navegador.");
    // Aqui você pode informar ao usuário que a geolocalização não é suportada
  }
}
isUnitSelected(unit: any): unit is number {
  return typeof unit === 'number';
}


onUpload(event: any) {
  for (const file of event.files) {
      this.uploadedFiles.push(file);
      this.uploadedFiles = event.files; // Armazena os arquivos enviados
  }

  this.messageService.add({ severity: 'info', summary: 'Success', detail: 'Arquivo Enviado' });
}

// Método para capturar mudança na avaliação
onEvaluationChange(selectedValue: any): void {
  console.log('Avaliação selecionada:', selectedValue); 
  this.form.get('selectedEvaluation')?.setValue(selectedValue);

  // Reseta encaminhamento se avaliação for "Não"
  if (selectedValue === 0) {
    this.selectedReferral = 0;
    this.form.get('selectedForwarding')?.setValue(null);
  }
  
  // Lógica para redefinir o valor de encaminhamento se avaliação não for "Sim"
  if (selectedValue !== 'sim') { 
    this.form.get('selectedForwarding')?.setValue(null);
  }
}

isIdentificationVisible(): boolean {
  const selectedUnit = this.form.get('selectedUnit')?.value;
  const isEvaluationSelected = !!this.form.get('selectedEvaluation')?.value;

  if (selectedUnit === 5) {
      return true; // Hospital exibe "Identificação" automaticamente
  } else if (selectedUnit === 2) {
      return isEvaluationSelected; // UBS exibe "Identificação" se "Avaliação" estiver selecionada
  }
  return false; // Desabilita para "clinica" e "upa"
}





isReferralEnabled(): boolean {
  const selectedUnit = this.form.get('selectedUnit')?.value;
  const isEvaluationSelected = !!this.form.get('selectedEvaluation')?.value;

  // Habilitar encaminhamento para hospital (5) sempre e para UBS (2) apenas se houver avaliação
  return selectedUnit === 5 || (selectedUnit === 2 && isEvaluationSelected);
}


// Verifica se o campo de especialidade deve estar visível
isSpecialtyVisible(): boolean {
  return (
    this.form.get('selectedEvaluation')?.value === 1 &&
    this.form.get('selectedReferral')?.value === 1 &&
    this.isIdentificationComplete()
  );
}

// Verifica se a avaliação deve estar visível


isEvaluationVisible(): boolean {
  const selectedUnit = this.form.get('selectedUnit')?.value;
  return selectedUnit === 2 || selectedUnit === 36;
}

// Lógica para tratar mudanças na avaliação


private handleEvaluationChange(value: number): void {
  this.form.patchValue({ selectedReferral: 0 });
  const selectedUnit = this.form.get('selectedUnit')?.value;
  
  // Habilitar encaminhamento para hospital, senão siga a lógica anterior
  if (selectedUnit === 5) {
      this.form.get('selectedReferral')?.enable();
  } else if (value === 1) {
      this.form.get('selectedReferral')?.enable();
  } else {
      this.form.get('selectedReferral')?.disable();
      this.resetIdentificationAndSpecialtyFields();
  }
}


// Checa se a identificação está completa
private isIdentificationComplete(): boolean {
  const fileUploaded = this.uploadedFiles.length > 0;
  const idNumberEntered = !!this.form.get('encaminhamentoNumber')?.value;
  return fileUploaded || idNumberEntered;
}

// Verifica e ajusta campos do formulário com base nas mudanças
private handleFormChanges(): void {
  this.form.get('selectedEvaluation')?.valueChanges.subscribe(value => {
    const referralControl = this.form.get('selectedReferral');
    if (value === 1) {
      referralControl?.enable();
    } else {
      referralControl?.disable();
      referralControl?.setValue(0);
      this.resetIdentificationAndSpecialtyFields();
    }
  });
  
  this.form.get('selectedReferral')?.valueChanges.subscribe(value => {
    if (value === 1) {
      this.enableIdentificationFields();
    } else {
      this.resetIdentificationAndSpecialtyFields();
    }
  });
}

// Função para resetar campos de especialidade e identificação
private resetIdentificationAndSpecialtyFields(): void {
  this.form.get('selectedSpecialties')?.disable();
  this.form.get('selectedSpecialties')?.setValue('');
  this.form.get('encaminhamentoNumber')?.disable();
  this.form.get('encaminhamentoNumber')?.setValue('');
  this.uploadedFiles = [];
}

// Função para habilitar campos de identificação
private enableIdentificationFields(): void {
  this.form.get('encaminhamentoNumber')?.enable();
  this.form.get('selectedSpecialties')?.enable();
}

// Lógica para tratar mudanças no encaminhamento
private handleReferralChange(value: number): void {
  if (value === 1) {
    this.form.get('selectedSpecialties')?.enable();
    this.form.get('encaminhamentoNumber')?.enable();
  } else {
    this.resetIdentificationAndSpecialtyFields();
  }
}

// Verifica se a especialidade está habilitada
isSpecialtyEnabled(): boolean {
  return (
    this.selectedEvaluation === 1 &&
    this.selectedReferral === 1 &&
    this.uploadedFiles.length > 0
  );
}

// Captura mudança no encaminhamento e loga no console
onReferralChange(event: any): void {
  this.selectedReferral = event.value;
  console.log('Encaminhamento selecionado:', this.selectedReferral);
}

// Verifica se o upload deve estar habilitado
isUploadEnabled(): boolean {
  return this.form.get('selectedReferral')?.value === 1 && this.uploadedFiles.length > 0;
}

// Configura listeners de mudanças no formulário
private setupFormListeners(): void {


  this.form.get('selectedUnit')?.valueChanges.subscribe(unit => {
    console.log('Unidade selecionada mudou:', unit);
    if (unit === 5) {
        this.form.get('selectedReferral')?.enable();
    } else {
        this.resetReferralFields();
    }
});

this.form.get('selectedEvaluation')?.valueChanges.subscribe(value => {
    console.log('Avaliação mudou:', value);
    const selectedUnit = this.form.get('selectedUnit')?.value;

    if (selectedUnit === 5) {
        this.form.get('selectedReferral')?.enable();
        console.log('Encaminhamento habilitado para hospital.');
    } else if (selectedUnit === 2 && value === 1) {
        this.form.get('selectedReferral')?.enable();
        console.log('Encaminhamento habilitado para UBS.');
    } else {
        this.resetReferralFields();
        console.log('Encaminhamento desabilitado.');
    }
});

/*
  this.form.get('selectedReferral')?.valueChanges.subscribe(value => {
    if (value === 1) {
      this.enableIdentificationFields();
    } else {
      this.resetIdentificationAndSpecialtyFields();
    }
  });*/

}

// Reseta encaminhamento para o valor padrão "Não"
private resetReferralFields(): void {
  this.form.get('selectedReferral')?.setValue(0);
  this.form.get('selectedReferral')?.disable();
  this.resetIdentificationAndSpecialtyFields();
}


  showSuccess(message: string) {
    this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Message Content' });
  }
  
  showInfo(message: string) {
    this.messageService.add({ severity: 'info', summary: 'Info', detail: 'Message Content' });
  }
  
  showWarn(message: string) {
    this.messageService.add({ severity: 'warn', summary: 'Warn', detail: 'Message Content' });
  }
  
  showError(message: string) {
    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Message Content' });
  }
  
  showContrast() {
    this.messageService.add({ severity: 'contrast', summary: 'Error', detail: 'Message Content' });
  }
  
  showSecondary() {
    this.messageService.add({ severity: 'secondary', summary: 'Secondary', detail: 'Message Content' });
  }
}
