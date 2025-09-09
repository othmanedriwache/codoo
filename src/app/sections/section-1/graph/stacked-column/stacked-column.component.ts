import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";
import {GraphService} from "../graph.service";

@Component({
  selector: 'app-stacked-column',
  template: '<app-graph [options]="options" [theme]="theme"></app-graph>'
})
export class StackedColumnComponent implements OnInit {

  theme!: string;
  options: EChartsOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    legend: {},
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: [
      {
        type: 'category',
        data: this.graphService.getDataKey(7, 'LIST')
      }
    ],
    yAxis: [
      {
        type: 'value'
      }
    ],
    series: [
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 0',
        type: 'bar',
        emphasis: {
          focus: 'series'
        },
        data: [320, 332, 301, 334, 390, 330, 320]
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 1',
        type: 'bar',
        stack: 'Ad',
        emphasis: {
          focus: 'series'
        },
        data: [120, 132, 101, 134, 90, 230, 210]
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 2',
        type: 'bar',
        stack: 'Ad',
        emphasis: {
          focus: 'series'
        },
        data: [220, 182, 191, 234, 290, 330, 310]
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 3',
        type: 'bar',
        stack: 'Ad',
        emphasis: {
          focus: 'series'
        },
        data: [150, 232, 201, 154, 190, 330, 410]
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 4',
        type: 'bar',
        data: [862, 1018, 964, 1026, 1679, 1600, 1570],
        emphasis: {
          focus: 'series'
        },
        markLine: {
          lineStyle: {
            type: 'dashed'
          },
          data: [[{type: 'min'}, {type: 'max'}]]
        }
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 5',
        type: 'bar',
        barWidth: 5,
        stack: 'Search Engine',
        emphasis: {
          focus: 'series'
        },
        data: [620, 732, 701, 734, 1090, 1130, 1120]
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 6',
        type: 'bar',
        stack: 'Search Engine',
        emphasis: {
          focus: 'series'
        },
        data: [120, 132, 101, 134, 290, 230, 220]
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 7',
        type: 'bar',
        stack: 'Search Engine',
        emphasis: {
          focus: 'series'
        },
        data: [60, 72, 71, 74, 190, 130, 110]
      },
      {
        name: this.translationService.translate('GLOBAL.ITEM') + ' 8',
        type: 'bar',
        stack: 'Search Engine',
        emphasis: {
          focus: 'series'
        },
        data: [62, 82, 91, 84, 109, 110, 120]
      }
    ]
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




