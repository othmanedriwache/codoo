import {Component, OnInit,} from '@angular/core';
import {ProductService} from "../services/productservice";
import {Product} from "../entities/product";

@Component({
  selector: 'datatable-responsive',
  templateUrl: './responsive.component.html',
})

export class ResponsiveComponent implements OnInit {

  products: Product[] = [];

  constructor(private productService: ProductService) {
  }

  ngOnInit() {
    this.products = this.productService.generatePrduct(15);
  }
}
