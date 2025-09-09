import {Injectable} from '@angular/core';
import {TranslateService} from '@ngx-translate/core';

export interface Locale {
  lang: string;
  data: any;
}

const LOCALIZATION_LOCAL_STORAGE_KEY = 'language';

@Injectable({
  providedIn: 'root',
})
export class TranslationService {
  private langIds: any = [];

  constructor(private translateService: TranslateService) {
    this.translateService.addLangs(['en']);
    this.translateService.setDefaultLang('en');
  }

  loadTranslations(...args: Locale[]): void {
    const locales = [...args];

    locales.forEach((locale) => {
      this.translateService.setTranslation(locale.lang, locale.data, true);
      this.langIds.push(locale.lang);
    });

    this.translateService.addLangs(this.langIds);
    this.translateService.use(this.getSelectedLanguage());
  }

  setLanguage(lang: string) {
    if (lang) {
      this.translateService.use(this.translateService.getDefaultLang());
      this.translateService.use(lang);
      localStorage.setItem(LOCALIZATION_LOCAL_STORAGE_KEY, lang);
    }
  }

  /**
   * Returns selected language
   */
  getSelectedLanguage(): any {
    return (
      localStorage.getItem(LOCALIZATION_LOCAL_STORAGE_KEY) ||
      this.translateService.getDefaultLang()
    );
  }

  translate(word: string): string {
    return this.translateService.instant(word);
  }

  translateWithPrefix(predix: string, word: string): string {
    return this.translateService.instant(predix + '.' + word);
  }
}
