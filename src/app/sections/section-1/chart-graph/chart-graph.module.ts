import {NgModule} from '@angular/core';
import {GraphModule} from "../graph/graph.module";
import {SharedModule} from "../../../shared/shared.module";
import {ChartGraphRoutingModule} from "./chart-graph-routing.module";

@NgModule({
  imports: [
    ChartGraphRoutingModule,
    GraphModule,
    SharedModule
  ],
  exports: [],
  providers: []
})
export class ChartGraphModule {

}
