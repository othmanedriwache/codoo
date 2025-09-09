import {Inject, Injectable} from '@angular/core';
import {BehaviorSubject, Observable} from "rxjs";
import {DOCUMENT} from "@angular/common";
import {ThemeService} from "../services/theme.service";

@Injectable({
  providedIn: 'root',
})

export class LayoutService {

  public _GrayBackground: BehaviorSubject<string> =
    new BehaviorSubject<string>("hide-gray-background");

  public _sidebarStatus: BehaviorSubject<string> =
    new BehaviorSubject<string>("show-sidebar");

  public _themeColor: BehaviorSubject<string> =
    new BehaviorSubject<string>("theme-main");

  public _width: BehaviorSubject<number> =
    new BehaviorSubject<number>(window.innerWidth);

  GrayBackground: string = "";

  sidebarStatus: string = "";

  width: number = 0;

  constructor(@Inject(DOCUMENT) private _document: HTMLDocument, private themeService: ThemeService) {
    this.initLayoutProperties();
  }

  get GrayBackground$(): Observable<string> {
    return this._GrayBackground.asObservable();
  }

  get width$(): Observable<number> {
    return this._width.asObservable();
  }

  get sidebarStatus$(): Observable<string> {
    return this._sidebarStatus.asObservable();
  }

  get themeColor$(): Observable<string> {
    return this._themeColor.asObservable();
  }

  public setGrayBackground(_GrayBackground: string) {
    this._GrayBackground.next(_GrayBackground);
  }

  public setWidth(_width: number) {
    this._width.next(_width);
  }

  public setSidebarStatus(_sidebarStatus: string) {
    this._sidebarStatus.next(_sidebarStatus);
  }

  public setThemeColor(_themeColor: string) {
    this.themeService.switchTheme(_themeColor);
    this._themeColor.next(_themeColor);

  }

  public initSidebarStatus() {
    if (this.width <= 1024)
      this.setSidebarStatus("hide-sidebar");
    else
      this.setSidebarStatus("show-sidebar");
  }

  initLayoutProperties() {
    this.GrayBackground$.subscribe((GrayBackground: string) => {
      this.GrayBackground = GrayBackground;
    });

    this.sidebarStatus$.subscribe((sidebarStatus: string) => {
      this.sidebarStatus = sidebarStatus;
    });

    this.width$.subscribe((width: number) => {
      this.width = width;
    });

    this.initSidebarStatus();
  }

  hideGrayBackground() {
    if (this.GrayBackground == "show-gray-background") {
      this.setGrayBackground('hide-gray-background');
      this.setSidebarStatus("hide-sidebar");
    }
  }

  showGrayBackground() {
    this.setSidebarStatus("show-sidebar");
    this.setGrayBackground('show-gray-background');
  }

  changeDocumentWidth() {
    if (this.width <= 1024)
      this.setSidebarStatus("hide-sidebar");
    else
      this.setSidebarStatus("show-sidebar");
  }

  toggelSideBare() {
    if (this.width <= 1024)
      this.showGrayBackground()
    else if (this.sidebarStatus == "mini-sidebar")
      this.setSidebarStatus("show-sidebar");
    else
      this.setSidebarStatus("mini-sidebar");
  }

  setDocumentDir(currentLang: string): void {
    let currentDir = this.getDocumentDir();
    if (currentLang == "ar") {
      if (currentDir != "rtl")
        this.setDirTagName("rtl");
    } else if (currentDir == "rtl")
      this.setDirTagName("ltr");
  }

  setDirTagName(value: string) {
    document.getElementsByTagName("html")[0].setAttribute("dir", value);
  }

  getDocumentDir(): string | null {
    return document.getElementsByTagName("html")[0].getAttribute("dir");
  }
}
