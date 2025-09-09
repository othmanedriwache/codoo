import {Injectable} from '@angular/core';
import {MessageService} from "primeng/api";
import {TranslationService} from "@i18n/translation.service";

@Injectable({
  providedIn: 'root',
})
export class ToasterService {

  defaultLifeTime = 2000;

  constructor(private readonly translateService: TranslationService, private messageService: MessageService) {
  }

  successMessage(message: string, prefix: string = 'TOASTER', time: number = this.defaultLifeTime) {
    this.messageService.add({
      severity: 'success',
      summary: this.translateService.translateWithPrefix('GLOBAL', "SUCCESS"),
      detail: this.translateService.translateWithPrefix(prefix, message),
      life: time
    })
  }

  successMessageWithoutTranslation(message: string, time: number = this.defaultLifeTime) {
    this.messageService.add({
      severity: 'success',
      summary: 'SUCCESS',
      detail: message,
      life: time
    })
  }

  warningMessageWithoutTranslation(message: string, time: number = this.defaultLifeTime) {
    this.messageService.add({
      severity: 'warning',
      summary: '',
      detail: message,
      life: time
    })
  }
  errorMessage(message: string, prefix: string = 'TOASTER', time: number = this.defaultLifeTime) {
    this.messageService.add({
      severity: 'error',
      summary: this.translateService.translateWithPrefix('GLOBAL', "ERROR"),
      detail: this.translateService.translateWithPrefix(prefix, message),
      life: time
    })
  }

  errorMessageWithoutTranslation(message: string, time: number = this.defaultLifeTime) {
    this.messageService.add({
      severity: 'error',
      summary: 'ERROR',
      detail: message,
      life: time
    })
  }

}
