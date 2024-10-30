import { Component, OnInit } from '@angular/core';
import { ImportsModule } from '../../../../../../imports';
import { ProductService } from '../../../../../../services/product.service';
import { Product } from '../../../../../../domain/product';


interface Column {
  field: string;
  header: string;
}

@Component({
  selector: 'app-table-responsive',
  standalone: true,
  imports: [ImportsModule],
  providers: [ProductService,],
  templateUrl: './table-responsive.component.html',
  styleUrl: './table-responsive.component.scss'
})
export class TableResponsiveComponent implements OnInit{

  products!: Product[];

  cols!: Column[];

  constructor(private productService: ProductService) {}

  ngOnInit() {
      this.productService.getProductsMini().then((data) => {
          this.products = data;
      });

      this.cols = [
          { field: 'code', header: 'Code' },
          { field: 'name', header: 'Name' },
          { field: 'category', header: 'Category' },
          { field: 'quantity', header: 'Quantity' },
          { field: 'inventoryStatus', header: 'Status' },
          { field: 'rating', header: 'Rating' }
      ];
  }

  getSeverity(status: string): "success" | "warning" | "danger" | "secondary" | "info" | "contrast" | undefined {
      switch (status) {
          case 'INSTOCK':
              return 'success';
          case 'LOWSTOCK':
              return 'warning';
          case 'OUTOFSTOCK':
              return 'danger';
              default:
                return undefined;
      }
  }

}
