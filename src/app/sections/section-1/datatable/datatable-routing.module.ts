import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {LazyComponent} from "./lazy/lazy.component";
import {BasicComponent} from "./basic/basic.component";
import {GridLinesComponent} from "./grid-lines/grid-lines.component";
import {ColumnGroupComponent} from "./column-group/column-group.component";
import {RowExpansionComponent} from "./row-expansion/row-expansion.component";
import {EditComponent} from "./edit/edit.component";
import {ReorderComponent} from "./reorder/reorder.component";
import {ResponsiveComponent} from "./responsive/responsive.component";
import {ExportComponent} from "./export/export.component";


const routes: Routes = [
  {
    path: "lazy",
    component: LazyComponent
  },
  {
    path: "basic",
    component: BasicComponent
  },
  {
    path: "grid_lines",
    component: GridLinesComponent
  },
  {
    path: "column_group",
    component: ColumnGroupComponent
  },
  {
    path: "row_expansion",
    component: RowExpansionComponent
  },
  {
    path: "edit",
    component: EditComponent
  },
  {
    path: "reorder",
    component: ReorderComponent
  },

  {
    path: "responsive",
    component: ResponsiveComponent
  },
  {
    path: "export",
    component: ExportComponent
  },

];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: []
})
export class DatatableRoutingModule {

}
