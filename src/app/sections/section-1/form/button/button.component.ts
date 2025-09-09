import {Component, OnInit} from '@angular/core';
import {MenuItem} from 'primeng/api';
import {TranslateService} from "@ngx-translate/core";

@Component({
  templateUrl: './button.component.html'
})
export class ButtonComponent implements OnInit {

  items!: MenuItem[];

  loading = [false, false, false, false];

  translatePrefix = 'SECTION_1.COMPONENTS.BUTTON';

  constructor(private readonly translateService: TranslateService) {
  }

  ngOnInit() {
    this.items = [
      {label: this.translate('UPDATE'), icon: 'pi pi-refresh'},
      {label: this.translate('DELETE'), icon: 'pi pi-times'},
      {label: this.translate('ANGULAR_IO'), icon: 'pi pi-info', url: 'http://angular.io'},
      {separator: true},
      {label: this.translate('SETUP'), icon: 'pi pi-cog'}
    ];
  }

  load(index: any) {
    this.loading[index] = true;
    setTimeout(() => this.loading[index] = false, 1000);
  }

  translate(word: string): string {
    return this.translateService.instant(this.translatePrefix + '.' + word);
  }

  translateGlobal(word: string): string {
    return this.translateService.instant(word);
  }
}
