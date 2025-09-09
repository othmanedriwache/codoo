import {Component, Input, OnChanges, OnInit, SimpleChanges} from "@angular/core";
import {ApiResponse} from "../../../models/ApiResponse";
// @ts-ignore
import * as _ from 'lodash';
import {TreeNode} from "primeng/api";
import {PhrasesService} from "../services/phrases.service";
import {ClipboardService} from "ngx-clipboard";
import {keyValue, Section, SignalPhrase} from "../Translation";
import {ToasterService} from "../../../../../services/toaster.service";

@Component({
  selector: 'translation-list',
  templateUrl: './translation-list.component.html',
})
export class TranslationListComponent implements OnInit, OnChanges {

  @Input() datatableData: keyValue[] = [];

  @Input() selectedSectionStructure: string = '';

  @Input() language: string = 'en';

  @Input() selectedSection: TreeNode<Section> | undefined = undefined;

  editableDatatableRows: Map<number, keyValue> = new Map<number, keyValue>();


  constructor(private phrasesService: PhrasesService,
              private toasterService: ToasterService,
              private clipboardService: ClipboardService) {
  }

  ngOnChanges(changes: SimpleChanges): void {
  }

  ngOnInit(): void {
  }

  onRowEditInit(phraseRow: keyValue, index: number) {
    this.editableDatatableRows.set(index, _.merge({}, phraseRow));
  }

  onRowEditSave(phraseRow: keyValue, index: number) {
    let oldPhraseRowData = this.editableDatatableRows.get(index);
    if (this.selectedSection == undefined || this.selectedSection.key == undefined) {
      this.toasterService.errorMessage('UNDEFINED_KEY_PLEASE_TRY_AGAIN_LATER ');
      return;
    }
    this.phrasesService.updatePhraseBySection(
      this.selectedSection.key, this.getPhrase(this.language, phraseRow)).subscribe({
      next: (response: ApiResponse<SignalPhrase>) => {
        this.toasterService.successMessage('PHRASE_UPDATED_SUCCESSFULLY');
      },
      error: (response) => {
        (response.error.message != undefined) ? this.toasterService.errorMessageWithoutTranslation(response.error.message) : this.toasterService.errorMessage('SERVER_ERROR');
        if (oldPhraseRowData instanceof keyValue)
          this.datatableData[index] = oldPhraseRowData;
      }
    });
    this.editableDatatableRows.delete(index);
  }

  onRowEditCancel(phraseRow: keyValue, index: number) {
    this.datatableData[index] = <keyValue>this.editableDatatableRows.get(index);
    this.editableDatatableRows.delete(index);
  }

  deletePhrase(key: string, index: number) {
    if (this.selectedSection == undefined || this.selectedSection.key == undefined) {
      this.toasterService.errorMessage('UNDEFINED_KEY_PLEASE_TRY_AGAIN_LATER ');
      return;
    }
    this.phrasesService.deletePhraseBySection(
      this.selectedSection.key, {name: key}).subscribe({
      next: (response: ApiResponse<SignalPhrase>) => {
        this.toasterService.successMessage('PHRASE_DELETED_SUCCESSFULLY');
        this.datatableData.splice(index, 1);
      },
      error: (response) => {
        (response.error.message != undefined) ? this.toasterService.errorMessageWithoutTranslation(response.error.message) : this.toasterService.errorMessage('SERVER_ERROR');
      }
    });
  }


  copySelectedPhrase(phraseKey: string) {
    let result = this.selectedSectionStructure + phraseKey;
    this.clipboardService.copyFromContent(result);
    this.toasterService.successMessage("COPY_SUCCESS");
  }

  getPhrase(lang: string, row: keyValue) {

    switch (lang) {
      case 'en':
        return {name: row.key, english: row.value};
      case 'fr':
        return {name: row.key, french: row.value};
      case 'ar':
        return {name: row.key, arabic: row.value};
    }
    return {name: row.key, french: row.value};
  }

}

