import { Component } from '@angular/core';
import { MatNativeDateModule } from '@angular/material/core';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";
import { ToolbarBComponent } from "../../../components/toolbar/basic/toolbar-b.component";
@Component({
  selector: 'app-users',
  standalone: true,
  imports: [MatFormFieldModule, MatTableModule, MatToolbarModule, MatLabel,
    MatPaginatorModule, MatNativeDateModule, MatInputModule, MaintenanceComponent, ToolbarBComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {
  displayedColumns: string[] = ['name', 'role', 'status', 'actions'];
  dataSource = new MatTableDataSource<User>(USER_DATA);

  addUser() {
    // Lógica para adicionar um novo usuário
  }

  searchUsers() {
    // Lógica para pesquisar usuários
  }
}

export interface User {
  name: string;
  role: string;
  status: string;
}

const USER_DATA: User[] = [
  { name: 'Usuário A', role: 'Paciente', status: 'Ativo' },
  { name: 'Usuário B', role: 'Médico', status: 'Inativo' },
  // Adicione mais dados conforme necessário
];