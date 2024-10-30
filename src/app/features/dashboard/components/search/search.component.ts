import { Component } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';


@Component({
  selector: 'app-search',
  standalone: true,
  imports: [MatFormFieldModule, MatIconModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {
  // Variável para armazenar o valor da pesquisa
  searchValue: string = '';

  items: string[] = ['Maçã', 'Banana', 'Laranja', 'Pera', 'Uva', 'Manga', 'Abacaxi'];
  filteredItems: string[] = [...this.items]; // Inicializa com todos os itens
  
  constructor(private router: Router) {}

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    console.log('Pesquisa:', this.searchValue);
    console.log('Pesquisa:', value);
    // Redireciona para a página de pesquisa com o valor da pesquisa como parâmetro de consulta
      // Redireciona para a página de pesquisa com o valor da pesquisa como parâmetro de consulta
      this.router.navigate(['/searchbar'], { queryParams: { query: value } });
    this.router.navigate(['/searchbar'], { queryParams: { query: this.searchValue } });
  }
}

