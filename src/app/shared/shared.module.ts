import {NgModule} from '@angular/core';
import {CommonModule} from '@angular/common';
import {TranslationModule} from '../layout/common/i18n';
import {InlineSVGModule} from "ng-inline-svg";
import {CodeViewerComponent} from "./code-viewer/code-viewer.component";
import {ButtonModule} from "primeng/button";
import {DropdownModule} from "primeng/dropdown";
import {PanelModule} from "primeng/panel";
import {PanelMenuModule} from "primeng/panelmenu";
import {ScrollPanelModule} from "primeng/scrollpanel";
import {MultiSelectModule} from "primeng/multiselect";
import {NgSelectModule} from "@ng-select/ng-select";
import {InputTextModule} from "primeng/inputtext";
import {InputTextareaModule} from "primeng/inputtextarea";
import {SplitButtonModule} from "primeng/splitbutton";
import {AutoCompleteModule} from "primeng/autocomplete";
import {CheckboxModule} from "primeng/checkbox";
import {SelectButtonModule} from "primeng/selectbutton";
import {ToggleButtonModule} from "primeng/togglebutton";
import {TreeSelectModule} from "primeng/treeselect";
import {ListboxModule} from "primeng/listbox";
import {CalendarModule} from "primeng/calendar";
import {InputNumberModule} from "primeng/inputnumber";
import {ChipsModule} from "primeng/chips";
import {RatingModule} from "primeng/rating";
import {KnobModule} from "primeng/knob";
import {InputMaskModule} from "primeng/inputmask";
import {PasswordModule} from "primeng/password";
import {TreeModule} from "primeng/tree";
import {TreeTableModule} from "primeng/treetable";
import {SplitterModule} from "primeng/splitter";
import {DividerModule} from "primeng/divider";
import {MenuModule} from "primeng/menu";
import {FieldsetModule} from "primeng/fieldset";
import {TabMenuModule} from "primeng/tabmenu";
import {TabViewModule} from "primeng/tabview";
import {AccordionModule} from "primeng/accordion";
import {ToolbarModule} from "primeng/toolbar";
import {MegaMenuModule} from "primeng/megamenu";
import {StepsModule} from "primeng/steps";
import {BreadcrumbModule} from "primeng/breadcrumb";
import {MenubarModule} from "primeng/menubar";
import {ContextMenuModule} from "primeng/contextmenu";
import {FileUploadModule} from "primeng/fileupload";
import {SkeletonModule} from "primeng/skeleton";
import {ChipModule} from "primeng/chip";
import {TagModule} from "primeng/tag";
import {AvatarModule} from "primeng/avatar";
import {BadgeModule} from "primeng/badge";
import {AvatarGroupModule} from "primeng/avatargroup";
import {ScrollTopModule} from "primeng/scrolltop";
import {TableModule} from "primeng/table";
import {DialogModule} from "primeng/dialog";
import {ToastModule} from "primeng/toast";
import {valueOfMultidimensionalObjectAsArrayPipe} from "../pipes/valueOfMultidimensionalObjectAsArray.pipe";
import {CardModule} from "primeng/card";
import {GetMapArrayValueByIndexPipe} from "../pipes/getMapArrayValueByIndex.pipe";
import {SelectDropDownModule} from "ngx-select-dropdown";


const PRIMNG_MODULES = [
  ButtonModule,
  DropdownModule,
  PanelModule,
  PanelMenuModule,
  ScrollPanelModule,
  MultiSelectModule,
  NgSelectModule,
  InputTextModule,
  InputTextareaModule,
  SplitButtonModule,
  AutoCompleteModule,
  CheckboxModule,
  SelectButtonModule,
  ToggleButtonModule,
  TreeSelectModule,
  ListboxModule,
  CalendarModule,
  InputNumberModule,
  ChipsModule,
  RatingModule,
  KnobModule,
  InputMaskModule,
  PasswordModule,
  TreeModule,
  TreeTableModule,
  TableModule,
  SplitterModule,
  DividerModule,
  MenuModule,
  FieldsetModule,
  TabMenuModule,
  TabViewModule,
  AccordionModule,
  ToolbarModule,
  MegaMenuModule,
  StepsModule,
  BreadcrumbModule,
  MenubarModule,
  ContextMenuModule,
  SelectButtonModule,
  FileUploadModule,
  SkeletonModule,
  ChipModule,
  TagModule,
  AvatarModule,
  BadgeModule,
  AvatarGroupModule,
  ScrollTopModule,
  DialogModule,
  ToastModule,
  CardModule,
];


@NgModule({
  declarations: [
    CodeViewerComponent,
    valueOfMultidimensionalObjectAsArrayPipe,
    GetMapArrayValueByIndexPipe
  ],
  imports: [
    CommonModule,
  ],
  exports: [
    TranslationModule,
    InlineSVGModule,
    CodeViewerComponent,
    ...PRIMNG_MODULES,
    SelectDropDownModule,
    valueOfMultidimensionalObjectAsArrayPipe,
    GetMapArrayValueByIndexPipe
  ]
})
export class SharedModule {
}
