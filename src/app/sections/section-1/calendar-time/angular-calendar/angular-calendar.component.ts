import {ChangeDetectorRef, Component} from '@angular/core';
import {CalendarOptions, DateSelectArg, EventApi, EventClickArg, EventInput} from '@fullcalendar/core';
import interactionPlugin from '@fullcalendar/interaction';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import esLocale from '@fullcalendar/core/locales/es';
import frLocale from '@fullcalendar/core/locales/fr';
import Ar from '@fullcalendar/core/locales/ar';
import listPlugin from '@fullcalendar/list';
import {createEventId} from './event-utils';
import {TranslationService} from "../../../../layout/common/i18n";

@Component({
  selector: 'app-angular-calendar',
  templateUrl: 'angular-calendar.component.html',
  styleUrls: [
    'angular-calendar.component.scss'
  ]
})
export class AngularCalendarComponent {
  calendarVisible = true;
  calendarOptions: CalendarOptions = {
    locales: [esLocale, frLocale, Ar],
    locale: 'ar',
    plugins: [
      interactionPlugin,
      dayGridPlugin,
      timeGridPlugin,
      listPlugin,
    ],
    headerToolbar: {
      left: 'prev,next today',
      center: 'title',
      right: 'dayGridMonth,timeGridWeek,timeGridDay,listWeek'
    },
    initialView: 'dayGridMonth',
    initialEvents: this.initEvents(),
    weekends: true,
    editable: true,
    selectable: true,
    selectMirror: true,
    dayMaxEvents: true,
    select: this.handleDateSelect.bind(this),
    eventClick: this.handleEventClick.bind(this),
    eventsSet: this.handleEvents.bind(this)
  };
  currentEvents: EventApi[] = [];

  constructor(private changeDetector: ChangeDetectorRef, private translationService: TranslationService) {
    this.calendarOptions.locale = this.translationService.getSelectedLanguage();
  }

  handleCalendarToggle() {
    this.calendarVisible = !this.calendarVisible;
  }

  handleWeekendsToggle() {
    const {calendarOptions} = this;
    calendarOptions.weekends = !calendarOptions.weekends;
  }

  handleDateSelect(selectInfo: DateSelectArg) {
    const title = prompt(this.translationService.translate('GLOBAL.PLEASE_ENTER_SOME_DATA'));
    const calendarApi = selectInfo.view.calendar;

    calendarApi.unselect(); // clear date selection

    if (title) {
      calendarApi.addEvent({
        id: createEventId(),
        title,
        start: selectInfo.startStr,
        end: selectInfo.endStr,
        allDay: selectInfo.allDay
      });
    }
  }

  handleEventClick(clickInfo: EventClickArg) {
    if (confirm(this.translationService.translate('GLOBAL.ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS') + `: '${clickInfo.event.title}'`)) {
      clickInfo.event.remove();
    }
  }

  handleEvents(events: EventApi[]) {
    this.currentEvents = events;
    this.changeDetector.detectChanges();
  }

  initEvents(): EventInput {
    let tempData: EventInput[] = [];
    for (var i in [1, 2, 3]) {
      tempData.push({
        id: i,
        title: this.translationService.translate('GLOBAL.EVENT') + ' : ' + i,
        start: new Date().toISOString().replace(/T.*$/, '')
      })
    }
    return tempData;
  }
}
