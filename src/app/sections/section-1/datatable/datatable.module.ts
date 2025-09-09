import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {DatatableRoutingModule} from "./datatable-routing.module";
import {HttpClientModule} from "@angular/common/http";
import {LazyComponent} from "./lazy/lazy.component";
import {CustomerService} from "./services/customer.service";

import {SharedModule} from "../../../shared/shared.module";
import {GridLinesComponent} from "./grid-lines/grid-lines.component";
import {BasicComponent} from "./basic/basic.component";
import {ColumnGroupComponent} from "./column-group/column-group.component";
import {RowExpansionComponent} from "./row-expansion/row-expansion.component";
import {EditComponent} from "./edit/edit.component";
import {ReorderComponent} from "./reorder/reorder.component";
import {ResponsiveComponent} from "./responsive/responsive.component";
import {ExportComponent} from "./export/export.component";


@NgModule({
  declarations: [
    LazyComponent,
    BasicComponent,
    GridLinesComponent,
    ColumnGroupComponent,
    RowExpansionComponent,
    EditComponent,
    ReorderComponent,
    ResponsiveComponent,
    ExportComponent
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    DatatableRoutingModule,
    ReactiveFormsModule,
    FormsModule,
    SharedModule
  ],
  providers: [
    CustomerService
  ]
})
export class DatatableModule {
}
