import {Component, EventEmitter, OnInit, Output} from '@angular/core';
// @ts-ignore
import * as _ from 'lodash';
import {languages} from "../../../../layout/common/language/language.data";
import {LayoutService} from "../../../../layout/layout.service";
import {TranslationService} from "../../../../layout/common/i18n";
import {LoaderService} from "../../../../services/loader.service";
import {LanguageFlag} from "../../../../layout/common/language/languageFlag.type";
import {ToasterService} from "../../../../services/toaster.service";

@Component({
  selector: 'app-datatable-lazy',
  templateUrl: './language.component.html',
})
export class LanguageComponent implements OnInit {

  language!: string;
  langs = languages;

  @Output('languageSelected')
  languageSelected = new EventEmitter<string>();

  /**
   * Constructor
   */
  constructor(private layoutService: LayoutService,
              private translationService: TranslationService,
              private loaderService: LoaderService,
              private readonly toasterService: ToasterService) {
  }

  ngOnInit(): void {
    this.setLanguage(this.translationService.getSelectedLanguage());
  }

  setLanguage(lang: string) {
    this.langs.forEach((language: LanguageFlag) => {
      if (language.lang === lang) {
        language.active = true;
        this.language = language.lang;
        this.languageSelected.emit(this.language);
      } else {
        language.active = false;
      }
    });
  }

  selectLanguage() {
    this.translationService.setLanguage(this.language);
    this.setLanguage(this.language);
    this.layoutService.setDocumentDir(this.translationService.getSelectedLanguage());
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }

  updateLoaderStatus() {
    this.loaderService.isLoading.next(!this.loaderService.isLoading.value);
    setTimeout(() => {
      this.loaderService.isLoading.next(!this.loaderService.isLoading.value);
    }, 10000);
  }

}



