import { Component } from '@angular/core';

export type MenuItem = {
  icon: string;
  label: string
}

@Component({
  selector: 'app-custom-sidenav',
  standalone: true,
  imports: [],
  templateUrl: './custom-sidenav.component.html',
  styleUrl: './custom-sidenav.component.scss'
})
export class CustomSidenavComponent {

}
