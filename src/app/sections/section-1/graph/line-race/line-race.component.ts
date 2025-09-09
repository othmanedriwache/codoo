import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";
import {GraphService} from "../graph.service";
import {LineRaceService} from "./line-race.service";

@Component({
  selector: 'app-line-race',
  template: '<app-graph [options]="options" [theme]="theme"></app-graph>'
})
export class LineRaceComponent implements OnInit {

  _rawData: any = this.lineRaceService.LIFE_EXPECTANCY;
  countries = this.lineRaceService.countries;
  datasetWithFilters = [];
  seriesList = [];
  options!: EChartsOption;

  theme!: string;

  constructor(private layoutService: LayoutService
    , private readonly translationService: TranslationService,
              private graphService: GraphService,
              private lineRaceService: LineRaceService) {
  }

  ngOnInit(): void {
    this.initData();
    this.initOptions();
    this.layoutService.themeColor$.subscribe(
      theme => {
        this.updateTheme(theme);
      }
    )
  }

  initData() {
    this.countries.forEach(country => {
      var datasetId = 'dataset_' + country;
      // @ts-ignore
      this.datasetWithFilters.push({
        id: datasetId,
        fromDatasetId: 'dataset_raw',
        transform: {
          type: 'filter',
          config: {
            and: [
              {dimension: 'Year', gte: 1950},
              {dimension: 'Country', '=': country}
            ]
          }
        }
      });
      // @ts-ignore
      this.seriesList.push({
        type: 'line',
        datasetId: datasetId,
        showSymbol: false,
        name: country,
        endLabel: {
          show: true,
          formatter: function (params: any) {
            return params.value[3] + ': ' + params.value[0];
          }
        },
        labelLayout: {
          moveOverlap: 'shiftY'
        },
        emphasis: {
          focus: 'series'
        },
        encode: {
          x: 'Year',
          y: 'Income',
          label: ['Country', 'Income'],
          itemName: 'Year',
          tooltip: ['Income']
        }
      });
    })
  }

  initOptions() {


    this.options = {
      animationDelay: 500,
      animationEasing: 'elasticOut',
      animationDelayUpdate: 1000,
      dataset: [
        {
          id: 'dataset_raw',
          source: this._rawData
        },
        ...(this.datasetWithFilters)
      ],
      title: {
        text: this.translationService.translate("SECTION_1.CHART_GRAPH.LINE_RACE")
      },
      tooltip: {
        order: 'valueDesc',
        trigger: 'axis'
      },
      xAxis: {
        type: 'category',
        nameLocation: 'middle'
      },
      yAxis: {
        name: 'Income'
      },
      grid: {
        right: 140
      },
      series: this.seriesList
    }


  }

  updateTheme(theme: string = 'theme-main') {
    if (theme != 'theme-dark')
      this.theme = 'default'
    else
      this.theme = 'theme-dark'
  }

}





