import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-searchbar',
  standalone: true,
  imports: [CommonModule, MatFormFieldModule, MatIconModule],
  templateUrl: './searchbar.component.html',
  styleUrl: './searchbar.component.scss'
})
export class SearchbarComponent implements OnInit{
  query: string | null = null;
  items: string[] = ['Maçã', 'Banana', 'Laranja', 'Pera', 'Uva', 'Manga', 'Abacaxi']; // Definindo a propriedade items
  constructor(private route: ActivatedRoute) {}

  filteredItems: string[] = [];

  ngOnInit() {
    // Captura o parâmetro de consulta 'query'

    // Captura o parâmetro de consulta 'query'
    this.route.queryParams.subscribe(params => {
      this.query = params['query'];
      console.log('Consulta recebida:', this.query);
      this.filterItems(); // Chama o método de filtragem após capturar a consulta
    });
        
    this.route.queryParams.subscribe(params => {
      this.query = params['query'];
      // Aqui você pode implementar a lógica para buscar resultados com base na query
      console.log('Consulta recebida:', this.query);
    });
  }

  private filterItems() {
    if (this.query) {
      // Verifica se query não é nula e filtra os itens
      this.filteredItems = this.items.filter((item: string) => 
        item.toLowerCase().includes(this.query!.toLowerCase()) // Use `!` para indicar que query não é nulo aqui
      );
    } else {
      this.filteredItems = [...this.items]; // Se não houver consulta, exibe todos os itens
    }
  }
}
