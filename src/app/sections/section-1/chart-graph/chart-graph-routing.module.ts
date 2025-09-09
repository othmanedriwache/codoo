import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AnalyticGraphComponent} from "../graph/analytic-graph/analytic-graph.component";
import {DoughnutChartComponent} from "../graph/doughnut-chart/doughnut-chart.component";
import {GradientStackedComponent} from "../graph/gradient-stacked/gradient-stacked.component";
import {LineChartComponent} from "../graph/line-chart/line-chart.component";
import {MapChartComponent} from "../graph/map-chart/map-chart.component";
import {PieChartComponent} from "../graph/pie-chart/pie-chart.component";
import {ProportionRowsersComponent} from "../graph/proportion-rowsers/proportion-rowsers.component";
import {RainfallEvaporationComponent} from "../graph/rainfall-evaporation/rainfall-evaporation.component";
import {StackedColumnComponent} from "../graph/stacked-column/stacked-column.component";
import {LineRaceComponent} from "../graph/line-race/line-race.component";
import {BittrexChartComponent} from "../graph/bittrex-chart/bittrex-chart.compontent";


const routes: Routes = [
  {
    path: "analytic_graph",
    component: AnalyticGraphComponent
  },
  {
    path: "bittrex",
    component: BittrexChartComponent
  },
  {
    path: "doughnut_chart",
    component: DoughnutChartComponent
  },
  {
    path: "gradient_stacked",
    component: GradientStackedComponent
  },
  {
    path: "line_chart",
    component: LineChartComponent
  },
  {
    path: "line_race",
    component: LineRaceComponent
  },
  {
    path: "map_chart",
    component: MapChartComponent
  },
  {
    path: "pie_chart",
    component: PieChartComponent
  },
  {
    path: "proportion_rowers",
    component: ProportionRowsersComponent
  },
  {
    path: "rainfall_evaporation",
    component: RainfallEvaporationComponent
  },
  {
    path: "stacked_column",
    component: StackedColumnComponent
  },

];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: []
})
export class ChartGraphRoutingModule {

}
