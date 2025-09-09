import {NgModule} from '@angular/core';
import {RouterModule, Routes} from '@angular/router';
import {AngularCalendarComponent} from "./angular-calendar/angular-calendar.component";
import {PrimngCalendarComponent} from "./primng-calendar/primng-calendar.component";


const routes: Routes = [
  {
    path: "angular_calendar",
    component: AngularCalendarComponent
  },
  {
    path: "primng_calendar",
    component: PrimngCalendarComponent
  }

];

@NgModule({
  imports: [
    RouterModule.forChild(routes)
  ],
  exports: [RouterModule],
  providers: []
})
export class CalendarTimeRoutingModule {

}
