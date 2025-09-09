import {NgModule} from '@angular/core';
import {DashboardComponent} from "./dashboard/dashboard.component";
import {GraphModule} from "../graph/graph.module";
import {SharedModule} from "../../../shared/shared.module";
import {DashboardRoutingModule} from "./dashboard-routing.module";
import {CommonModule} from "@angular/common";

@NgModule({
  imports: [
    DashboardRoutingModule,
    GraphModule,
    CommonModule,
    SharedModule
  ],
  declarations: [
    DashboardComponent
  ],
  exports: [],
  providers: []
})
export class DashboardModule {

}
