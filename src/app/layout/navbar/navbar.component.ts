import {Component, OnInit} from '@angular/core';
import {LoaderService} from "../../services/loader.service";
import {Observable} from "rxjs";
import {LayoutService} from "../layout.service";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  _themeColor$!: Observable<string>;

  constructor(public loaderService: LoaderService, private layoutService: LayoutService,) {
  }

  ngOnInit(): void {
    this._themeColor$ = this.layoutService.themeColor$;
  }


}
