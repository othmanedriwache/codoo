import {Component, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';
import {LayoutService} from "../../../../layout/layout.service";

@Component({
  selector: 'app-font-chart',
  templateUrl: './font-chart.component.html'
})
export class FontChartComponent implements OnInit {
  words: Word[] = [];
  options: EChartsOption[] = [];

  constructor(private layoutService: LayoutService) {
  }

  ngOnInit(): void {
    this.layoutService.themeColor$.subscribe(
      result => {
        this.updateWord(result);
      }
    )
  };

  updateWord(theme: string = 'theme-main') {
    this.words = [];
    if (theme == 'theme-main' || theme == 'theme-light') {
      this.words.push(new Word('C', '#000'));
      this.words.push(new Word('O', '#ecc94b'));
      this.words.push(new Word('D', '#000'));
      this.words.push(new Word('O', '#ecc94b'));
      this.words.push(new Word('O', '#ecc94b'));
    } else {
      this.words.push(new Word('C', '#fff'));
      this.words.push(new Word('O', '#ecc94b'));
      this.words.push(new Word('D', '#fff'));
      this.words.push(new Word('O', '#ecc94b'));
      this.words.push(new Word('O', '#ecc94b'));
    }

    this.initOptions();

  }

  initOptions() {
    this.options = [];
    this.words.forEach(word => {
      this.options.push(
        {
          graphic: {
            elements: [
              {
                type: 'text',
                left: 'center',
                top: 'center',

                style: {
                  text: word.name,
                  fontSize: 80,
                  fontWeight: 'bold',
                  fontFamily: 'fangsong',
                  lineDash: [0, 200],
                  lineDashOffset: 0,
                  fill: 'transparent',
                  lineWidth: 1,
                  stroke: word.color,
                },
                keyframeAnimation: {
                  duration: 5000,
                  loop: false,
                  keyframes: [
                    {
                      percent: 0.7,
                      style: {
                        fill: 'transparent',
                        lineDashOffset: 200,
                        lineDash: [200, 0]
                      }
                    },
                    {
                      // Stop for a while.
                      percent: 0.8,
                      style: {
                        fill: 'transparent'
                      }
                    },
                    {
                      percent: 1,
                      style: {
                        fill: word.color
                      }
                    }
                  ]
                }
              }
            ]
          }
        }
      )
    })
  }


}

export class Word {
  name: string = '';
  color: string = '';

  constructor(name: string, color: string) {
    this.name = name;
    this.color = color;
  }
}




