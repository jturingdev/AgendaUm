import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterOutlet} from '@angular/router';
import { PricesComponent } from "../prices/prices.component";
import { AboutComponent } from "../about/about.component";
import { ContactComponent } from '../contact/contact.component';
import { ServicesComponent } from '../services/services.component';
import { ImportsModule } from '../../../imports';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ImportsModule,
    ServicesComponent, PricesComponent, AboutComponent, ContactComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
