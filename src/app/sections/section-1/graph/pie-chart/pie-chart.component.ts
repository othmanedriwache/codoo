import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";
import {GraphService} from "../graph.service";

@Component({
  selector: 'app-pie-chart',
  template: '<app-graph [options]="options" [theme]="theme"></app-graph>'
})
export class PieChartComponent implements OnInit {

  theme!: string;
  options: EChartsOption = {
    title: {
      text: this.translationService.translate("SECTION_1.CHART_GRAPH.PIE_CHART"),
      textAlign: "left",
      top: 5
    },
    tooltip: {
      trigger: 'item',
    },
    legend: {
      orient: 'vertical',
      right: 'right',
    },
    series: [
      {
        name: 'Usage',
        type: 'pie',
        radius: '60%',
        top: 80,
        data:
          this.graphService.getDataKeyValueWithTotalValue(5, "ITEM", 100),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  };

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




