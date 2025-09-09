import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {ConvertObjectToArray} from "./excel/pipes/convertObjectToArray.pipe";

const routes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module')
      .then(m => m.DashboardModule),
  },
  {
    path: 'excel',
    loadChildren: () => import('./excel/excel.module')
      .then(m => m.ExcelModule),
  },
  {path: '**', redirectTo: 'dashboard', pathMatch: 'full'},
];

@NgModule({
  declarations: [
    ConvertObjectToArray
  ],
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule, ConvertObjectToArray],
  providers: []
})
export class Section2Module {

}
