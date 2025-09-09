import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";
import {GraphService} from "../graph.service";


@Component({
  selector: 'app-analytic-graph',
  template: '<app-graph [options]="options" [theme]="theme"></app-graph>'
})
export class AnalyticGraphComponent implements OnInit {

  translatePrefix = 'SECTION_1.CHART_GRAPH'

  itemsNumber = 8;

  options: EChartsOption = {
    title: {
      text: this.translationService.translateWithPrefix("SECTION_1.CHART_GRAPH", "ANALYTIC_GRAPH"),
      textAlign: "left",
      top: 5
    },
    tooltip: {
      trigger: "item",
      formatter: "{a} <br/>{b} : {c} ({d}%)"
    },
    legend: {
      top: 40,
      orient: "horizontal",
      data: this.graphService.getDataKey(7, 'ITEM')
    },
    calculable: true,
    series: [
      {
        top: 80,
        name: this.translationService.translateWithPrefix("GLOBAL", "AREA"),
        type: "pie",
        radius: [30, 110],
        roseType: "area",
        data: this.graphService.getDataKeyValue(7, 'ITEM', 15, 50)
      }
    ]
  };

  theme!: string;

  constructor(private layoutService: LayoutService,
              private readonly translationService: TranslationService,
              private graphService: GraphService) {
  }

  ngOnInit(): void {
    this.layoutService.themeColor$.subscribe(
      theme => {
        this.updateTheme(theme);
      }
    )
  };

  updateTheme(theme: string = 'theme-main') {
    if (theme != 'theme-dark')
      this.theme = 'default'
    else
      this.theme = 'theme-dark'
  }
}
