import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";
import {GraphService} from "../graph.service";

@Component({
  selector: 'app-line-chart',
  template: '<app-graph [options]="options" [theme]="theme"></app-graph>'
})
export class LineChartComponent implements OnInit {

  xAxisData = [];
  data1 = [];
  data2 = [];
  options: EChartsOption = {
    legend: {
      data: this.graphService.getDataKey(2, "LINE"),
      align: 'right',
      top: 5,
      left: 0
    },
    tooltip: {
      trigger: 'axis',
    },
    xAxis: {
      data: this.xAxisData,
      silent: false,
      splitLine: {
        show: false,
      },
    },
    toolbox: {
      show: true,
      feature: {
        dataZoom: {
          yAxisIndex: 'none',
        },
        dataView: {readOnly: false},
        magicType: {type: ['line', 'bar']},
        restore: {},
        saveAsImage: {},
      },
    },
    yAxis: {},
    series: [
      {
        name: this.translationService.translate("GLOBAL.LINE") + ' ' + 0,
        type: 'line',
        data: this.data1,
        markPoint: {
          data: [{type: 'max', name: 'Max'}],
        },
        animationDelay: (idx) => idx * 10,
      },
      {
        name: this.translationService.translate("GLOBAL.LINE") + ' ' + 1,
        type: 'line',
        data: this.data2,
        animationDelay: (idx) => idx * 10 + 100,
      },
    ],
    animationEasing: 'elasticOut',
    animationDelayUpdate: (idx) => idx * 5,
  };
  theme!: string;

  constructor(private layoutService: LayoutService
    , private readonly translationService: TranslationService,
              private graphService: GraphService) {
  }

  ngOnInit(): void {
    for (let i = 0; i < 30; i++) {
      // @ts-ignore
      this.xAxisData.push('p' + i);
      // @ts-ignore
      this.data1.push(Math.round(Math.random() * (i + 1) * 10));
      // @ts-ignore
      this.data2.push(Math.round((Math.cos(i / 5) * (i / 5 - 10) + i / 6) * 5));
    }
    this.layoutService.themeColor$.subscribe(
      theme => {
        this.updateTheme(theme);
      }
    )
  }

  updateTheme(theme: string = 'theme-main') {
    if (theme != 'theme-dark')
      this.theme = 'default'
    else
      this.theme = 'theme-dark'
  }
}




