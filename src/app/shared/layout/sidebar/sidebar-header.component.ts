import { Component, ElementRef, ViewChild } from '@angular/core';
import { ImportsModule } from '../../../imports';
import { MenuComponent } from '../menu/menu.component';
import { LayoutService } from '../../../core/services/app.layout.service';
import { Sidebar } from 'primeng/sidebar';



@Component({
  selector: 'app-sidebar-header',
  standalone: true,
  imports: [ImportsModule],
  templateUrl: './sidebar-header.component.html',
  styleUrl: './sidebar-header.component.scss'
})
export class SidebarHeaderComponent {
  @ViewChild('sidebarRef') sidebarRef!: Sidebar;

  closeCallback(e: Event): void {
      this.sidebarRef.close(e);
  }

  sidebarVisible: boolean = false;
}
