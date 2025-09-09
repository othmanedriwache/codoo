import {Component, OnInit} from '@angular/core';
import {EChartsOption} from "echarts";
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";
import {GraphService} from "../graph.service";

@Component({
  selector: 'app-bittrex-chart',
  template: '<app-graph [options]="options" [theme]="theme"></app-graph>'
})
export class BittrexChartComponent implements OnInit {

  data = {
    name: this.translationService.translateWithPrefix("GLOBAL", "TREE") + ' ' + 1,
    children: this.graphService.getTreeData([3, 2, 7], 'LIST', 'ITEM', 0, 4000)
  };
  data2 = {
    name: this.translationService.translateWithPrefix("GLOBAL", "TREE") + ' ' + 2,
    children: this.graphService.getTreeData([2, 4, 6], 'LIST', 'ITEM', 200, 2000)
  };

  options: EChartsOption = {
    tooltip: {
      trigger: 'item',
      triggerOn: 'mousemove'
    },
    legend: {
      top: '2%',
      left: '3%',
      orient: 'vertical',
      data: [
        {
          name: this.translationService.translateWithPrefix("GLOBAL", "TREE") + ' ' + 1,
          icon: 'rectangle'
        },
        {
          name: this.translationService.translateWithPrefix("GLOBAL", "TREE") + ' ' + 2,
          icon: 'rectangle'
        }
      ],
      borderColor: '#c23531'
    },
    series: [
      {
        type: 'tree',
        name: this.translationService.translateWithPrefix("GLOBAL", "TREE") + ' ' + 1,
        data: [this.data],
        top: '5%',
        left: '7%',
        bottom: '2%',
        right: '60%',
        symbolSize: 7,
        label: {
          position: 'left',
          verticalAlign: 'middle',
          align: 'right'
        },
        leaves: {
          label: {
            position: 'right',
            verticalAlign: 'middle',
            align: 'left'
          }
        },
        emphasis: {
          focus: 'descendant'
        },
        expandAndCollapse: true,
        animationDuration: 550,
        animationDurationUpdate: 750
      },
      {
        type: 'tree',
        name: this.translationService.translateWithPrefix("GLOBAL", "TREE") + ' ' + 2,
        data: [this.data2],
        top: '20%',
        left: '60%',
        bottom: '22%',
        right: '18%',
        symbolSize: 7,
        label: {
          position: 'left',
          verticalAlign: 'middle',
          align: 'right'
        },
        leaves: {
          label: {
            position: 'right',
            verticalAlign: 'middle',
            align: 'left'
          }
        },
        expandAndCollapse: true,
        emphasis: {
          focus: 'descendant'
        },
        animationDuration: 550,
        animationDurationUpdate: 750
      }
    ]
  }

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



