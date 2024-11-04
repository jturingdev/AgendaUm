import { Component, ElementRef} from '@angular/core';
import { LayoutService } from '../../../../core/services/app.layout.service';
import { MenuComponent } from '../../../../shared/components/menu/menu.component';

@Component({
  selector: 'app-dashboard-sidebar',
  standalone: true,
  imports: [],
  templateUrl: './sidebar-dashboard.component.html',
  styleUrl: './sidebar-dashboard.component.scss'
})
export class SidebarDashboardComponent{
  constructor(public layoutService: LayoutService, public el: ElementRef) { }
}
