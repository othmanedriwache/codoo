import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {LanguageComponent} from "./language/language.component";
import {TranslationComponent} from "./translation/translation.component";

const routes: Routes = [
  {
    path: "language",
    component: LanguageComponent
  },
  {
    path: "translation",
    component: TranslationComponent
  },
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: []
})
export class TranslationRoutingModule {

}
