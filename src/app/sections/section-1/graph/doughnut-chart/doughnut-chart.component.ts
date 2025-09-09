import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";
import {GraphService} from "../graph.service";
import {TranslationService} from "@i18n/translation.service";

@Component({
  selector: 'app-doughnut-chart',
  template: '<app-graph [options]="options" [theme]="theme" ></app-graph>'
})
export class DoughnutChartComponent implements OnInit {

  options: EChartsOption = {
    title: {
      text: this.translationService.translate("SECTION_1.CHART_GRAPH.DOUGHNUNT_CHART"),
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
        radius: ['40%', '70%'],
        top: 80,
        data: this.graphService.getDataKeyValueWithTotalValue(6, 'ITEM', 100),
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




