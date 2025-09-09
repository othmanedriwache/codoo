import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ErrorComponent} from "./error/error.component";
import {CommonModule} from "@angular/common";
import {SharedModule} from "../../shared/shared.module";
import {LoginComponent} from "./login/login.component";

const routes: Routes = [
  {
    path: "404",
    component: ErrorComponent
  },
  {
    path: "login",
    component: LoginComponent
  },
  {path: '**', redirectTo: '404', pathMatch: 'full'},
];

@NgModule({
  declarations: [
    ErrorComponent,
    LoginComponent
  ],
  imports: [
    RouterModule.forChild(routes),
    CommonModule,
    SharedModule
  ],
  exports: [RouterModule],
  providers: []
})
export class GlobalComponentsModule {

}
