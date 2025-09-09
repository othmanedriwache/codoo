import {Component, OnInit} from "@angular/core";
import {ProductService} from "../services/productservice";
import {Product} from "../entities/product";

@Component({
  selector: 'datatable-grid-lines',
  templateUrl: './grid-lines.component.html'
})
export class GridLinesComponent implements OnInit {
  products!: Product[];

  constructor(private productService: ProductService) {
  }

  ngOnInit() {
    this.products = this.productService.generatePrduct(15);
  }
}
