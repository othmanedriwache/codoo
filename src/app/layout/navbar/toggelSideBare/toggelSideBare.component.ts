import {Component, ElementRef, OnInit} from '@angular/core';
import {LayoutService} from "../../layout.service";

@Component({
  selector: 'app-toggel-sidebar',
  templateUrl: './toggelSideBare.component.html',

})
export class ToggelSideBareComponent implements OnInit {

  constructor(private elementRef: ElementRef, private layoutService: LayoutService) {
  }

  toggelSideBare() {
    this.layoutService.toggelSideBare();
  }

  ngOnInit(): void {
  }
}
