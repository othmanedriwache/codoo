import {AfterViewInit, Component, ElementRef, OnInit, Renderer2, ViewChild} from '@angular/core';
import {MenuItem} from "primeng/api";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-user',
  templateUrl: './user.component.html',
  styleUrls: ['./user.component.scss']
})
export class UserComponent implements OnInit, AfterViewInit {

  translatePrefix = 'GLOBAL';
  items!: MenuItem[];

  @ViewChild('refUserProfile', {read: ElementRef})
  UserProfile !: ElementRef;

  imgUrl: string = '/assets/images/profile/img.png';

  alreadyUpdated: boolean = false;

  constructor(private readonly translateService: TranslateService, private renderer: Renderer2) {
  }

  ngOnInit(): void {
    this.items = [
      {
        label: this.translate('LANGUAGE'),
        url: 'section_1/translation/language',
        icon: 'pi pi-refresh',
        target: '_self'
      },
      {label: '404', icon: 'pi pi-times', url: 'global/404', target: '_self'},
      {separator: true},
      {
        label: this.translate('DISCONNECT'),
        url: 'global/login',
        icon: 'pi pi-power-off',
        target: '_self'
      }
    ];
  }

  ngAfterViewInit() {
    this.updateBackgroundImg();
  }

  updateBackgroundImg() {
    if (!this.alreadyUpdated) {
      this.renderer.setStyle(this.UserProfile.nativeElement.querySelector('.p-button:nth-child(2)'),
        'background', "url('" + this.imgUrl + "'");
      this.alreadyUpdated = !this.alreadyUpdated;
    }
  }

  translate(word: string): string {
    return this.translateService.instant(this.translatePrefix + '.' + word);
  }

  translateGlobal(word: string): string {
    return this.translateService.instant(word);
  }


}
