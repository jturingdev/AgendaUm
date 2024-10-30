import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuService } from '../../../../layout/menu.service';

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styleUrl: './menu.component.scss',
  template: `
  <nav>
      <ul>
          <li *ngFor="let item of menuItems">
              <a [routerLink]="item.route">{{ item.label }}</a>
          </li>
      </ul>
  </nav>
`
})

export class MenuComponent {
  menuItems: any[] = [];

  constructor(private menuService: MenuService) {}

  ngOnInit() {
    this.menuItems = this.menuService.getMenuItems();
}
}
