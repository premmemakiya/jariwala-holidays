import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { TourPricingRoutingModule } from "./tour-pricing-routing.module";
import { TourPricingCreateComponent } from "./tour-pricing-create/tour-pricing-create.component";
import { TourPricingListComponent } from "./tour-pricing-list/tour-pricing-list.component";
import { TourPricingEditComponent } from "./tour-pricing-edit/tour-pricing-edit.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
@NgModule({
  declarations: [
    TourPricingCreateComponent,
    TourPricingListComponent,
    TourPricingEditComponent,
  ],
  imports: [
    CommonModule,
    TourPricingRoutingModule,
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
export class TourPricingModule {}
