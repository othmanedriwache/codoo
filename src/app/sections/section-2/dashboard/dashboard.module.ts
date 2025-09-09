import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {WelcomeComponent} from "./welcome/welcome.component";
import {CommonModule} from "@angular/common";
import {SharedModule} from "../../../shared/shared.module";

const routes: Routes = [
  {
    path: "",
    component: WelcomeComponent
  },
];

@NgModule({
  declarations: [
    WelcomeComponent
  ],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    SharedModule
  ],
  exports: [RouterModule],
  providers: []
})
export class DashboardModule {

}
