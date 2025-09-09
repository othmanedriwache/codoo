import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HttpClientModule} from "@angular/common/http";
import {SharedModule} from "../../../shared/shared.module";
import {IconsComponent} from "./icons/icons.component";
import {SvgIconsRoutingModule} from "./svg-icons-routing.module";

@NgModule({
  declarations: [
    IconsComponent
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    ReactiveFormsModule,
    SvgIconsRoutingModule,
    FormsModule,
    SharedModule
  ],
  providers: []
})
export class SvgIconsModule {
}
