import {Component, OnInit,} from '@angular/core';
import {ProductService} from "../services/productservice";
import {Product} from "../entities/product";
import {TranslationService} from "@i18n/translation.service";

@Component({
  selector: 'datatable-reorder',
  templateUrl: './reorder.component.html',
})

export class ReorderComponent implements OnInit {

  products: Product[] = [];

  cols!: any[];


  constructor(private productService: ProductService, private translationService: TranslationService) {
  }

  ngOnInit() {
    this.products = this.productService.generatePrduct(15);

    this.cols = [
      {field: 'code', header: this.translationService.translate('GLOBAL.CODE')},
      {field: 'name', header: this.translationService.translate('GLOBAL.NAME')},
      {field: 'category', header: this.translationService.translate('GLOBAL.CATEGORY')},
      {field: 'quantity', header: this.translationService.translate('GLOBAL.QUANTITY')}
    ];
  }

}
