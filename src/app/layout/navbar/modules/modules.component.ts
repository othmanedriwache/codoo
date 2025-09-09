import {Component, ElementRef, HostListener, OnInit} from '@angular/core';
import {modules} from "../../../data/navbar/modules";
import {TranslateService} from "@ngx-translate/core";

@Component({
  selector: 'app-navbar-modules',
  templateUrl: './modules.component.html'
})
export class ModulesComponent implements OnInit {
  translatePrefix = 'MODULES';
  modules!: any[];
  active: string = "";

  constructor(private elementRef: ElementRef, private readonly translateService: TranslateService) {
  }

  ngOnInit(): void {
    this.modules = modules;
  }

  toggel() {
    this.active = (this.active == "active") ? "" : "active";
  }

  @HostListener('document:click', ['$event.target'])
  public onClick(target: any) {
    const clickedInside = this.elementRef.nativeElement.contains(target);
    if (!clickedInside) {
      this.active = "";
    }
  }

  getArrayAfterTranslate(words: string): string[] {
    return this.translate(words.toString()).split(" ", 5);
  }

  translate(word: string): string {
    return this.translateService.instant(this.translatePrefix + '.' + word);
  }

  translateGlobal(word: string): string {
    return this.translateService.instant(word);
  }

}
