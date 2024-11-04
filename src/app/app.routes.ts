import { RouterModule, Routes } from '@angular/router';
import { SettingsComponent } from './user/pages/settings/settings.component';
import { ProfileComponent } from './user/pages/profile/profile.component';
import { ConsultasComponent } from './features/dashboard/pages/items/consultas/consultas.component';
import { ListaConsultasComponent } from './user/pages/lista-consultas/lista-consultas.component';
import { RegisterComponent } from './features/register/register.component';
import { NovaConsultaComponent } from './features/dashboard/pages/items/nova-consulta/nova-consulta.component';
import { DetalhesConsultasComponent } from './user/pages/profile/detalhes-consultas/detalhes-consultas.component';
import { DetalhesPacienteComponent } from './user/pages/profile/detalhes-paciente/detalhes-paciente.component';
import { SearchbarComponent } from './features/dashboard/components/searchbar/searchbar.component';
import { SidebarComponent } from './features/dashboard/components/sidebar/sidebar.component';
import { MedicosComponent } from './features/dashboard/pages/items/medicos/medicos.component';
import { ServicesComponent } from './shared/pages/services/services.component';
import { EnfermeiroComponent } from './features/dashboard/pages/items/enfermeiro/enfermeiro.component';
import { FarmaceuticoComponent } from './features/dashboard/pages/items/farmaceutico/farmaceutico.component';
import { RecepcionistaComponent } from './features/dashboard/pages/items/recepcionista/recepcionista.component';
import { FinanceiroComponent } from './features/dashboard/pages/items/financeiro/financeiro.component';
import { UnidadesMedicasComponent } from './features/dashboard/pages/items/unidades-medicas/unidades-medicas.component';
import { MonitorarUnidadeMedicaComponent } from './features/dashboard/pages/items/monitorar-unidade-medica/monitorar-unidade-medica.component';
import { ContadorComponent } from './features/dashboard/pages/items/contador/contador.component';
import { HistoricoPagamentosComponent } from './features/dashboard/pages/items/historico-pagamentos/historico-pagamentos.component';
import { BancoSangueComponent } from './features/dashboard/pages/items/banco-sangue/banco-sangue.component';
import { DoadoresComponent } from './features/dashboard/pages/items/doadores/doadores.component';
import { MedicamentosComponent } from './features/dashboard/pages/items/medicamentos/medicamentos.component';
import { DepartamentoComponent } from './features/dashboard/pages/items/departamento/departamento.component';
import { InformarNascimentoComponent } from './features/dashboard/pages/items/informar-nascimento/informar-nascimento.component';
import { InformarObitoComponent } from './features/dashboard/pages/items/informar-obito/informar-obito.component';
import { adminGuard } from './core/guards/admin.guard';
import { FormularioAgendamentoComponent } from './user/pages/formulario-agendamento/formulario-agendamento.component';
import { NotificationComponent } from './user/components/notification/notification.component';
import { CalendarComponent } from './features/calendar/calendar.component';
import { PacientesComponent } from './features/dashboard/pages/items/pacientes/pacientes.component';
import { EventsComponent } from './features/events/events.component';
import { RelatorioComponent } from './features/dashboard/pages/items/relatorio/relatorio.component';
import { GestorComponent } from './features/dashboard/pages/items/gestor/gestor.component';
import { gestorGuard } from './core/guards/gestor.guard';
import { medicosGuard } from './core/guards/medicos.guard';
import { recepcionistaGuard } from './core/guards/recepcionista.guard';
import { contadorGuard } from './core/guards/contador.guard';
import { enfermeiroGuard } from './core/guards/enfermeiro.guard';
import { farmaceuticoGuard } from './core/guards/farmaceutico.guard';
import { estudanteGuard } from './core/guards/estudante.guard';
import { pacientevipGuard } from './core/guards/paciente-vip.guard';
import { EstudanteComponent } from './features/dashboard/pages/items/estudante/estudante.component';
import { HomeComponent } from './shared/pages/home/home.component';
import { HeaderComponent } from './shared/layout/header/header.component';
import { FooterComponent } from './shared/layout/footer/footer.component';
import { ErrorPageComponent } from './core/auth/error/error-page.component';
import { LoginComponent } from './core/auth/login/login.component';
import { UnauthorizedComponent } from './core/auth/unauthorized/unauthorized.component';
import { AgendamentoComponent } from './shared/pages/agendamento/agendamento.component';
import { PricesComponent } from './shared/pages/prices/prices.component';
import { ContactComponent } from './shared/pages/contact/contact.component';
import { AboutComponent } from './shared/pages/about/about.component';
import { AdminComponent } from './features/dashboard/pages/initial/admin/admin.component';
import { PacientevipDashboardComponent } from './features/dashboard/pages/initial/pacientevip-dashboard/pacientevip-dashboard.component';
import { DashboardComponent } from './features/dashboard/layout/dashboard.component';
import { UsersComponent } from './features/dashboard/pages/items/users/users.component';
import { SuporteComponent } from './shared/pages/suporte/suporte.component';
import { GestorDashboardComponent } from './features/dashboard/pages/initial/gestor-dashboard/gestor-dashboard.component';
import { MedicosDashboardComponent } from './features/dashboard/pages/initial/medicos-dashboard/medicos-dashboard.component';
import { EnfermeiroDashboardComponent } from './features/dashboard/pages/initial/enfermeiro-dashboard/enfermeiro-dashboard.component';
import { FarmaceuticoDashboardComponent } from './features/dashboard/pages/initial/farmaceutico-dashboard/farmaceutico-dashboard.component';
import { RecepcionistaDashboardComponent } from './features/dashboard/pages/initial/recepcionista-dashboard/recepcionista-dashboard.component';
import { EstudanteDashboardComponent } from './features/dashboard/pages/initial/estudante-dashboard/estudante-dashboard.component';
import { SettingsDashboardComponent } from './features/dashboard/pages/items/settings-dashboard/settings-dashboard.component';
import { SecurityComponent } from './features/dashboard/pages/items/security/security.component';
import { InformationComponent } from './user/pages/profile/information/information.component';
import { MessagesComponent } from './user/pages/profile/messages/messages.component';
import { AppointmentsComponent } from './user/pages/profile/appointments/appointments.component';
import { HistoryComponent } from './user/pages/profile/history/history.component';
import { UrgencyComponent } from './features/dashboard/pages/items/urgency/urgency.component';
import { ManageAppointmentsComponent } from './features/dashboard/pages/items/admin/manage-appointments/manage-appointments.component';
import { UbsCentroManageAppointmentsComponent } from './features/dashboard/pages/items/gestor/ubs/centro/manage-appointments/ubs-centro-manage-appointments.component';
import { UbsBairroManageAppointmentsComponent } from './features/dashboard/pages/items/gestor/ubs/bairro/manage-appointments/ubs-bairro-manage-appointments.component';
import { HospitalPublicGeralManageAppointmentsComponent } from './features/dashboard/pages/items/gestor/hospital/publico/geral/manage-appointments/hospital-public-geral-manage-appointments.component';
import { HospitalPublicSpecializedManageAppointmentsComponent } from './features/dashboard/pages/items/gestor/hospital/publico/specialized/manage-appointments/hospital-public-specialized-manage-appointments.component';
import { HospitalParticularGeralManageAppointmentsComponent } from './features/dashboard/pages/items/gestor/hospital/particular/geral/manage-appointments/hospital-particular-geral-manage-appointments.component';
import { HospitalParticularSpecializedManageAppointmentsComponent } from './features/dashboard/pages/items/gestor/hospital/particular/specialized/manage-appointments/hospital-particular-specialized-manage-appointments.component';



export const routes: Routes = [

    { path: '', component: HomeComponent },
    { path: 'settings', component: SettingsComponent },
    { path: 'header', component: HeaderComponent },
    { path: 'footer', component: FooterComponent },
    { path: 'error', component: ErrorPageComponent },
    { path: 'listaconsultas', component: ListaConsultasComponent },
    { path: 'login', component: LoginComponent },
    { path: 'register', component: RegisterComponent },
    { path: 'novaconsulta', component: NovaConsultaComponent },
    { path: 'formulario', component: FormularioAgendamentoComponent },
    { path: 'notification', component: NotificationComponent },
    
    { path: 'searchbar', component: SearchbarComponent },
    { path: 'sidebar', component: SidebarComponent },
    { path: 'unauthorized', component: UnauthorizedComponent },
    { path: 'services', component: ServicesComponent },
    { path: 'agendamento', component: AgendamentoComponent},
    { path: 'prices', component: PricesComponent },
    { path: 'contact', component: ContactComponent },
    { path: 'about', component: AboutComponent },


    { path: 'profile', component: ProfileComponent,
      children: [
        { path: 'calendar', component: CalendarComponent },
        { path: 'appointments', component: AppointmentsComponent },
        { path: 'information', component: InformationComponent },
        { path: 'messages', component: MessagesComponent },
        { path: 'details', component: DetalhesConsultasComponent},
        { path: 'history', component: HistoryComponent}
      ]
    },

    {
      path: 'dashboard',
      component: DashboardComponent,
      children: [
        { path: 'admin', component: AdminComponent, canActivate: [adminGuard], data: { expectedRole: 'admin' } },
        { path: 'gestor', component: GestorComponent, canActivate: [gestorGuard], data: { expectedRole: 'gestor' } },
        { path: 'medico', component: MedicosComponent, canActivate: [medicosGuard], data: { expectedRole: 'medicos' } },
        { path: 'enfermeiro', component: EnfermeiroComponent, canActivate: [enfermeiroGuard], data: { expectedRole: 'enfermeiro' } },
        { path: 'farmaceutico', component: FarmaceuticoComponent, canActivate: [farmaceuticoGuard], data: { expectedRole: 'farmaceutico' } },
        { path: 'contador', component: ContadorComponent, canActivate: [contadorGuard], data: { expectedRole: 'contador' } },
        { path: 'estudante', component: EstudanteComponent, canActivate: [estudanteGuard], data: { expectedRole: 'estudante' } },
        { path: 'pacientevip', component: PacientevipDashboardComponent, canActivate: [pacientevipGuard], data: { expectedRole: 'pacientevip' } },
        { path: 'recepcionista', component: RecepcionistaComponent, canActivate: [recepcionistaGuard], data: { expectedRole: 'recepcionista' } },
        { path: 'departamentos', component: DepartamentoComponent },
        { path: 'consultas', component: ConsultasComponent },
        { path: 'users', component: UsersComponent },
        { path: 'security', component: SecurityComponent},
        { path: 'pacientes', component: PacientesComponent },
        { path: 'medicos', component: MedicosComponent },
        { path: 'recepcionista', component: RecepcionistaComponent },
        { path: 'enfermeiro', component: EnfermeiroComponent },
        { path: 'farmaceutico', component: FarmaceuticoComponent },
        { path: 'contador', component: ContadorComponent },
        { path: 'monitorar-unidades', component: MonitorarUnidadeMedicaComponent },
        { path: 'historico-pagamentos', component: HistoricoPagamentosComponent },
        { path: 'banco-sangue', component: BancoSangueComponent },
        { path: 'doadores', component: DoadoresComponent },
        { path: 'urgency', component: UrgencyComponent},
        { path: 'medicamentos', component: MedicamentosComponent },
        { path: 'informar-nascimento', component: InformarNascimentoComponent },
        { path: 'informar-obito', component: InformarObitoComponent },
        { path: 'finance', component: FinanceiroComponent },
        { path: 'events', component: EventsComponent },
        { path: 'unidades-medicas', component: UnidadesMedicasComponent },
        { path: 'relatorios', component: RelatorioComponent },
        { path: 'suporte', component: SuporteComponent },
        { path: 'settings-dashboard', component: SettingsDashboardComponent},
        { path: 'admin_manage_appointments', component: ManageAppointmentsComponent },
        { path: 'gestor_ubs_centro_manage_appointments', component: UbsCentroManageAppointmentsComponent },
        { path: 'gestor_ubs_bairro_manage_appointments', component: UbsBairroManageAppointmentsComponent },
        { path: 'gestor_hospital_public_geral_manage_appointments', component: HospitalPublicGeralManageAppointmentsComponent },
        { path: 'gestor_hospital_public_especializado_manage_appointments', component: HospitalPublicSpecializedManageAppointmentsComponent},
        { path: 'gestor_hospital_particular_geral_manage_appointments', component: HospitalParticularGeralManageAppointmentsComponent },
        { path: 'gestor_hospital_particular_especializado_manage_appointments', component: HospitalParticularSpecializedManageAppointmentsComponent }
        // Outras rotas aqui para cada aba do sidebar
      ],
    },
  

    { 
      path: 'admin', 
      component: AdminComponent, 
      canActivate: [adminGuard],
      data: { expectedRole: 'admin' },
      children: [
        { path: '', redirectTo: '/dashboard/admin', pathMatch: 'full' },
        
        // Outras rotas filhas aqui
      ],
    },

    { 
      path: 'gestor', 
      component: GestorDashboardComponent, 
      canActivate: [gestorGuard],
      data: { expectedRole: 'gestor' },
      children: [
        { path: '', redirectTo: '/dashboard/gestor', pathMatch: 'full' },
   
        // Outras rotas filhas aqui
      ],
    },

    { 
      path: 'medicos', 
      component: MedicosDashboardComponent, 
      canActivate: [medicosGuard],
      data: { expectedRole: 'medicos' },
      children: [
        { path: 'dashboard', redirectTo: '/dashboard/medicos', pathMatch: 'full' },

        // Outras rotas filhas aqui
      ],
    },

    { 
      path: 'enfermeiro', 
      component: EnfermeiroDashboardComponent, 
      canActivate: [enfermeiroGuard],
      data: { expectedRole: 'enfermeiro' },
      children: [
        { path: 'dashboard', redirectTo: '/dashboard/enfermeiro', pathMatch: 'full' },
      
        // Outras rotas filhas aqui
      ],
    },

    { 
      path: 'farmaceutico', 
      component: FarmaceuticoDashboardComponent, 
      canActivate: [farmaceuticoGuard],
      data: { expectedRole: 'farmaceutico' },
      children: [
        { path: 'dashboard', redirectTo: '/dashboard/farmaceutico', pathMatch: 'full' },
        
        // Outras rotas filhas aqui
      ],
    },

    { 
      path: 'pacientevip', 
      component: PacientevipDashboardComponent, 
      canActivate: [pacientevipGuard],
      data: { expectedRole: 'pacientevip' },
      children: [
        { path: 'dashboard', redirectTo: '/dashboard/pacientevip', pathMatch: 'full' },
     
        // Outras rotas filhas aqui
      ],
    },

    { 
      path: 'recepcionista', 
      component: RecepcionistaDashboardComponent, 
      canActivate: [recepcionistaGuard],
      data: { expectedRole: 'recepcionista' },
      children: [
        { path: 'dashboard', redirectTo: '/dashboard/recepcionista', pathMatch: 'full' },
      
        // Outras rotas filhas aqui
      ],
    },

    { 
      path: 'estudante', 
      component: EstudanteDashboardComponent, 
      canActivate: [estudanteGuard],
      data: { expectedRole: 'estudante' },
      children: [
        { path: 'dashboard', redirectTo: '/dashboard/estudante', pathMatch: 'full' },
      
        // Outras rotas filhas aqui
      ],
    },
    
    {path: 'unauthorized', component: UnauthorizedComponent},
    { path: '**', redirectTo: '/error' }, // Redireciona para a página de erro em caso de rota não encontrada

];


export const AppRoutingModule = RouterModule.forRoot(routes,{
  onSameUrlNavigation: 'reload', 
  scrollPositionRestoration: 'enabled' 
});

