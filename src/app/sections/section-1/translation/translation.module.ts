import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HttpClientModule} from "@angular/common/http";
import {LanguageComponent} from "./language/language.component";
import {SharedModule} from "../../../shared/shared.module";
import {TranslationRoutingModule} from "./translation-routing.module";
import {SelectSectionComponent} from "./translation/select-section/select-section.component";
import {TranslationListComponent} from "./translation/translation-list/translation-list.component";
import {ManageSectionComponent} from "./translation/manage-section/manage-section.component";
import {AddPhraseComponent} from "./translation/add-phrase/add-phrase.component";
import {ExportLanguageComponent} from "./translation/export-language/export-language.component";
import {TranslationComponent} from "./translation/translation.component";


@NgModule({
  declarations: [
    LanguageComponent,
    TranslationComponent,
    SelectSectionComponent,
    ManageSectionComponent,
    AddPhraseComponent,
    ExportLanguageComponent,
    TranslationListComponent
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    ReactiveFormsModule,
    TranslationRoutingModule,
    FormsModule,
    SharedModule
  ],
  providers: []
})
export class TranslationModule {
}
