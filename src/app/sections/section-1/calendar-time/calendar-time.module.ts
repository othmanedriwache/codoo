import {NgModule} from '@angular/core';
import {SharedModule} from "../../../shared/shared.module";
import {AngularCalendarComponent} from "./angular-calendar/angular-calendar.component";
import {CalendarTimeRoutingModule} from "./calendar-time-routing.module";
import {FullCalendarModule} from "@fullcalendar/angular";
import {CommonModule} from "@angular/common";
import {PrimngCalendarComponent} from "./primng-calendar/primng-calendar.component";
import {FormsModule} from "@angular/forms";

@NgModule({
  imports: [
    CommonModule,
    CalendarTimeRoutingModule,
    FullCalendarModule,
    SharedModule,
    FormsModule
  ],
  declarations: [
    AngularCalendarComponent,
    PrimngCalendarComponent,
  ],
  exports: [],
  providers: []
})
export class CalendarTimeModule {

}
