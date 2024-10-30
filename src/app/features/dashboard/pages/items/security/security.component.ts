import { Component, OnInit } from '@angular/core';
import { ImportsModule } from '../../../../../imports';
import { CommonModule } from '@angular/common';
import { SecurityService } from '../../../../../core/data/security.service';
import { Customer, Representative } from '../../../../../domain/securitydata';

@Component({
  selector: 'app-security',
  standalone: true,
  imports: [ImportsModule, CommonModule],
  providers: [SecurityService],
  templateUrl: './security.component.html',
  styleUrl: './security.component.scss'
})
export class SecurityComponent implements OnInit{
  customers!: Customer[];

  selectedCustomers!: Customer[];

  representatives!: Representative[];

  searchValue: string = ''

  statuses!: any[];

  loading: boolean = true;

  activityValues: number[] = [0, 100];

  constructor(private securitydata: SecurityService) {}

  ngOnInit() {
      this.securitydata.getCustomersLarge().then((customers) => {
          this.customers = customers;
          this.loading = false;

          this.customers.forEach((customer) => (customer.date = new Date(<Date>customer.date)));
      });

      this.representatives = [
          { name: 'Amy Elsner', image: 'amyelsner.png' },
          { name: 'Anna Fali', image: 'annafali.png' },
          { name: 'Asiya Javayant', image: 'asiyajavayant.png' },
          { name: 'Bernardo Dominic', image: 'bernardodominic.png' },
          { name: 'Elwin Sharvill', image: 'elwinsharvill.png' },
          { name: 'Ioni Bowcher', image: 'ionibowcher.png' },
          { name: 'Ivan Magalhaes', image: 'ivanmagalhaes.png' },
          { name: 'Onyama Limba', image: 'onyamalimba.png' },
          { name: 'Stephen Shaw', image: 'stephenshaw.png' },
          { name: 'Xuxue Feng', image: 'xuxuefeng.png' }
      ];

      this.statuses = [
          { label: 'Unqualified', value: 'unqualified' },
          { label: 'Qualified', value: 'qualified' },
          { label: 'New', value: 'new' },
          { label: 'Negotiation', value: 'negotiation' },
          { label: 'Renewal', value: 'renewal' },
          { label: 'Proposal', value: 'proposal' }
      ];
  }

  onSearch(event: Event, dt: any) {
    const input = event.target as HTMLInputElement;
    const value = input.value;
    dt.filterGlobal(value, 'contains');
  }
  clear(dt: any) {
    // Clear the filter by calling the filterGlobal method with an empty string
    dt.filterGlobal('', 'contains');
}

  getSeverity(status: string): 'success' | 'secondary' | 'info' | 'warning' | 'danger' | 'contrast' | undefined {
      switch (status) {
          case 'unqualified':
              return 'danger';

          case 'qualified':
              return 'success';

          case 'new':
              return 'info';

          case 'negotiation':
              return 'warning';

          case 'renewal':
              return undefined;
          
              default:
            return 'secondary';
      }
  }
}
