import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TourAccountRoutingModule } from "./tour-account-routing.module";
import { TourAccountCreateComponent } from "./tour-account-create/tour-account-create.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
@NgModule({
  declarations: [TourAccountCreateComponent],
  imports: [
    CommonModule,
    TourAccountRoutingModule,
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
export class TourAccountModule {}
