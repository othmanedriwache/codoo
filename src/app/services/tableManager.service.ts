import {Injectable} from '@angular/core';
import {PRIMARY_OUTLET, Router} from "@angular/router";
import {SessionService} from "../core/session.service";

@Injectable()
export class TableManagerService {

  selectedColumns: any[] = [];

  dataTableName = '';

  firstInit = false;

  constructor(private router: Router,
              private sessionService: SessionService) {
    this.initDataTableName();
    this.initSelectedColumns();
  }

  initDataTableName() {
    let dataTableName = 'datatable_info_';
    if (this.router.parseUrl(this.router.url).root.hasChildren()) {
      this.router.parseUrl(this.router.url).root.children[PRIMARY_OUTLET].segments.forEach(value =>
        dataTableName += value.path.toLowerCase() + '_'
      )
    }
    this.dataTableName = dataTableName;
  }

  initSelectedColumns() {
    if (this.sessionService.getItem(this.dataTableName) == null) {
      this.firstInit = true;
    } else {
      this.selectedColumns = JSON.parse(this.sessionService.getItem(this.dataTableName)) ?? [];
    }
  }

  checkColumnSelected(value: string) {
    return (this.firstInit) ? this.firstInit : this.selectedColumns.includes(value);
  }

  updateSelectedColumn(selectedColumns: any[]) {
    this.sessionService.setItem(this.dataTableName, JSON.stringify(selectedColumns.map((obj: any) => {
      return (obj.field)
    })));
  }

}
