import {NgModule} from '@angular/core';
import {Route, RouterModule} from '@angular/router';
import {LayoutComponent} from "./layout/layout.component";
import {sidebarMenuResolver} from "./app.resolvers";


export const routes: Route[] = [
  {
    path: 'section_1',
    component: LayoutComponent,
    resolve: {
      sidebarMenu: sidebarMenuResolver,
    },
    data: {
      sidebarMenuName: 'SECTION_1'
    },
    children: [
      {
        path: '',
        loadChildren: () => import('./sections/section-1/section-1.module')
          .then(m => m.Section1Module),
      },
    ]
  },
  {
    path: 'section_2',
    component: LayoutComponent,
    resolve: {
      sidebarMenu: sidebarMenuResolver,
    },
    data: {
      sidebarMenuName: 'SECTION_2'
    },
    children: [
      {
        path: '',
        loadChildren: () => import('./sections/section-2/section-2.module')
          .then(m => m.Section2Module),
      },
    ]
  },
  {
    path: 'global',
    loadChildren: () => import('./sections/global-components/global-components.module')
      .then(m => m.GlobalComponentsModule),
  },
  {path: '**', redirectTo: 'section_1', pathMatch: 'full'},

];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {
}
