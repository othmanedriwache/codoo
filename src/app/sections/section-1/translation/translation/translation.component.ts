import {Component, OnChanges, OnInit, SimpleChanges} from "@angular/core";
import {TreeNode} from "primeng/api";
import {LanguagesService} from "./services/languages.service";
import {keyValue, Phrase, Section} from "./Translation";
import {TranslationService} from "../../../../layout/common/i18n";

@Component({
  selector: 'app-language-edit',
  templateUrl: './translation.component.html',
})
export class TranslationComponent implements OnInit, OnChanges {

  sections: TreeNode<Section[]>[] = [];

  datatableData: keyValue[] = [];

  language: string = "en";

  selectedSection: TreeNode<Section> | undefined = undefined;

  selectedSectionStructure: string = '';


  constructor(private translationService: TranslationService, private languagesService: LanguagesService) {
  }

  ngOnChanges(changes: SimpleChanges): void {
  }

  ngOnInit(): void {
    this.language = this.translationService.getSelectedLanguage();
    this.getTranslationFile(this.language);

  }

  getTranslationFile(lang: string) {
    this.sections = [];
    this.languagesService.getTranslationFile(lang).subscribe(
      (rsp) => {
        if (rsp.data?.rows != undefined)
          this.sections = rsp.data?.rows;
      }
    );
  }


  setDatatableData(data: keyValue[]) {
    this.datatableData = data;
  }

  setSelectedSection(data: TreeNode<Section>) {
    this.selectedSection = data;
  }

  setSelectedSectionStructure(data: string) {
    this.selectedSectionStructure = data
  }

  refreshDatatable(type: string) {
    if (type == "REFRESH_ALL") {
      this.datatableData = [];
      this.selectedSection = undefined;
    }
    this.getTranslationFile(this.language);
  }

  addPhraseToDatatable(phrase: Phrase) {
    if (phrase.name)
      this.datatableData.unshift(new keyValue(phrase.name, ""));
    this.getTranslationFile(this.language);
  }

}

