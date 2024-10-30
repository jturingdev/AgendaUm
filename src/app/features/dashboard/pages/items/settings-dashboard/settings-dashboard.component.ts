import { Component } from '@angular/core';
import { FormDataService } from '../../../../../core/data/form-data.service';
import { ImportsModule } from '../../../../../imports';
import { CommonModule } from '@angular/common';
import { MaintenanceComponent } from "../../../../../shared/pages/maintenance/maintenance.component";

@Component({
  selector: 'app-settings-dashboard',
  standalone: true,
  imports: [ImportsModule, CommonModule, MaintenanceComponent],
  templateUrl: './settings-dashboard.component.html',
  styleUrl: './settings-dashboard.component.scss'
})
export class SettingsDashboardComponent {
  displayedData: any;

  constructor(private formdata: FormDataService) {}

  ngOnInit() {
    this.displayedData = this.formdata.getSelectedData();
  }
}
