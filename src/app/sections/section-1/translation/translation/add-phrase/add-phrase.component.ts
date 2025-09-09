import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {TreeNode} from "primeng/api";
import {Phrase, Section, SignalPhrase} from "../Translation";
import {ApiResponse} from "../../../models/ApiResponse";
import {SectionsService} from "../services/sections.service";
import {PhrasesService} from "../services/phrases.service";
import {ToasterService} from "../../../../../services/toaster.service";

@Component({
  selector: 'add-phrase',
  templateUrl: './add-phrase.component.html'
})
export class AddPhraseComponent implements OnInit {

  @Input() selectedSection: TreeNode<Section> | undefined = undefined;

  displayAddPhase: boolean = false;

  phraseKey !: string;

  @Output() addPhraseToDatatable = new EventEmitter<Phrase>();

  constructor(private sectionsService: SectionsService, private toasterService: ToasterService, private phrasesService: PhrasesService) {
  }

  ngOnInit(): void {
  }

  addPhrase() {
    if (this.sectionHaveChildren(this.selectedSection)) {
      this.toasterService.errorMessage("TRY_WITH_SECTION_THAT_DOES_NOT_HAVE_PARENT")
      return;
    }
    if (this.selectedSection?.key == undefined) {
      this.toasterService.errorMessage("THIS_SECTION_NOT_EXIST_TRY_AGAIN_LATER ")
      return;
    }

    this.phrasesService.addPhraseFromSection(
      {name: this.phraseKey, section: this.selectedSection.key}).subscribe({
      next: (response: ApiResponse<SignalPhrase>) => {
        this.addPhraseToDatatable.emit(response.data?.row);
        this.toasterService.successMessage('PHRASE_ADDED_SUCCESSFULLY');
        this.displayAddPhase = false;
        this.phraseKey = '';
      },
      error: (response) => {
        (response.error.message != undefined) ? this.toasterService.errorMessageWithoutTranslation(response.error.message) : this.toasterService.errorMessage('SERVER_ERROR');
      }
    });
  }

  showAddPhase() {
    if (!this.sectionHaveChildren(this.selectedSection))
      this.displayAddPhase = true;
    else
      this.toasterService.errorMessage('PLEASE_SELECT_NODE_BEFORE_TRY_THIS_AGAIN');
  }

  sectionHaveChildren(section: TreeNode<Section> | undefined): boolean {
    return !(section != undefined && (section.children == undefined || section.children?.length == 0));

  }

}
