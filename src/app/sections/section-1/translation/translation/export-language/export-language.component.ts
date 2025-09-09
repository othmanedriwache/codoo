import {Component, Input, OnInit} from '@angular/core';

import {LanguagesService} from "../services/languages.service";
// @ts-ignore
import {saveAs} from 'file-saver';
import {ToasterService} from "../../../../../services/toaster.service";

@Component({
  selector: 'export-language',
  templateUrl: './export-language.component.html'
})
export class ExportLanguageComponent implements OnInit {

  @Input() language: string = 'en';

  constructor(private languagesService: LanguagesService, private toasterService: ToasterService) {
  }

  ngOnInit(): void {
  }

  exportLanguageFile() {
    this.languagesService
      .exportLanguageFile(this.language)
      .subscribe(
        data => {
          saveAs(data, `${this.language}.ts`)
        }
        , error => {
          this.toasterService.errorMessage("SERVER_ERROR")
        });
  }
}
