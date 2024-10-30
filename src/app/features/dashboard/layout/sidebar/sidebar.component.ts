import { Component, ElementRef} from '@angular/core';
import { LayoutService } from '../../../../core/services/app.layout.service';
import { MenuItemComponent } from "../menu.item/app.menuitem.component";
import { MenuComponent } from "../menu/menu.component";

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [MenuComponent],
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.scss'
})
export class SidebarComponent{
  constructor(public layoutService: LayoutService, public el: ElementRef) { }
}
