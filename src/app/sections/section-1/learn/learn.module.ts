import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {HttpClientModule} from "@angular/common/http";
import {AngularIntroductionComponent} from "./angular-introduction/angular-introduction.component";
import {LearnRoutingModule} from "./learn-routing.module";
import {SharedModule} from "../../../shared/shared.module";
import {GlobalTipsComponent} from "./global-tips/global-tips.component";


@NgModule({
  declarations: [
    AngularIntroductionComponent,
    GlobalTipsComponent
  ],
  imports: [
    HttpClientModule,
    CommonModule,
    LearnRoutingModule,
    SharedModule,

  ],
  providers: []
})
export class LearnModule {
}
