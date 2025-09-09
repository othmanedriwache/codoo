import {Component, Input, OnInit} from '@angular/core';
import {EChartsOption} from 'echarts';

@Component({
  selector: 'app-graph',
  templateUrl: 'graph.component.html'
})
export class GraphComponent implements OnInit {

  @Input() options !: EChartsOption;
  @Input() theme: string = '';

  ngOnInit(): void {
  }

}
