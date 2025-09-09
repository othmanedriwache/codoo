import {Component, OnInit,} from '@angular/core';
import {ProductService} from "../services/productservice";
import {Product} from "../entities/product";
import {MessageService, SelectItem} from "primeng/api";

@Component({
  templateUrl: './edit.component.html',
  providers: [MessageService],
  styles: [
    `
      :host ::ng-deep .p-cell-editing {
        padding-top: 0 !important;
        padding-bottom: 0 !important;
      }
    `
  ]
})
export class EditComponent implements OnInit {
  products1!: Product[];

  products2!: Product[];

  statuses!: SelectItem[];

  clonedProducts: { [s: string]: Product } = {};

  constructor(private productService: ProductService, private messageService: MessageService) {
  }

  ngOnInit() {
    this.products1 = this.productService.generatePrduct(15);
    this.products2 = this.productService.generatePrduct(15);
    this.statuses = [
      {label: 'In Stock', value: 'INSTOCK'},
      {label: 'Low Stock', value: 'LOWSTOCK'},
      {label: 'Out of Stock', value: 'OUTOFSTOCK'}
    ];
  }

  onRowEditInit(product: Product) {
    // @ts-ignore
    this.clonedProducts[product.id] = {...product};
  }

  onRowEditSave(product: Product) {
    // @ts-ignore
    if (product.price > 0) {
      // @ts-ignore
      delete this.clonedProducts[product.id];
      this.messageService.add({severity: 'success', summary: 'Success', detail: 'Product is updated'});
    } else {
      this.messageService.add({severity: 'error', summary: 'Error', detail: 'Invalid Price'});
    }
  }

  onRowEditCancel(product: Product, index: number) {
    // @ts-ignore
    this.products2[index] = this.clonedProducts[product.id];
    // @ts-ignore
    delete this.clonedProducts[product.id];
  }
}

