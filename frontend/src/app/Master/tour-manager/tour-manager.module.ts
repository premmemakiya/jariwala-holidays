import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TourManagerRoutingModule } from "./tour-manager-routing.module";
import { TourManagerCreateComponent } from "./tour-manager-create/tour-manager-create.component";
import { TourManagerEditComponent } from "./tour-manager-edit/tour-manager-edit.component";
import { TourManagerListComponent } from "./tour-manager-list/tour-manager-list.component";

import { TranslateModule } from "@ngx-translate/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
import { DataTablesModule } from "angular-datatables";
@NgModule({
  declarations: [
    TourManagerCreateComponent,
    TourManagerEditComponent,
    TourManagerListComponent,
  ],
  imports: [
    CommonModule,
    TourManagerRoutingModule,
    TranslateModule,
    DataTablesModule,
    FormsModule,
    ReactiveFormsModule,
    NgbModule,
    NgSelectModule,
    NgxMaskModule,
    UiSwitchModule,
  ],
})
export class TourManagerModule {}
