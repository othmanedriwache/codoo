import {ChangeDetectionStrategy, Component} from '@angular/core';
import {SessionService} from "./core/session.service";
import {LoaderService} from "./services/loader.service";
import {TranslationService} from "./layout/common/i18n";
import {LayoutService} from "./layout/layout.service";
import {Observable} from "rxjs";

import {locale as arLang} from './data/traduction/ar';
import {locale as bnLang} from './data/traduction/bn';
import {locale as enLang} from './data/traduction/en';
import {locale as esLang} from './data/traduction/es';
import {locale as frLang} from './data/traduction/fr';
import {locale as hiLang} from './data/traduction/hi';
import {locale as jaLang} from './data/traduction/ja';
import {locale as ptLang} from './data/traduction/pt';
import {locale as ruLang} from './data/traduction/ru';
import {locale as zhLang} from './data/traduction/zh';
import {PrimeNGConfig} from "primeng/api";
import {ARABIC, ENGLISH, FRENCH} from "./data/traduction/calendar_translation";

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {

  localLanguages = [
    arLang, bnLang, enLang, esLang, frLang, hiLang, jaLang, ptLang, ruLang, zhLang,
  ]

  _GrayBackground$!: Observable<string>;
  _sidebarStatus$!: Observable<string>;
  _themeColor$!: Observable<string>;

  selectedLanguage = 'en';
  toasterDirection = 'top-right';

  constructor(private layoutService: LayoutService,
              private sessionService: SessionService,
              private translationService: TranslationService,
              public loaderService: LoaderService,
              private config: PrimeNGConfig) {
    this.selectedLanguage = this.translationService.getSelectedLanguage();
    this.initCalendarLanguage();
    this.initToaster();
    this.translationService.loadTranslations(
      ...this.localLanguages
    );
  }

  ngOnInit(): void {
    this.setDocumentDir();
    this.selectedTheme();
    this._GrayBackground$ = this.layoutService.GrayBackground$;
    this._sidebarStatus$ = this.layoutService.sidebarStatus$;
  }

  selectedTheme(): void {
    let theme = this.sessionService.getItem("selected-theme");
    if (theme != null && theme.length > 0) {
      this.layoutService.setThemeColor(theme);
    }
    this._themeColor$ = this.layoutService.themeColor$;
  }

  setDocumentDir(): void {
    this.layoutService.setDocumentDir(this.translationService.getSelectedLanguage());
  }

  initCalendarLanguage() {
    switch (this.selectedLanguage) {
      case 'ar':
        this.config.setTranslation(ARABIC);
        break
      case 'fr':
        this.config.setTranslation(FRENCH);
        break
      case 'en':
        this.config.setTranslation(ENGLISH);
        break
    }
  }

  initToaster() {
    if (this.selectedLanguage == 'ar')
      this.toasterDirection = 'top-left'
    else
      this.toasterDirection = 'top-right'
  }


}
