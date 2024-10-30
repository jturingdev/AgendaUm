import { Component, OnInit } from '@angular/core';

import { MenuItem } from 'primeng/api';
import { ImportsModule } from '../../../../../imports';

@Component({
  selector: 'app-toolbarb',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './toolbar-b.component.html',
  styleUrl: './toolbar-b.component.scss'
})
export class ToolbarBComponent implements OnInit{

  items: MenuItem[] | undefined;

  ngOnInit() {
      this.items = [
          {
              label: 'Update',
              icon: 'pi pi-refresh'
          },
          {
              label: 'Delete',
              icon: 'pi pi-times'
          }
      ];
  }

}
