import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ButtonComponent} from "./button/button.component";
import {FormLayoutComponent} from "./formlayout/formlayout.component";
import {InputComponent} from "./input/input.component";
import {Invalid_inputComponent} from "./invalid_input/invalid_input.component";
import {PanelsComponent} from "./panels/panels.component";
import {MenusComponent} from "./menus/menus.component";
import {FileComponent} from "./file/file.component";
import {MiscComponent} from "./misc/misc.component";


const routes: Routes = [
  {
    path: "buttons",
    component: ButtonComponent
  },
  {
    path: "layout",
    component: FormLayoutComponent
  },
  {
    path: "input",
    component: InputComponent
  },
  {
    path: "invalid_input",
    component: Invalid_inputComponent
  },
  {
    path: "panels",
    component: PanelsComponent
  },
  {
    path: "menus",
    component: MenusComponent
  },
  {
    path: "files",
    component: FileComponent
  },
  {
    path: "misc",
    component: MiscComponent
  }
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: []

})
export class FormRoutingModule {

}
