import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';

import * as echarts from 'echarts';
import {MapChartService} from "./map-chart.service";
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "@i18n/translation.service";

@Component({
  selector: 'app-map-chart',
  templateUrl: './map-chart.component.html'
})
export class MapChartComponent implements OnInit {

  @ViewChild('chart') chart!: ElementRef;


  mapLoaded = false;
  options = {};
  down = false;

  ctprvnList = [];
  sigList = [];
  showBorough = false;

  ctprvn = '0';
  sig = '';
  theme!: string;


  constructor(private mapChartService: MapChartService,
              private layoutService: LayoutService
    , private readonly translationService: TranslationService) {
  }

  ngOnInit(): void {
    this.loadGeoJSON();
    this.layoutService.themeColor$.subscribe(
      theme => {
        this.updateTheme(theme);
      }
    )
  }

  mouseUp(params: any): void {
    if (!this.down) {
      return;
    }
    this.down = false;
    if (params.data.code.length == 2) {
      this.ctprvn = params.data.code;
      this.loadGeoJSON();
    } else {
      this.sig = params.data.code;
    }
  }

  mouseDown(params: any): void {
    this.down = true;
  }

  mouseMove(params: any): void {
    this.down = false;
  }

  onChangeSig(): void {
  }

  updateTheme(theme: string = 'theme-main') {
    if (theme != 'theme-dark')
      this.theme = 'default'
    else
      this.theme = 'theme-dark'
  }

  private loadGeoJSON(): void {

    this.mapLoaded = false;

    let geoJson = this.mapChartService.getMap();

    this.setSelectItems(geoJson);
    this.mapLoaded = true;
    // @ts-ignore
    echarts.registerMap('Korea', geoJson);

    this.options = {
      title: {
        text: this.translationService.translate("SECTION_1.CHART_GRAPH.MAP_CHART"),
        top: 5,
        left: 0
      },
      tooltip: {
        trigger: 'item',
        formatter: '{b}<br/>{c}'
      },
      toolbox: {
        show: true,
        orient: 'vertical',
        left: 'right',
        top: 'center',
        feature: {
          dataView: {
            title: this.translationService.translate("GLOBAL.EDIT"),
            readOnly: false,
          },
          saveAsImage: {
            title: this.translationService.translate("GLOBAL.DOWNLOAD")
          }
        }
      },
      visualMap: {
        min: 800,
        max: 50000,
        text: [this.translationService.translate("GLOBAL.MAX"),
          this.translationService.translate("GLOBAL.MIN")],
        realtime: false,
        calculable: true,
        inRange: {
          color: ['#e0ffff', '#006edd']
        }
      },
      animation: true,
      animationDurationUpdate: 1000,
      animationEasingUpdate: 'cubicInOut',
      series: [
        {
          name: 'KoreaMap',
          type: 'map',
          mapType: 'Korea', // map type should be registered
          roam: true,
          // center: this.mapCenter,
          zoom: 1.2,
          selectedMode: 'single',
          scaleLimit: {
            min: 1,
            max: 4
          },
          label: {
            normal: {
              show: true,
              formatter: '{b}\n({c})',
              position: 'inside',
              backgroundColor: '#fff',
              padding: [4, 5],
              borderRadius: 3,
              borderWidth: 1,
              borderColor: 'rgba(0,0,0,0.5)',
              color: '#777',
              rich: {
                b: {
                  backgroundColor: 'yellow'
                }
              }
            }
          },
          itemStyle: {
            normal: {
              borderColor: 'rgba(0, 0, 0, 0.2)'
            },
            emphasis: {
              areaColor: 'red',
              shadowOffsetX: 0,
              shadowOffsetY: 0,
              shadowBlur: 20,
              borderWidth: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          },
          data: this.generateData(geoJson),
          nameMap: this.generateNameMap(geoJson)
        }
      ]
    };

  }

  private generateNameMap(geoJson: any): any {
    let nameMap = {};
    geoJson.features.forEach((feature: any) => {
      // @ts-ignore
      nameMap[feature.properties.name] = feature.properties.label;
    });

    return nameMap;
  }

  private generateData(geoJson: any): Array<any> {
    return geoJson.features.map((feature: any) => {
      return {
        code: feature.properties.code,
        name: feature.properties.label,
        value: this.generateRandomBetween(800, 50000),
        selected: this.ctprvn != '0' && feature.properties.code == this.sig
      }
    });
  }

  private generateRandomBetween(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private setSelectItems(geoJson: any): void {
    this.ctprvnList = geoJson.features.map((feature: any) => {
      return {name: feature.properties.label, value: feature.properties.code};
    });
    this.showBorough = false;
  }

}



