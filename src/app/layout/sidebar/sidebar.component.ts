import {AfterViewInit, Component, ElementRef, HostListener, Inject, OnInit, ViewChild} from '@angular/core';
import PerfectScrollbar from "perfect-scrollbar";
import {LayoutService} from "../layout.service";
import {ActivatedRoute} from "@angular/router";
import {DOCUMENT} from "@angular/common";
import {Observable} from "rxjs";

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit, AfterViewInit {

  menus: any[];
  _themeColor$!: Observable<string>;
  @ViewChild('sidebarElement') sidebarElement!: ElementRef;

  constructor(private route: ActivatedRoute,
              private layoutService: LayoutService,
              private elementRef: ElementRef,
              @Inject(DOCUMENT) private _document: HTMLDocument) {

    this.menus = this.route.snapshot.data["sidebarMenu"];
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: any) {
    this.layoutService.setWidth(event.target.innerWidth);
    this.layoutService.changeDocumentWidth();
  }

  ngOnInit(): void {
    this._themeColor$ = this.layoutService.themeColor$;

  }

  toggleLink(event: Event) {
    // @ts-ignore
    (event.target as HTMLInputElement).closest('.dropdown').classList.toggle('active');

  }

  ngAfterViewInit() {
    new PerfectScrollbar(this.sidebarElement.nativeElement);
    this.updateDropdownActive()
  }

  updateDropdownActive() {
    setTimeout(() => {
      this._document.querySelectorAll('.dropdown-link.active').forEach(e => {
        var dropdownElement = e.closest('.dropdown');
        // @ts-ignore
        dropdownElement.classList.add('active');
      });
    }, 2);
  }

  hideGrayBackground() {
    this.layoutService.hideGrayBackground();
  }
}
