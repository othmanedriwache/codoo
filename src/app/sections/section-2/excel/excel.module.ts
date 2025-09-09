import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from "@angular/common/http";
import {ExcelRoutingModule} from "./excel-routing.module";
import {SharedModule} from "../../../shared/shared.module";
import {ValidationComponent} from "./excel-wizard/validation/validation.component";
import {ImportComponent} from "./excel-wizard/import/import.component";
import {StructureComponent} from "./excel-wizard/structure/structure.component";
import {ExcelWizardComponent} from "./excel-wizard/excel-wizard.component";
import {DragDropModule} from "@angular/cdk/drag-drop";
import {FormsModule} from "@angular/forms";
import {ExcelListComponent} from "./excel-crud/excel-list/excel-list.component";
import {Section2Module} from "../section-2.module";
import {ExcelCreateUpdateComponent} from "./excel-crud/excel-create-update/excel-create-update.component";

@NgModule({
  declarations: [
    ExcelWizardComponent,
    ValidationComponent,
    StructureComponent,
    ImportComponent,
    ExcelCreateUpdateComponent,
    ExcelListComponent,
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    FormsModule,
    ExcelRoutingModule,
    SharedModule,
    DragDropModule,
    Section2Module
  ],
  providers: []
})
export class ExcelModule {
}
