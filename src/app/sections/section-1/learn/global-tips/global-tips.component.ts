import {Component, OnInit} from "@angular/core";
import {POSTGRES} from "./data/postgres";
import {IMAGES} from "./data/images";

@Component({
  selector: 'global-tips',
  templateUrl: './global-tips.component.html',
})
export class GlobalTipsComponent implements OnInit {
  postgres = POSTGRES;
  images = IMAGES;
  copy = false;

  ngOnInit(): void {
  }

}
