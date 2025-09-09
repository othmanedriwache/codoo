import {NgModule} from '@angular/core';
import {AnalyticGraphComponent} from "./analytic-graph/analytic-graph.component";
import {NgxEchartsModule} from "ngx-echarts";
import {PieChartComponent} from "./pie-chart/pie-chart.component";
import {DoughnutChartComponent} from "./doughnut-chart/doughnut-chart.component";
import {LineChartComponent} from "./line-chart/line-chart.component";
import {MapChartComponent} from "./map-chart/map-chart.component";
import {FontChartComponent} from "./font-chart/font-chart.component";
import {GraphComponent} from "./graph.component";
import {GradientStackedComponent} from "./gradient-stacked/gradient-stacked.component";
import {RainfallEvaporationComponent} from "./rainfall-evaporation/rainfall-evaporation.component";
import {LineRaceComponent} from "./line-race/line-race.component";
import {StackedColumnComponent} from "./stacked-column/stacked-column.component";
import {ProportionRowsersComponent} from "./proportion-rowsers/proportion-rowsers.component";
import {CommonModule} from "@angular/common";
import {BittrexChartComponent} from "./bittrex-chart/bittrex-chart.compontent";

const GRAPH_COMPONENTS = [
  AnalyticGraphComponent,
  PieChartComponent,
  DoughnutChartComponent,
  LineChartComponent,
  MapChartComponent,
  BittrexChartComponent,
  FontChartComponent,
  GraphComponent,
  GradientStackedComponent,
  RainfallEvaporationComponent,
  LineRaceComponent,
  StackedColumnComponent,
  ProportionRowsersComponent
];

@NgModule({
  imports: [
    NgxEchartsModule.forRoot({
      echarts: () => import("echarts")
    }),
    CommonModule,
  ],
  declarations: [
    ...GRAPH_COMPONENTS
  ],
  exports: [
    ...GRAPH_COMPONENTS
  ],
  providers: []
})
export class GraphModule {
}
