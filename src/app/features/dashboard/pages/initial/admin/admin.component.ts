import { Component} from '@angular/core';
import { ChartModule } from 'primeng/chart';
import { ChartOptions } from 'chart.js';
import { ImportsModule } from '../../../../../imports';
import { TableProductsComponent } from '../../../components/table/table-product/table-products/table-products.component';




@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [ImportsModule, ChartModule],
  providers: [],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent {

  totalConsultas: number = 50;
  consultasPendentes: number = 10;
  totalPacientes: number = 200;
  alertas: number = 5;

  constructor() {
    this.initializeData();
    this.initializeOptions();
  }

  isMobileScreen(): boolean {
    return window.innerWidth <= 768;
  }

  agendaDoDia = [
    { hora: '08:00', paciente: 'João Silva', medico: 'Dr. Pedro', status: 'Confirmada' },
    { hora: '09:30', paciente: 'Maria Souza', medico: 'Dr. Carlos', status: 'Pendente' },
    { hora: '10:00', paciente: 'Lucas Lima', medico: 'Dra. Ana', status: 'Cancelada' }
  ];

  lineChartData: any;
  lineChartOptions: any;
  pieChartData: any;
  pieChartOptions: any;

    // Dados para os gráficos
    doughnutData: any;
    lineData: any;
    barData: any;
    radarData: any;
    compactLineData: any;
    compactPieData: any;
  
    // Opções de configuração dos gráficos
    chartOptions!: ChartOptions;
    compactChartOptions!: ChartOptions;
  

  
    private initializeData() {
      // Definindo os dados para os gráficos
      this.doughnutData = {
        labels: ['Label 1', 'Label 2', 'Label 3'],
        datasets: [{
          data: [300, 50, 100],
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
        }]
      };
  
      this.lineData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
        datasets: [{
          label: 'Line Dataset',
          data: [65, 59, 80, 81, 56, 55, 40],
          fill: false,
          borderColor: '#36A2EB',
          tension: 0.1
        }]
      };
  
      this.barData = {
        labels: ['Red', 'Blue', 'Yellow', 'Green', 'Purple', 'Orange'],
        datasets: [{
          label: '# of Votes',
          data: [12, 19, 3, 5, 2, 3],
          backgroundColor: '#FF6384'
        }]
      };
  
      this.radarData = {
        labels: ['Eating', 'Drinking', 'Sleeping', 'Working', 'Playing'],
        datasets: [{
          label: 'My First Dataset',
          data: [20, 10, 4, 2, 10],
          backgroundColor: 'rgba(255, 99, 132, 0.2)',
          borderColor: 'rgba(255, 99, 132, 1)',
          borderWidth: 1
        }]
      };
  
      this.compactLineData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [{
          label: 'Compact Line Dataset',
          data: [3, 1, 4, 1, 5],
          fill: false,
          borderColor: '#FFCE56',
          tension: 0.1
        }]
      };
  
      this.compactPieData = {
        labels: ['A', 'B', 'C'],
        datasets: [{
          data: [30, 50, 20],
          backgroundColor: ['#36A2EB', '#FF6384', '#FFCE56']
        }]
      };
    }
  
    private initializeOptions() {
      // Definindo opções de configuração para os gráficos
      this.chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
      };
  
      this.compactChartOptions = {
        responsive: true,
        maintainAspectRatio: true,
      };
    }

  ngOnInit() {
    this.initializeCharts();
  }

  initializeCharts() {
    // Configurando os dados para o gráfico de linha
    this.lineChartData = {
      labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      datasets: [
        {
          label: 'Consultas',
          data: [65, 59, 80, 81, 56, 55, 40],
          fill: false,
          borderColor: '#42A5F5',
          tension: 0.4
        }
      ]
    };

    this.lineChartOptions = {
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      }
    };

    

    // Configurando os dados para o gráfico de pizza
    this.pieChartData = {
      labels: ['Confirmadas', 'Pendentes', 'Canceladas'],
      datasets: [
        {
          data: [300, 50, 100],
          backgroundColor: ['#66BB6A', '#FFA726', '#EF5350'],
          hoverBackgroundColor: ['#81C784', '#FFB74D', '#E57373']
        }
      ]
    };

    this.pieChartOptions = {
      plugins: {
        legend: {
          display: true,
          position: 'right'
        }
      }
    };
  }

}
