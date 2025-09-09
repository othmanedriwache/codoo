import {Component, OnInit,} from '@angular/core';
import {ProductService} from "../services/productservice";
import {Product} from "../entities/product";
import {animate, state, style, transition, trigger} from "@angular/animations";

@Component({
  selector: 'datatable-row-expansion',
  templateUrl: './row-expansion.component.html',
  animations: [
    trigger('rowExpansionTrigger', [
      state('void', style({
        transform: 'translateX(-10%)',
        opacity: 0
      })),
      state('active', style({
        transform: 'translateX(0)',
        opacity: 1
      })),
      transition('* <=> *', animate('400ms cubic-bezier(0.86, 0, 0.07, 1)'))
    ])
  ]
})

export class RowExpansionComponent implements OnInit {

  products: Product[] = [];

  constructor(private productService: ProductService) {
  }

  ngOnInit() {
    this.products = this.productService.generateProductWithSubProducts(15);
  }
}
