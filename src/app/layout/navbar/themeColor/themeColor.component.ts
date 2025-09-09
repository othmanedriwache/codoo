import {Component, OnInit} from '@angular/core';
import {Observable} from "rxjs";
import {LayoutService} from "../../layout.service";
import {SessionService} from "../../../core/session.service";

@Component({
  selector: 'app-theme-color',
  templateUrl: './themeColor.component.html',
})
export class ThemeColorComponent implements OnInit {

  _themeColor$!: Observable<string>;
  themeColor!: string;

  constructor(private layoutService: LayoutService, private sessionService: SessionService) {
  }

  ngOnInit(): void {
    this._themeColor$ = this.layoutService.themeColor$;
    this._themeColor$.subscribe((themeColor: string) => {
      this.themeColor = themeColor;
    });
  }

  setTheme(theme: string): void {
    this.sessionService.setItem("selected-theme", theme);
    this.layoutService.setThemeColor(theme);
  }

}
