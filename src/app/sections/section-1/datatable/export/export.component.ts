import {Component, OnInit,} from '@angular/core';
import {ProductService} from "../services/productservice";
import {Product} from "../entities/product";
// @ts-ignore
import * as FileSaver from 'file-saver';
import {TranslationService} from "@i18n/translation.service";

@Component({
  selector: 'datatable-export',
  templateUrl: './export.component.html',
})

export class ExportComponent implements OnInit {
  products!: Product[];

  selectedProducts!: Product[];
  cols!: any[];
  exportColumns!: any[];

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

    this.exportColumns = this.cols.map((col) => ({title: col.header, dataKey: col.field}));
  }

  exportPdf() {
    // @ts-ignore
    import('jspdf').then((jsPDF) => {
      // @ts-ignore
      import('jspdf-autotable').then((x) => {
        // @ts-ignore
        const doc = new jsPDF.default(0, 0);
        // @ts-ignore
        doc.autoTable(this.exportColumns, this.products);
        doc.save('products.pdf');
      });
    });
  }

  exportExcel() {
    // @ts-ignore
    import('xlsx').then((xlsx) => {
      const worksheet = xlsx.utils.json_to_sheet(this.products);
      const workbook = {Sheets: {data: worksheet}, SheetNames: ['data']};
      const excelBuffer: any = xlsx.write(workbook, {bookType: 'xlsx', type: 'array'});
      this.saveAsExcelFile(excelBuffer, 'products');
    });
  }

  saveAsExcelFile(buffer: any, fileName: string): void {
    let EXCEL_TYPE = 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8';
    let EXCEL_EXTENSION = '.xlsx';
    const data: Blob = new Blob([buffer], {
      type: EXCEL_TYPE
    });
    FileSaver.saveAs(data, fileName + '_export_' + new Date().getTime() + EXCEL_EXTENSION);
  }
}
