import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from "@angular/common/http";
import {FormRoutingModule} from "./form-routing.module";
import {ButtonComponent} from "./button/button.component";
import {FormLayoutComponent} from "./formlayout/formlayout.component";
import {InputComponent} from "./input/input.component";
import {FormsModule} from "@angular/forms";

import {Invalid_inputComponent} from "./invalid_input/invalid_input.component";
import {PanelsComponent} from "./panels/panels.component";
import {MenusComponent} from "./menus/menus.component";
import {FileComponent} from "./file/file.component";
import {MiscComponent} from "./misc/misc.component";
import {SharedModule} from "../../../shared/shared.module";


@NgModule({
  declarations: [
    ButtonComponent,
    FormLayoutComponent,
    InputComponent,
    Invalid_inputComponent,
    PanelsComponent,
    MenusComponent,
    FileComponent,
    MiscComponent
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    FormRoutingModule,
    FormsModule,
    SharedModule
  ],
  providers: []
})
export class FormModule {
}
