import {Component, OnInit,} from '@angular/core';
import {TranslationService} from "@i18n/translation.service";

@Component({
  selector: 'datatable-column-group',
  templateUrl: './column-group.component.html',
})

export class ColumnGroupComponent implements OnInit {
  sales!: any[];

  lastYearTotal!: number;

  thisYearTotal!: number;

  constructor(private translationService: TranslationService) {

  }

  ngOnInit() {
    this.sales = [
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 1',
        lastYearSale: 51,
        thisYearSale: 40,
        lastYearProfit: 54406,
        thisYearProfit: 43342
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 2',
        lastYearSale: 83,
        thisYearSale: 9,
        lastYearProfit: 423132,
        thisYearProfit: 312122
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 3',
        lastYearSale: 38,
        thisYearSale: 5,
        lastYearProfit: 12321,
        thisYearProfit: 8500
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 4',
        lastYearSale: 49,
        thisYearSale: 22,
        lastYearProfit: 745232,
        thisYearProfit: 65323
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 5',
        lastYearSale: 17,
        thisYearSale: 79,
        lastYearProfit: 643242,
        thisYearProfit: 500332
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 6',
        lastYearSale: 52,
        thisYearSale: 65,
        lastYearProfit: 421132,
        thisYearProfit: 150005
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 7',
        lastYearSale: 82,
        thisYearSale: 12,
        lastYearProfit: 131211,
        thisYearProfit: 100214
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 8',
        lastYearSale: 44,
        thisYearSale: 45,
        lastYearProfit: 66442,
        thisYearProfit: 53322
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 9',
        lastYearSale: 90,
        thisYearSale: 56,
        lastYearProfit: 765442,
        thisYearProfit: 296232
      },
      {
        product: this.translationService.translate('GLOBAL.ITEM') + ' 10',
        lastYearSale: 75,
        thisYearSale: 54,
        lastYearProfit: 21212,
        thisYearProfit: 12533
      }
    ];

    this.calculateLastYearTotal();
    this.calculateThisYearTotal();
  }

  calculateLastYearTotal() {
    let total = 0;
    for (let sale of this.sales) {
      total += sale.lastYearProfit;
    }

    this.lastYearTotal = total;
  }

  calculateThisYearTotal() {
    let total = 0;
    for (let sale of this.sales) {
      total += sale.thisYearProfit;
    }

    this.thisYearTotal = total;
  }
}
