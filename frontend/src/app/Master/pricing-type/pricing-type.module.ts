import { NgModule } from "@angular/core";
import { CommonModule } from "@angular/common";

import { PricingTypeRoutingModule } from "./pricing-type-routing.module";
import { PricingTypeCreateComponent } from "./pricing-type-create/pricing-type-create.component";
import { PricingTypeListComponent } from "./pricing-type-list/pricing-type-list.component";
import { PricingTypeEditComponent } from "./pricing-type-edit/pricing-type-edit.component";

import { TranslateModule } from "@ngx-translate/core";
import { DataTablesModule } from "angular-datatables";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { NgbModule } from "@ng-bootstrap/ng-bootstrap";
import { NgSelectModule } from "@ng-select/ng-select";
import { NgxMaskModule } from "ngx-mask";
import { UiSwitchModule } from "ngx-ui-switch";
@NgModule({
  declarations: [
    PricingTypeCreateComponent,
    PricingTypeListComponent,
    PricingTypeEditComponent,
  ],
  imports: [
    CommonModule,
    PricingTypeRoutingModule,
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
export class PricingTypeModule {}
