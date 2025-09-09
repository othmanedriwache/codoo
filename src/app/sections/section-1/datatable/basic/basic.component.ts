import {Component, OnInit,} from '@angular/core';
import {ProductService} from "../services/productservice";
import {Product} from "../entities/product";

@Component({
  selector: 'datatable-basic',
  templateUrl: './basic.component.html',
})

export class BasicComponent implements OnInit {

  products: Product[] = [];

  constructor(private productService: ProductService) {
  }

  ngOnInit() {
    this.products = this.productService.generatePrduct(15);
  }
}
