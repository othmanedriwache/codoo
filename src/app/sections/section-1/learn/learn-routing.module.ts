import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AngularIntroductionComponent} from "./angular-introduction/angular-introduction.component";
import {GlobalTipsComponent} from "./global-tips/global-tips.component";

const routes: Routes = [
  {
    path: "angular_introduction",
    component: AngularIntroductionComponent
  },
  {
    path: "global_tips",
    component: GlobalTipsComponent
  },
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: []
})
export class LearnRoutingModule {

}
