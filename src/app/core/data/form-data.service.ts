import { Injectable } from '@angular/core';
import { SelectItem } from 'primeng/api';
import { of } from 'rxjs';
import { EstabelecimentosData } from './estabelecimento-interface';
import { estabelecimentosData } from './estabelecimentos';

interface Tipo {
  name: string;
  code: string;
}

interface City {
  name: string;
  code: string;
}

@Injectable({
  providedIn: 'root'
})
export class FormDataService {
  formData: any = {};
  tipos: Tipo[] | undefined;
  selectedtipo: Tipo | undefined;
  selectedUnit: string | undefined;
  selectedOption: string | undefined;
  listItems: SelectItem[];
  unidades: any[] = [];
  complex: any[] = [];
  profession: any[] = [];
  statesWithCities: {
    name: string;
    code: string;
    cities: string[];
}[];
private estabelecimentos: EstabelecimentosData['estabelecimentos'];
  // Método para obter unidades de saúde
  getHealthUnits() {
    return this.estabelecimentos;
  }
  setFormData(data: any): void {
    this.formData = data;
  }

  getFormData(): any {
    return this.formData;
  }


  public getCityCode(selectedCity: string): number | undefined {
    return this.cityCodeMap[selectedCity];
    
  }
  

  private cityCodeMap: { [key: string]: number } = {
    // Acre
    'Rio Branco': 1200401,
    'Cruzeiro do Sul': 1200203,
    'Sena Madureira': 1200500,
    'Tarauacá': 1200609,
    'Feijó': 1200302,
    'Brasiléia': 1200104,
    'Xapuri': 1200708,
    'Plácido de Castro': 1200385,
    'Senador Guiomard': 1200450,
    'Acrelândia': 1200013,
  
    // Alagoas
    'Maceió': 2704302,
    'Arapiraca': 2700300,
    'Palmeira dos Índios': 2706307,
    'Rio Largo': 2707701,
    'União dos Palmares': 2709301,
    'Penedo': 2706703,
    'São Miguel dos Campos': 2708600,
    'Coruripe': 2702207,
    'Delmiro Gouveia': 2702405,
    'Santana do Ipanema': 2708006,
  
    // Amapá
    'Macapá': 1600303,
    'Santana': 1600600,
    'Laranjal do Jari': 1600279,
    'Oiapoque': 1600501,
    'Porto Grande': 1600535,
    'Mazagão': 1600402,
    'Tartarugalzinho': 1600709,
    'Pedra Branca do Amapari': 1600154,
    'Serra do Navio': 1600055,
    'Calçoene': 1600204,
  
    // Amazonas
    'Manaus': 1302603,
    'Parintins': 1303403,
    'Itacoatiara': 1301902,
    'Manacapuru': 1302505,
    'Coari': 1301209,
    'Tefé': 1304202,
    'Maués': 1302901,
    'Iranduba': 1301852,
    'Humaitá': 1301704,
    'Autazes': 1300300,
  
    // Bahia
    'Salvador': 2927408,
    'Feira de Santana': 2910800,
    'Vitória da Conquista': 2933307,
    'Camaçari': 2905701,
    'Itabuna': 2914802,
    'Juazeiro': 2918407,
    'Lauro de Freitas': 2919207,
    'Barreiras': 2903201,
    'Ilhéus': 2913606,
    'Jequié': 2918001,
  
    // Ceará
    'Fortaleza': 2304400,
    'Caucaia': 2303709,
    'Juazeiro do Norte': 2307304,
    'Maracanaú': 2307650,
    'Sobral': 2312908,
    'Crato': 2304103,
    'Itapipoca': 2306405,
    'Maranguape': 2307700,
    'Quixadá': 2311306,
    'Aracati': 2301102,
  
    // Distrito Federal
    'Brasília': 5300108,
    'Gama': 5300207,
    'Taguatinga': 5300306,
    'Ceilândia': 5300405,
    'Samambaia': 5300504,
    'Planaltina': 5300603,
    'Sobradinho': 5300702,
    'Guará': 5300801,
    'Águas Claras': 5300900,
    'Santa Maria': 5301007,
  
    // Espírito Santo
    'Vitória': 3205309,
    'Vila Velha': 3205200,
    'Serra': 3205002,
    'Cariacica': 3201308,
    'Guarapari': 3202405,
    'Linhares': 3203205,
    'São Mateus': 3204908,
    'Colatina': 3201506,
    'Cachoeiro de Itapemirim': 3201209,
    'Aracruz': 3200607,
  
    // Goiás
    'Goiânia': 5208707,
    'Anápolis': 5201108,
    'Aparecida de Goiânia': 5201405,
    'Rio Verde': 5218805,
    'Luziânia': 5212501,
    'Águas Lindas de Goiás': 5200258,
    'Valparaíso de Goiás': 5221858,
    'Formosa': 5208004,
    'Itumbiara': 5211206,
    'Trindade': 5221403,
  
    // Maranhão
    'São Luís': 2111300,
    'Imperatriz': 2105302,
    'Timon': 2112209,
    'Caxias': 2103000,
    'Codó': 2103257,
    'Paço do Lumiar': 2107506,
    'Açailândia': 2100401,
    'Bacabal': 2101201,
    'Santa Inês': 2114007,
    'Balsas': 2101409,
    'Coroatá': 210360,
  
    // Mato Grosso
    'Cuiabá': 5103403,
    'Várzea Grande': 5108402,
    'Rondonópolis': 5107602,
    'Sinop': 5107909,
    'Tangará da Serra': 5107958,
    'Sorriso': 5107925,
    'Lucas do Rio Verde': 5105259,
    'Barra do Garças': 5101803,
    'Cáceres': 5102504,
    'Primavera do Leste': 5107040,
  
    // Mato Grosso do Sul
    'Campo Grande': 5002704,
    'Dourados': 5003702,
    'Três Lagoas': 5008305,
    'Corumbá': 5003205,
    'Ponta Porã': 5006606,
    'Naviraí': 5005707,
    'Nova Andradina': 5006200,
    'Sidrolândia': 5007406,
    'Paranaíba': 5006309,
    'Aquidauana': 5001102,
  
    // Minas Gerais
    'Belo Horizonte': 3106200,
    'Uberlândia': 3170206,
    'Contagem': 3118601,
    'Juiz de Fora': 3136702,
    'Betim': 3106705,
    'Montes Claros': 3143302,
    'Divinópolis': 3122306,
    'Uberaba': 3170107,
    'Ipatinga': 3131307,
    'Sete Lagoas': 3167202,
  
    // Pará
    'Belém': 1501402,
    'Ananindeua': 1500800,
    'Santarém': 1506807,
    'Marabá': 1504208,
    'Castanhal': 1502400,
    'Parauapebas': 1505536,
    'Abaetetuba': 1500107,
    'Cametá': 1502103,
    'Bragança': 1501709,
    'Altamira': 1500602,
  
    // Paraíba
    'João Pessoa': 2507507,
    'Campina Grande': 2504009,
    'Santa Rita': 2513703,
    'Patos': 2510808,
    'Bayeux': 2501807,
    'Sousa': 2516201,
    'Cajazeiras': 2503704,
    'Cabedelo': 2503209,
    'Guarabira': 2506301,
    'Sapé': 2515302,
  
    // Paraná
    'Curitiba': 4106902,
    'Londrina': 4113700,
    'Maringá': 4115209,
    'Ponta Grossa': 4119905,
    'Cascavel': 4104808,
    'São José dos Pinhais': 4125506,
    'Foz do Iguaçu': 4108304,
    'Colombo': 4105805,
    'Guarapuava': 4109401,
    'Paranaguá': 4118008,
  
    // Pernambuco
    'Recife': 2611606,
    'Jaboatão dos Guararapes': 2607901,
    'Olinda': 2609600,
    'Caruaru': 2604106,
    'Petrolina': 2611101,
    'Paulista': 2610707,
    'Cabo de Santo Agostinho': 2602902,
    'Camaragibe': 2603453,
    'Garanhuns': 2606006,
    'Vitória de Santo Antão': 2616407,
  
    // Piauí
    'Teresina': 2211001,
    'Parnaíba': 2207702,
    'Picos': 2208007,
    'Piripiri': 2208403,
    'Floriano': 2203909,
    'Campo Maior': 2202406,
    'Barras': 2201408,
    'União': 2211100,
    'José de Freitas': 2205706,
    'Altos': 2200400,
    
    // Para o restante dos estados, a estrutura é a mesma.
  };
  

  constructor() {
    console.log('FormDataService initialized');
    this.tipos = [
      { name: 'Hospital', code: 'H' },
      { name: 'Clínica', code: 'C' },
      { name: 'Posto de Saúde', code: 'PS' },
      { name: 'UPA', code: 'UP' },
  ];
  this.listItems = [{label: 'fa fa-user', value: 'v1'}, {label: 'fa fa-user-cog', value: 'v2'}];
  this.unidades = [
    { name: 'Hospital', value: 1 },
    { name: 'Clinica', value: 2 },
    { name: 'Posto de Saúde', value: 3 },
    { name: 'Upa', value: 4 }
];
this.complex = [
  { name: 'Baixa', value: 1 },
  { name: 'Media', value: 2 },
  { name: 'Alta', value: 3 },
];
this.estabelecimentos = estabelecimentosData.estabelecimentos;



this.statesWithCities = [
  {
    name: 'Acre',
    code: 'AC',
    cities: ['Rio Branco', 'Cruzeiro do Sul', 'Senador Guiomard', 'Tarauacá', 'Feijó', 'Xapuri', 'Plácido de Castro', 'Brasileia', 'Epitaciolândia', 'Assis Brasil']
  },
  {
    name: 'Alagoas',
    code: 'AL',
    cities: ['Maceió', 'Arapiraca', 'Palmeira dos Índios', 'Rio Largo', 'Delmiro Gouveia', 'Penedo', 'São Miguel dos Campos', 'Coruripe', 'União dos Palmares', 'Joaçaba']
  },
  {
    name: 'Amapá',
    code: 'AP',
    cities: ['Macapá', 'Santana', 'Laranjal do Jari', 'Mazagão', 'Tartarugalzinho', 'Ferreira Gomes', 'Porto Grande', 'Cutias', 'Itaubal', 'Oiapoque']
  },
  {
    name: 'Amazonas',
    code: 'AM',
    cities: ['Manaus', 'Parintins', 'Itacoatiara', 'Manacapuru', 'Tefé', 'Coari', 'Tabatinga', 'Maués', 'Benjamin Constant', 'Presidente Figueiredo']
  },
  {
    name: 'Bahia',
    code: 'BA',
    cities: ['Salvador', 'Feira de Santana', 'Vitória da Conquista', 'Camaçari', 'Itabuna', 'Ilhéus', 'Juazeiro', 'Lauro de Freitas', 'Teixeira de Freitas', 'Barreiras']
  },
  {
    name: 'Ceará',
    code: 'CE',
    cities: ['Fortaleza', 'Caucaia', 'Juazeiro do Norte', 'Sobral', 'Crato', 'Maracanaú', 'Iguatu', 'Quixadá', 'Pacajus', 'Aquiraz']
  },
  {
    name: 'Distrito Federal',
    code: 'DF',
    cities: ['Brasília', 'Gama', 'Taguatinga', 'Ceilândia', 'Sobradinho', 'Planaltina', 'Águas Claras', 'Samambaia', 'Lago Sul', 'Lago Norte']
  },
  {
    name: 'Espírito Santo',
    code: 'ES',
    cities: ['Vitória', 'Vila Velha', 'Serra', 'Cariacica', 'Guarapari', 'Colatina', 'Linhares', 'São Mateus', 'Nova Venécia', 'Apiacá']
  },
  {
    name: 'Goiás',
    code: 'GO',
    cities: ['Goiânia', 'Aparecida de Goiânia', 'Anápolis', 'Rio Verde', 'Goiatuba', 'Inhumas', 'Trindade', 'Formosa', 'Caldas Novas', 'Jataí']
  },
  {
    name: 'Maranhão',
    code: 'MA',
    cities: ['São Luís', 'Imperatriz', 'Timon', 'Caxias', 'Codó', 'Coroatá', 'Açailândia', 'Bacabal', 'São José de Ribamar', 'Paço do Lumiar', 'Rosário']
  },
  {
    name: 'Mato Grosso',
    code: 'MT',
    cities: ['Cuiabá', 'Várzea Grande', 'Rondonópolis', 'Sinop', 'Tangará da Serra', 'Lucas do Rio Verde', 'Sorriso', 'Chapada dos Guimarães', 'Cáceres', 'Barra do Garças']
  },
  {
    name: 'Mato Grosso do Sul',
    code: 'MS',
    cities: ['Campo Grande', 'Dourados', 'Três Lagoas', 'Corumbá', 'Ponta Porã', 'Maracaju', 'Naviraí', 'Sidrolândia', 'Rio Brilhante', 'Bataguassu']
  },
  {
    name: 'Minas Gerais',
    code: 'MG',
    cities: ['Belo Horizonte', 'Uberlândia', 'Contagem', 'Betim', 'Juiz de Fora', 'Montes Claros', 'Sete Lagoas', 'Ipatinga', 'Divinópolis', 'Governador Valadares']
  },
  {
    name: 'Pará',
    code: 'PA',
    cities: ['Belém', 'Ananindeua', 'Santarém', 'Marabá', 'Castanhal', 'Altamira', 'Parauapebas', 'Bragança', 'Redenção', 'Breves']
  },
  {
    name: 'Paraíba',
    code: 'PB',
    cities: ['João Pessoa', 'Campina Grande', 'Patos', 'Bayeux', 'Santa Rita', 'Sousa', 'Pombal', 'Mamanguape', 'Catolé do Rocha', 'Queimadas']
  },
  {
    name: 'Paraná',
    code: 'PR',
    cities: ['Curitiba', 'Londrina', 'Maringá', 'Ponta Grossa', 'Foz do Iguaçu', 'Cascavel', 'São José dos Pinhais', 'Colombo', 'Guarapuava', 'Araucária']
  },
  {
    name: 'Pernambuco',
    code: 'PE',
    cities: ['Recife', 'Olinda', 'Jaboatão dos Guararapes', 'Caruaru', 'Petrolina', 'Igarassu', 'Paulista', 'Cabo de Santo Agostinho', 'Surubim', 'Bezerros']
  },
  {
    name: 'Piauí',
    code: 'PI',
    cities: ['Teresina', 'Parnaíba', 'Picos', 'Floriano', 'Barras', 'Oeiras', 'Campo Maior', 'São João do Piauí', 'Pedro II', 'Luzilândia']
  },
  {
    name: 'Rio de Janeiro',
    code: 'RJ',
    cities: ['Rio de Janeiro', 'Niterói', 'Duque de Caxias', 'Nova Iguaçu', 'São Gonçalo', 'Petropolis', 'Belford Roxo', 'Volta Redonda', 'Angra dos Reis', 'Teresópolis']
  },
  {
    name: 'Rio Grande do Norte',
    code: 'RN',
    cities: ['Natal', 'Mossoró', 'Parnamirim', 'Caicó', 'Currais Novos', 'São Gonçalo do Amarante', 'Açu', 'Pau dos Ferros', 'João Câmara', 'Santa Cruz']
  },
  {
    name: 'Rio Grande do Sul',
    code: 'RS',
    cities: ['Porto Alegre', 'Caxias do Sul', 'Pelotas', 'Santa Maria', 'Gravataí', 'Viamão', 'Rio Grande', 'São Leopoldo', 'Novo Hamburgo', 'Uruguaiana']
  },
  {
    name: 'Rondônia',
    code: 'RO',
    cities: ['Porto Velho', 'Ji-Paraná', 'Rolim de Moura', 'Ariquemes', 'Cacoal', 'Vilhena', 'Jaru', 'Ouro Preto do Oeste', 'Espigão do Oeste', 'Machadinho d\'Oeste']
  },
  {
    name: 'Roraima',
    code: 'RR',
    cities: ['Boa Vista', 'Rorainópolis', 'Caracaraí', 'Cantá', 'Mucajaí', 'Normandia', 'São João da Baliza', 'Amajari', 'Igarapé do Inferno', 'Bonfim']
  },
  {
    name: 'Santa Catarina',
    code: 'SC',
    cities: ['Florianópolis', 'Joinville', 'Blumenau', 'São José', 'Chapecó', 'Itajaí', 'Lages', 'Criciúma', 'Jaraguá do Sul', 'Balneário Camboriú']
  },
  {
    name: 'São Paulo',
    code: 'SP',
    cities: ['São Paulo', 'Campinas', 'Santos', 'São Bernardo do Campo', 'São José dos Campos', 'Ribeirão Preto', 'Sorocaba', 'Mauá', 'Carapicuíba', 'Osasco']
  },
  {
    name: 'Sergipe',
    code: 'SE',
    cities: ['Aracaju', 'Lagarto', 'Itabaiana', 'Estância', 'Nossa Senhora do Socorro', 'Tobias Barreto', 'Simão Dias', 'São Cristóvão', 'Carmópolis', 'Laranjeiras']
  },
  {
    name: 'Tocantins',
    code: 'TO',
    cities: ['Palmas', 'Araguaína', 'Gurupi', 'Paraíso do Tocantins', 'Colinas do Tocantins', 'Tocantinópolis', 'Porto Nacional', 'Miracema do Tocantins', 'Formoso do Araguaia', 'Dianópolis']
  }
];
   }

   getStatesWithCities() {
    return this.statesWithCities;
}

   private selectedData: any;

   setSelectedData(data: any) {
     this.selectedData = data;
   }
 
   getSelectedData() {
     return this.selectedData;
   }

   loadData() {
    // Implementação de exemplo para carregar os dados
    return of({
      tipos: [], 
      selectedtipo: null, 
      unidades: [], 
      complex: [],
      cities: []
    });
  }

  



}
