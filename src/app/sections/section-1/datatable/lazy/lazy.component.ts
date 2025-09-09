import {Component, Input, OnInit, ViewChild} from '@angular/core';
import {LazyLoadEvent} from "primeng/api";
import {CustomerService} from "../services/customer.service";
import {Customer} from "../entities/customer";
import {Table} from "primeng/table";
import {TranslateService} from "@ngx-translate/core";
import {TableManagerService} from "../../../../services/tableManager.service";


@Component({
  selector: 'datatable-datatable-lazy',
  templateUrl: './lazy.component.html',
  providers: [
    TableManagerService]
})
export class LazyComponent implements OnInit {

  @ViewChild("mydt", {static: false}) public mydt!: Table;

  customers!: Customer[];

  totalRecords!: number;

  dataTableName!: string;

  cols!: any[];
  loading!: boolean;
  selectAll: boolean = false;
  selectedCustomers!: Customer[];

  constructor(private customerService: CustomerService,
              private readonly translateService: TranslateService,
              private tableManagerService: TableManagerService) {
  }

  _selectedColumns!: any[];

  @Input() get selectedColumns(): any[] {
    return this._selectedColumns;
  }

  set selectedColumns(val: any) {
    this._selectedColumns = this.cols.filter(col => val.includes(col));
    this.tableManagerService.updateSelectedColumn(this._selectedColumns);
  }

  ngOnInit(): void {
    this._initTableView()
  }

  loadCustomers(event: LazyLoadEvent) {
    this.loading = true;
    this.customerService.getCustomers({lazyEvent: JSON.stringify(event)}).then(res => {
      this.customers = res.customers;
      this.totalRecords = res.totalRecords;
      this.loading = false;
      // @ts-ignore
      document.getElementById('tableRefresh').click()
    })
  }

  onSelectionChange(value = []) {
    this.selectAll = value.length === this.totalRecords;
    this.selectedCustomers = value;
  }

  // @ts-ignore
  onSelectAllChange(event) {
    const checked = event.checked;
    if (checked) {
      this.customerService.getCustomers().then(res => {
        this.selectedCustomers = res.customers;
        this.selectAll = true;
      });
    } else {
      this.selectedCustomers = [];
      this.selectAll = false;
    }
  }

  set() {
    this.mydt.filter("c", 'name', 'startsWith');
    this.mydt.filter("e", 'country.name', 'startsWith');
  }

  clear() {
    this.mydt.clear();
    // this.mydt.filter('', 'name', 'startsWith');
    // this.mydt.filter('', 'country.name', 'startsWith');
  }

  // @ts-ignore
  onRowSelect(event) {
    console.log("onRowSelect: ", event.data.name);
  }

  // @ts-ignore
  onRowUnselect(event) {
    console.log("onRowUnselect: ", event.data.name);
  }

  translateGlobal(word: string): string {
    return this.translateService.instant(word);
  }

  private _initTableView() {
    this.loading = true;
    this.cols = [
      {
        field: 'name',
        header: this.translateGlobal('GLOBAL.NAME'),
        default: this.tableManagerService.checkColumnSelected('name')
      },
      {
        field: 'country.name',
        header: this.translateGlobal('GLOBAL.COUNTRY'),
        default: this.tableManagerService.checkColumnSelected('country.name')
      },
      {
        field: 'company',
        header: this.translateGlobal('GLOBAL.COMPANY'),
        default: this.tableManagerService.checkColumnSelected('company')
      },
      {
        field: 'representative.name',
        header: this.translateGlobal('GLOBAL.REPRESENTATIVE'),
        default: this.tableManagerService.checkColumnSelected('representative.name')
      }
    ];
    this._selectedColumns = this.cols.filter(col => col.default);
  }
}
