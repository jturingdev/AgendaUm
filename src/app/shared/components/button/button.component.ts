import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss'
})
export class ButtonComponent implements OnInit{
  items: MenuItem[] = [];

  loading = [false, false, false, false];

  ngOnInit() {
      this.items = [
          { label: 'Update', icon: 'pi pi-refresh' },
          { label: 'Delete', icon: 'pi pi-times' },
          { label: 'Angular.io', icon: 'pi pi-info', url: 'http://angular.io' },
          { separator: true },
          { label: 'Setup', icon: 'pi pi-cog' }
      ];
  }

  load(index: number) {
      this.loading[index] = true;
      setTimeout(() => this.loading[index] = false, 1000);
  }
}
