import {NgModule} from '@angular/core';
import {BrowserModule} from '@angular/platform-browser';

import {AppComponent} from './app.component';
import {LoaderComponent} from "./layout/loader/loader.component";
import {ModulesComponent} from "./layout/navbar/modules/modules.component";
import {ToggelSideBareComponent} from "./layout/navbar/toggelSideBare/toggelSideBare.component";
import {NavbarComponent} from "./layout/navbar/navbar.component";
import {FooterComponent} from "./layout/footer/footer.component";
import {ThemeColorComponent} from "./layout/navbar/themeColor/themeColor.component";
import {ContentComponent} from "./layout/content/content.component";
import {LayoutComponent} from "./layout/layout.component";
import {SidebarComponent} from "./layout/sidebar/sidebar.component";
import {SharedModule} from "./shared/shared.module";
import {InlineSVGModule} from "ng-inline-svg";
import {TranslateModule} from "@ngx-translate/core";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {HTTP_INTERCEPTORS, HttpClientModule} from "@angular/common/http";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {UserComponent} from "./layout/navbar/user2/user.component";
import {AppRoutingModule} from "./app-routing.module";
import {MessageService} from "primeng/api";
import {LoaderInterceptor} from "./sections/global-components/interceptors/loader.interceptor";

const LAYOUT_COMPONENTS = [
  LayoutComponent,
  SidebarComponent,
  NavbarComponent,
  FooterComponent,
  ContentComponent,
  UserComponent,
  ThemeColorComponent,
  ToggelSideBareComponent,
  ModulesComponent,
  LoaderComponent
];

@NgModule({
  declarations: [
    AppComponent,
    ...LAYOUT_COMPONENTS,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    BrowserAnimationsModule,
    TranslateModule.forRoot(),
    InlineSVGModule.forRoot(),
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule,
    SharedModule,
  ],
  providers: [MessageService,
    {
      provide: HTTP_INTERCEPTORS,
      useClass: LoaderInterceptor,
      multi: true
    }],
  bootstrap: [AppComponent]
})
export class AppModule {
}
