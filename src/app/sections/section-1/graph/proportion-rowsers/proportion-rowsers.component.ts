import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";
import {GraphService} from "../graph.service";

@Component({
  selector: 'app-proportion-rowsers',
  template: '<app-graph [options]="options" [theme]="theme"></app-graph>'
})
export class ProportionRowsersComponent implements OnInit {
  series: any[] = [];

  theme!: string;
// @ts-ignore
  options: EChartsOption = {
    title: {
      text: this.translationService.translate('SECTION_1.CHART_GRAPH.PROPORTION_ROWRSERS'),
      top: 10,
      left: 10
    },
    tooltip: {
      trigger: 'item'
    },
    legend: {
      type: 'scroll',
      bottom: 10,
      data: (function () {
        var list = [];
        for (var i = 1; i <= 28; i++) {
          list.push(i + 2000 + '');
        }
        return list;
      })()
    },
    visualMap: {
      top: 'middle',
      right: 10,
      color: ['red', 'yellow'],
      calculable: true
    },
    radar: {
      indicator: this.graphService.getDataKeyValue(5, 'ITEM', 0, 400)
    },
    series: this.series
  };

  constructor(private layoutService: LayoutService,
              private readonly translationService: TranslationService,
              private graphService: GraphService) {
  }

  ngOnInit(): void {
    this.initSeries();
    this.layoutService.themeColor$.subscribe(
      theme => {
        this.updateTheme(theme);
      }
    )
  };

  initSeries() {

    for (var i = 1; i <= 28; i++) {
      this.series.push({
        type: 'radar',
        symbol: 'none',
        lineStyle: {
          width: 1
        },
        emphasis: {
          areaStyle: {
            color: 'rgba(0,250,0,0.3)'
          }
        },
        data: [
          {
            value: [
              (40 - i) * 10,
              (38 - i) * 4 + 60,
              i * 5 + 10,
              i * 9,
              (i * i) / 2
            ],
            name: i + 2000 + ''
          }
        ]
      });
    }
  }


  updateTheme(theme: string = 'theme-main') {
    if (theme != 'theme-dark')
      this.theme = 'default'
    else
      this.theme = 'theme-dark'
  }
}
