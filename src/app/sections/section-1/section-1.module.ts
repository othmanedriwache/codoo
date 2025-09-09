import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';

const routes: Routes = [
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module')
      .then(m => m.DashboardModule),
  },
  {
    path: 'chart_graph',
    loadChildren: () => import('./chart-graph/chart-graph.module')
      .then(m => m.ChartGraphModule),
  },
  {
    path: 'calender',
    loadChildren: () => import('./calendar-time/calendar-time.module')
      .then(m => m.CalendarTimeModule),
  },
  {
    path: 'form',
    loadChildren: () => import('./form/form.module')
      .then(m => m.FormModule),
  },
  {
    path: 'datatable',
    loadChildren: () => import('./datatable/datatable.module')
      .then(m => m.DatatableModule),
  },
  {
    path: 'svg_icons',
    loadChildren: () => import('./svg-icons/svg-icons.module')
      .then(m => m.SvgIconsModule),
  },
  {
    path: 'translation',
    loadChildren: () => import('./translation/translation.module')
      .then(m => m.TranslationModule),
  },
  {
    path: 'learn',
    loadChildren: () => import('./learn/learn.module')
      .then(m => m.LearnModule),
  },

  {path: '**', redirectTo: 'dashboard', pathMatch: 'full'},
];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: []
})
export class Section1Module {

}
